import { NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/admin-auth";
import { getPromoCodes, savePromoCodes, PromoCode } from "@/lib/promo-codes";

export async function GET() {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const codes = await getPromoCodes();
  return NextResponse.json({ promoCodes: codes });
}

export async function POST(request: Request) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await request.json();
    const rawCode = typeof body?.code === "string" ? body.code.trim().toUpperCase() : "";
    const discountPercent = Number(body?.discountPercent);

    if (!rawCode || !/^[A-Z0-9_-]{3,24}$/.test(rawCode)) {
      return NextResponse.json(
        { error: "Code must be 3 to 24 alphanumeric characters (e.g. LUJAIN15)." },
        { status: 400 }
      );
    }

    if (!Number.isFinite(discountPercent) || discountPercent < 1 || discountPercent > 90) {
      return NextResponse.json(
        { error: "Discount percentage must be between 1% and 90%." },
        { status: 400 }
      );
    }

    const existing = await getPromoCodes();
    if (existing.some((c) => c.code.toUpperCase() === rawCode)) {
      return NextResponse.json(
        { error: `Promo code "${rawCode}" already exists.` },
        { status: 409 }
      );
    }

    const created: PromoCode = {
      id: `promo_${Date.now()}`,
      code: rawCode,
      discountPercent: Math.round(discountPercent),
      isActive: true,
      createdAt: new Date().toISOString(),
    };

    const next = [created, ...existing];
    await savePromoCodes(next);
    return NextResponse.json({ promoCode: created, promoCodes: next }, { status: 201 });
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : "Failed to save promo code.";
    return NextResponse.json({ error: msg }, { status: 500 });
  }
}

export async function PATCH(request: Request) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await request.json();
    const id = typeof body?.id === "string" ? body.id : "";
    const isActive = typeof body?.isActive === "boolean" ? body.isActive : undefined;
    if (!id || typeof isActive !== "boolean") {
      return NextResponse.json({ error: "Invalid request." }, { status: 400 });
    }

    const existing = await getPromoCodes();
    const next = existing.map((c) => (c.id === id ? { ...c, isActive } : c));
    await savePromoCodes(next);
    return NextResponse.json({ promoCodes: next });
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : "Failed to update promo code.";
    return NextResponse.json({ error: msg }, { status: 500 });
  }
}

export async function DELETE(request: Request) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { searchParams } = new URL(request.url);
  const id = searchParams.get("id") || "";
  if (!id) {
    return NextResponse.json({ error: "Promo code ID is required." }, { status: 400 });
  }

  const existing = await getPromoCodes();
  const next = existing.filter((c) => c.id !== id);
  await savePromoCodes(next);
  return NextResponse.json({ promoCodes: next });
}
