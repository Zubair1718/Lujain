import { NextResponse } from "next/server";
import { supabase } from "@/lib/supabase";
import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY!);

import { isAdminAuthenticated } from "@/lib/admin-auth";

const ALLOWED_STATUSES = [
  "pending",
  "confirmed",
  "crafting",
  "shipped",
  "delivered",
  "cancelled",
] as const;

/**
 * GET all orders with their items.
 */
export async function GET() {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const { data: orders, error: ordersError } = await supabase
      .from("orders")
      .select("*")
      .order("created_at", { ascending: false });

    if (ordersError) {
      return NextResponse.json({ error: ordersError.message }, { status: 500 });
    }

    const orderIds = (orders || []).map((o) => o.id);
    let itemsByOrderId: Record<string, unknown[]> = {};

    if (orderIds.length > 0) {
      const { data: items, error: itemsError } = await supabase
        .from("order_items")
        .select("*")
        .in("order_id", orderIds);

      if (!itemsError && items) {
        itemsByOrderId = items.reduce<Record<string, unknown[]>>((acc, item) => {
          const key = (item as any).order_id as string;
          if (!acc[key]) acc[key] = [];
          acc[key].push(item);
          return acc;
        }, {});
      }
    }

    const enriched = (orders || []).map((order) => ({
      ...order,
      items: itemsByOrderId[order.id] || [],
    }));

    return NextResponse.json({ orders: enriched });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Failed to load orders";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

/**
 * PATCH update order status and send notification emails.
 */
export async function PATCH(request: Request) {
  // Helper to send email notifications via Resend
  async function sendStatusEmail(order: any) {
    const { email, status, order_number, first_name } = order;
    const adminEmail = process.env.ATELIER_NOTIFICATION_EMAIL || "admin@lujaindubai.com";
    const subject = `Order ${order_number} ${status.charAt(0).toUpperCase() + status.slice(1)}`;
    const body = `Hello ${first_name || ""},\n\nYour order #${order_number} status has been updated to **${status}**.\n\nThank you for choosing Lujain Dubai.\n\nBest regards,\nLujain Atelier`;
    console.log('🛎️ Sending status email', { to: email, admin: adminEmail, subject });
    if (!email) {
      console.warn('⚠️ No customer email found, skipping email send');
      return;
    }
    try {
      await resend.emails.send({
        from: `Lujain <${adminEmail}>`,
        to: [email, adminEmail],
        subject,
        html: `<p>${body.replace(/\\n/g, "<br/>")}</p>`,
      });
      console.log('✅ Email sent successfully');
    } catch (e) {
      console.error('❌ Failed to send status email', e);
    }
    const { email, status, order_number, first_name } = order;
    const adminEmail = process.env.ATELIER_NOTIFICATION_EMAIL || "admin@lujaindubai.com";
    const subject = `Order ${order_number} ${status.charAt(0).toUpperCase() + status.slice(1)}`;
    const body = `Hello ${first_name || ""},\n\nYour order #${order_number} status has been updated to **${status}**.\n\nThank you for choosing Lujain Dubai.\n\nBest regards,\nLujain Atelier`;
    console.log('🛎️ Sending status email', { to: email, admin: adminEmail, subject });
    if (!email) {
      console.warn('⚠️ No customer email found, skipping email send');
      return;
    }
    try {
      await resend.emails.send({
        from: `Lujain <${adminEmail}>`,
        to: [email, adminEmail],
        subject,
        html: `<p>${body.replace(/\n/g, "<br/>")}</p>`,
      });
      console.log('✅ Email sent successfully');
    } catch (e) {
      console.error('❌ Failed to send status email', e);
    }
  }

  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const payload = await request.json();
    const id = typeof payload?.id === "string" ? payload.id : "";
    const status = typeof payload?.status === "string" ? payload.status : "";

    if (!id || !ALLOWED_STATUSES.includes(status as (typeof ALLOWED_STATUSES)[number])) {
      return NextResponse.json({ error: "Invalid order ID or status." }, { status: 400 });
    }

    const { data, error } = await supabase
      .from("orders")
      .update({ status })
      .eq("id", id)
      .select()
      .single();

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    // send notification emails
    await sendStatusEmail(data);

    return NextResponse.json({ order: data });
  } catch (err) {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }
}
