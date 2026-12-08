import { NextResponse } from "next/server";
import { validatePromoCode } from "@/lib/promo-codes";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const code = typeof body?.code === "string" ? body.code : "";
    const match = await validatePromoCode(code);

    if (!match) {
      return NextResponse.json(
        { valid: false, error: "Invalid or inactive promo code." },
        { status: 404 }
      );
    }

    return NextResponse.json({
      valid: true,
      code: match.code,
      discountPercent: match.discountPercent,
    });
  } catch {
    return NextResponse.json(
      { valid: false, error: "Unable to validate promo code." },
      { status: 400 }
    );
  }
}
