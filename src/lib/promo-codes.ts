import { supabase } from "@/lib/supabase";

export interface PromoCode {
  id: string;
  code: string;
  discountPercent: number;
  isActive: boolean;
  createdAt: string;
}

const PROMO_STORE_SLUG = "__lujain_promo_codes__";

export async function getPromoCodes(): Promise<PromoCode[]> {
  try {
    const { data, error } = await supabase
      .from("products")
      .select("details")
      .eq("slug", PROMO_STORE_SLUG)
      .maybeSingle();

    if (error || !data) return [];
    const details =
      data.details && !Array.isArray(data.details) && typeof data.details === "object"
        ? (data.details as Record<string, unknown>)
        : {};
    const list = details.promoCodes;
    return Array.isArray(list) ? (list as PromoCode[]) : [];
  } catch {
    return [];
  }
}

export async function savePromoCodes(codes: PromoCode[]): Promise<void> {
  const { data: existing } = await supabase
    .from("products")
    .select("id")
    .eq("slug", PROMO_STORE_SLUG)
    .maybeSingle();

  if (existing?.id) {
    const { error } = await supabase
      .from("products")
      .update({
        details: { promoCodes: codes },
        is_active: false,
      })
      .eq("id", existing.id);
    if (error) throw new Error(error.message);
    return;
  }

  const { error } = await supabase.from("products").insert([
    {
      slug: PROMO_STORE_SLUG,
      title: "SYSTEM PROMO STORE",
      category: "Jalabiyas",
      price_aed: 1,
      currency: "AED",
      primary_image: "/images/catalog/midnight-bloom-primary.jpg",
      details: { promoCodes: codes },
      is_active: false,
    },
  ]);
  if (error) throw new Error(error.message);
}

export async function validatePromoCode(
  rawCode: string
): Promise<PromoCode | null> {
  const normalized = rawCode.trim().toUpperCase();
  if (!normalized) return null;
  const codes = await getPromoCodes();
  const match = codes.find(
    (c) => c.code.toUpperCase() === normalized && c.isActive
  );
  return match ?? null;
}
