import { NextResponse } from "next/server";
import { supabase } from "@/lib/supabase";
import { isAdminAuthenticated } from "@/lib/admin-auth";
import {
  fetchActiveProductsFromSupabase,
  inferColorGroup,
  ProductDbRow,
  slugifyTitle,
} from "@/lib/products";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const includeAll = searchParams.get("all") === "1";

  if (includeAll) {
    if (!(await isAdminAuthenticated())) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
    const { data, error } = await supabase
      .from("products")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }
    return NextResponse.json({ rows: (data || []) as ProductDbRow[] });
  }

  const products = await fetchActiveProductsFromSupabase();
  return NextResponse.json({ products });
}

export async function POST(request: Request) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await request.json();
    const title = typeof body?.title === "string" ? body.title.trim() : "";
    const category =
      typeof body?.category === "string" ? body.category.trim() : "";
    const priceAed = Number(body?.priceAed);
    const primaryImage =
      typeof body?.primaryImage === "string" ? body.primaryImage.trim() : "";

    if (!title || !category || !Number.isFinite(priceAed) || priceAed <= 0 || !primaryImage) {
      return NextResponse.json(
        {
          error:
            "Title, category, valid price (AED), and primary image URL are required.",
        },
        { status: 400 }
      );
    }

    const baseSlug = slugifyTitle(
      typeof body?.slug === "string" && body.slug.trim()
        ? body.slug
        : title
    );
    const slug = baseSlug || `piece-${Date.now()}`;
    const hoverImage =
      typeof body?.hoverImage === "string" && body.hoverImage.trim()
        ? body.hoverImage.trim()
        : null;
    const collectionEdit =
      typeof body?.collectionEdit === "string" && body.collectionEdit.trim()
        ? body.collectionEdit.trim()
        : "New Arrivals";
    const color =
      typeof body?.color === "string" && body.color.trim()
        ? body.color.trim()
        : "Obsidian Black";
    const subtitle =
      typeof body?.subtitle === "string" && body.subtitle.trim()
        ? body.subtitle.trim()
        : null;
    const fabric =
      typeof body?.fabric === "string" && body.fabric.trim()
        ? body.fabric.trim()
        : "Pure Silk & Chiffon";
    const leadTime =
      typeof body?.leadTime === "string" && body.leadTime.trim()
        ? body.leadTime.trim()
        : "Made to Measure · 7–10 Days";
    const description =
      typeof body?.description === "string" && body.description.trim()
        ? body.description.trim()
        : subtitle || "Handcrafted in the UAE by Lujain Atelier.";

    const images = [primaryImage, hoverImage].filter((x): x is string =>
      Boolean(x)
    );

    const { data, error } = await supabase
      .from("products")
      .insert([
        {
          slug,
          title: title.toUpperCase(),
          subtitle,
          category,
          collection_edit: collectionEdit,
          price_aed: priceAed,
          currency: "AED",
          lead_time: leadTime,
          fabric,
          color,
          primary_image: primaryImage,
          hover_image: hoverImage,
          details: {
            edits: [collectionEdit],
            colorGroup: inferColorGroup(color),
            sizes: ["S", "M", "L", "XL", "BESPOKE"],
            images,
            embroidery: "Handcrafted Atelier Needlework & Crystal Detailing",
            silhouette: "Tailored Ceremonial Silhouette",
            description,
            bestsellerRank: 99,
            createdOrder: Math.floor(Date.now() / 1000),
          },
          is_active: true,
        },
      ])
      .select()
      .single();

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    return NextResponse.json({ row: data }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }
}

export async function PATCH(request: Request) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await request.json();
    const id = typeof body?.id === "string" ? body.id : "";
    if (!id) {
      return NextResponse.json({ error: "Product ID is required." }, { status: 400 });
    }

    const updates: Record<string, unknown> = {};
    if (typeof body.is_active === "boolean") updates.is_active = body.is_active;
    if (typeof body.price_aed === "number" && body.price_aed > 0) {
      updates.price_aed = body.price_aed;
    }
    if (typeof body.title === "string" && body.title.trim()) {
      updates.title = body.title.trim().toUpperCase();
    }

    if (Object.keys(updates).length === 0) {
      return NextResponse.json({ error: "No valid fields to update." }, { status: 400 });
    }

    const { data, error } = await supabase
      .from("products")
      .update(updates)
      .eq("id", id)
      .select()
      .single();

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    return NextResponse.json({ row: data });
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }
}

export async function DELETE(request: Request) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { searchParams } = new URL(request.url);
  const id = searchParams.get("id") || "";
  if (!id) {
    return NextResponse.json({ error: "Product ID is required." }, { status: 400 });
  }

  const { error } = await supabase.from("products").delete().eq("id", id);
  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ success: true });
}
