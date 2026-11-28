import {
  GarmentCategory,
  GarmentEdit,
  Product,
  PRODUCTS as STATIC_PRODUCTS,
} from "@/data/catalog";
import { supabase } from "@/lib/supabase";

export interface ProductDbRow {
  id: string;
  slug: string;
  title: string;
  subtitle: string | null;
  category: string;
  collection_edit: string | null;
  price_aed: number;
  currency: string;
  lead_time: string | null;
  fabric: string | null;
  color: string | null;
  primary_image: string;
  hover_image: string | null;
  details: Record<string, unknown> | string[] | null;
  is_active: boolean;
  created_at: string;
}

const VALID_CATEGORIES: GarmentCategory[] = [
  "Jalabiyas",
  "Moroccan Kaftans",
  "Cape Sets",
  "Evening Gown",
  "Dresses",
  "Kaftans",
];

const VALID_COLOR_GROUPS = ["Blue", "Green", "Lime", "Yellow", "Olive", "Purple"] as const;

export function inferColorGroup(color: string): Product["colorGroup"] {
  const lower = color.toLowerCase();
  if (lower.includes("blue")) return "Blue";
  if (lower.includes("emerald") || lower.includes("green")) return "Green";
  if (lower.includes("pistachio") || lower.includes("lime")) return "Lime";
  if (lower.includes("celadon") || lower.includes("olive")) return "Olive";
  if (lower.includes("gold") || lower.includes("ivory") || lower.includes("champagne") || lower.includes("saffron") || lower.includes("yellow")) return "Yellow";
  return "Purple";
}

export function slugifyTitle(title: string): string {
  return title
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function mapDbRowToProduct(row: ProductDbRow, index = 0): Product {
  const detailsObj =
    row.details && !Array.isArray(row.details) && typeof row.details === "object"
      ? row.details
      : {};

  const category: GarmentCategory = VALID_CATEGORIES.includes(
    row.category as GarmentCategory
  )
    ? (row.category as GarmentCategory)
    : "Jalabiyas";

  const editsRaw = Array.isArray(detailsObj.edits)
    ? (detailsObj.edits as GarmentEdit[])
    : row.collection_edit
      ? ([row.collection_edit] as GarmentEdit[])
      : (["New Arrivals"] as GarmentEdit[]);

  const imagesRaw = Array.isArray(detailsObj.images)
    ? (detailsObj.images as string[]).filter(Boolean)
    : [row.primary_image, row.hover_image].filter((img): img is string => Boolean(img));

  const color = row.color || "Obsidian Black";
  const colorGroupRaw = detailsObj.colorGroup as string | undefined;
  const colorGroup: Product["colorGroup"] = VALID_COLOR_GROUPS.includes(
    colorGroupRaw as Product["colorGroup"]
  )
    ? (colorGroupRaw as Product["colorGroup"])
    : inferColorGroup(color);

  const sizes = Array.isArray(detailsObj.sizes) && detailsObj.sizes.length > 0
    ? (detailsObj.sizes as string[])
    : ["S", "M", "L", "XL", "BESPOKE"];

  return {
    slug: row.slug,
    title: row.title,
    subtitle: row.subtitle || "Handcrafted Couture Piece · Dubai Atelier",
    category,
    edits: editsRaw,
    color,
    colorGroup,
    priceAed: Number(row.price_aed) || 0,
    compareAtAed:
      typeof detailsObj.compareAtAed === "number"
        ? detailsObj.compareAtAed
        : undefined,
    saleBadge:
      typeof detailsObj.saleBadge === "string" ? detailsObj.saleBadge : undefined,
    sizes,
    images: imagesRaw.length > 0 ? imagesRaw : [row.primary_image],
    fabric: row.fabric || "Pure Silk & Chiffon",
    embroidery:
      typeof detailsObj.embroidery === "string"
        ? detailsObj.embroidery
        : "Handcrafted Atelier Needlework & Crystal Detailing",
    silhouette:
      typeof detailsObj.silhouette === "string"
        ? detailsObj.silhouette
        : "Tailored Ceremonial Silhouette",
    dispatch: row.lead_time || "Made to Measure · 7–10 Days",
    description:
      typeof detailsObj.description === "string"
        ? detailsObj.description
        : row.subtitle || "Handcrafted in the UAE by Lujain Atelier.",
    bestsellerRank:
      typeof detailsObj.bestsellerRank === "number"
        ? detailsObj.bestsellerRank
        : index + 1,
    createdOrder:
      typeof detailsObj.createdOrder === "number"
        ? detailsObj.createdOrder
        : 100 + index,
  };
}

export async function fetchActiveProductsFromSupabase(): Promise<Product[]> {
  try {
    const { data, error } = await supabase
      .from("products")
      .select("*")
      .eq("is_active", true)
      .order("created_at", { ascending: false });

    if (error || !data || data.length === 0) {
      return STATIC_PRODUCTS;
    }

    return (data as ProductDbRow[]).map((row, i) => mapDbRowToProduct(row, i));
  } catch {
    return STATIC_PRODUCTS;
  }
}

export async function fetchProductBySlugFromSupabase(
  slug: string
): Promise<Product | undefined> {
  try {
    const { data, error } = await supabase
      .from("products")
      .select("*")
      .eq("slug", slug)
      .eq("is_active", true)
      .maybeSingle();

    if (!error && data) {
      return mapDbRowToProduct(data as ProductDbRow);
    }
  } catch {
    // fallback to static catalog below
  }

  return STATIC_PRODUCTS.find((p) => p.slug === slug);
}
