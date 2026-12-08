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
      .neq("slug", "__lujain_promo_codes__")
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
    const bodyImages = Array.isArray(body?.images)
      ? (body.images as unknown[])
          .filter((x): x is string => typeof x === "string" && x.trim().length > 0)
          .map((x) => x.trim())
      : [];
    const primaryImage =
      typeof body?.primaryImage === "string" && body.primaryImage.trim()
        ? body.primaryImage.trim()
        : bodyImages[0] || "";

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
        : bodyImages[1] || null;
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

    const discountPercent = Number(body?.discountPercent);
    const hasDiscount =
      Number.isFinite(discountPercent) && discountPercent > 0 && discountPercent < 95;
    const finalPriceAed = hasDiscount
      ? Math.round(priceAed * (1 - discountPercent / 100))
      : priceAed;
    const compareAtAed = hasDiscount ? priceAed : undefined;
    const saleBadge = hasDiscount ? `${Math.round(discountPercent)}% OFF` : undefined;
    const edits = hasDiscount ? [collectionEdit, "Sale"] : [collectionEdit];

    const images =
      bodyImages.length > 0
        ? bodyImages
        : [primaryImage, hoverImage].filter((x): x is string => Boolean(x));

    const { data, error } = await supabase
      .from("products")
      .insert([
        {
          slug,
          title: title.toUpperCase(),
          subtitle,
          category,
          collection_edit: collectionEdit,
          price_aed: finalPriceAed,
          currency: "AED",
          lead_time: leadTime,
          fabric,
          color,
          primary_image: primaryImage,
          hover_image: hoverImage,
          details: {
            edits,
            colorGroup: inferColorGroup(color),
            sizes: ["S", "M", "L", "XL", "BESPOKE"],
            images,
            embroidery: "Handcrafted Atelier Needlework & Crystal Detailing",
            silhouette: "Tailored Ceremonial Silhouette",
            description,
            ...(compareAtAed ? { compareAtAed, saleBadge } : {}),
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

    // Handle Discount % apply / clear
    if (typeof body.discount_percent === "number" || body.clear_discount === true) {
      const { data: existingRow, error: fetchErr } = await supabase
        .from("products")
        .select("price_aed, collection_edit, details")
        .eq("id", id)
        .single();

      if (fetchErr || !existingRow) {
        return NextResponse.json({ error: "Product not found." }, { status: 404 });
      }

      const detailsObj =
        existingRow.details &&
        !Array.isArray(existingRow.details) &&
        typeof existingRow.details === "object"
          ? { ...(existingRow.details as Record<string, unknown>) }
          : {};

      const currentEdits = Array.isArray(detailsObj.edits)
        ? (detailsObj.edits as string[])
        : existingRow.collection_edit
          ? [String(existingRow.collection_edit)]
          : ["New Arrivals"];

      const baseOriginal =
        typeof detailsObj.compareAtAed === "number" && detailsObj.compareAtAed > 0
          ? detailsObj.compareAtAed
          : Number(existingRow.price_aed);

      if (body.clear_discount === true || body.discount_percent <= 0) {
        updates.price_aed = baseOriginal;
        delete detailsObj.compareAtAed;
        delete detailsObj.saleBadge;
        detailsObj.edits = currentEdits.filter((e) => e !== "Sale");
        updates.details = detailsObj;
      } else {
        const pct = Math.min(95, Math.max(1, Math.round(body.discount_percent)));
        const discountedPrice = Math.max(1, Math.round(baseOriginal * (1 - pct / 100)));
        updates.price_aed = discountedPrice;
        detailsObj.compareAtAed = baseOriginal;
        detailsObj.saleBadge = `${pct}% OFF`;
        if (!currentEdits.includes("Sale")) {
          detailsObj.edits = [...currentEdits, "Sale"];
        }
        updates.details = detailsObj;
      }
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
