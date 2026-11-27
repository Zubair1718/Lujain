import { NextResponse } from "next/server";
import { supabase } from "@/lib/supabase";
import { sendInquiryAlertToAdmin } from "@/lib/email";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { fullName, email, phone, inquiryType, message } = body;

    // 1. Basic Server-side validation
    if (!fullName || !email || !message) {
      return NextResponse.json(
        { error: "Full name, email, and message are required." },
        { status: 400 }
      );
    }

    // 2. Space Protection & Character Limits (prevent spam & database bloat)
    if (message.length > 1000) {
      return NextResponse.json(
        { error: "Message cannot exceed 1,000 characters." },
        { status: 400 }
      );
    }

    if (fullName.length > 100 || email.length > 100) {
      return NextResponse.json(
        { error: "Name and email cannot exceed 100 characters." },
        { status: 400 }
      );
    }

    // 2. Insert into Supabase 'inquiries' table
    const { data, error } = await supabase
      .from("inquiries")
      .insert([
        {
          full_name: fullName.trim(),
          email: email.trim().toLowerCase(),
          phone: phone ? phone.trim() : null,
          inquiry_type: inquiryType || "general",
          message: message.trim(),
        },
      ])
      .select()
      .single();

    if (error) {
      console.error("[Inquiries API Error]:", error);
      return NextResponse.json(
        { error: error.message || "Failed to save inquiry to database." },
        { status: 500 }
      );
    }

    // Send instant email notification to atelier owner
    try {
      await sendInquiryAlertToAdmin({
        fullName: fullName.trim(),
        email: email.trim().toLowerCase(),
        phone: phone ? phone.trim() : null,
        inquiryType,
        message: message.trim(),
      });
    } catch (emailErr) {
      console.error("[Inquiry Email Alert Error]:", emailErr);
    }

    return NextResponse.json(
      {
        success: true,
        message: "Inquiry received and saved successfully",
        data,
      },
      { status: 201 }
    );
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Unexpected server error";
    console.error("[Inquiries API Exception]:", message);
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
