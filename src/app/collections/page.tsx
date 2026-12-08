"use client";

import { useState, useEffect, useMemo, Suspense } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { GarmentCategory, formatPrice } from "@/data/catalog";
import { getLocalizedProduct } from "@/data/translations";
import { useStore } from "@/components/StoreContext";

type SortOption = "newest" | "oldest" | "price-asc" | "price-desc";
type OrderTypeFilter = "all" | "bespoke" | "rtw";

const CATEGORIES: ("All" | GarmentCategory)[] = [
  "All",
  "Jalabiyas",
  "Moroccan Kaftans",
  "Cape Sets",
  "Evening Gown",
  "Dresses",
  "Kaftans",
];

const CATEGORY_LABELS_AR: Record<string, string> = {
  All: "الكل",
  Jalabiyas: "جلابيات",
  "Moroccan Kaftans": "قفاطين مغربية",
  "Cape Sets": "أطقم كيب",
  "Evening Gown": "فساتين سهرة",
  Dresses: "فساتين",
  Kaftans: "قفاطين",
};

function CollectionsContent() {
  const searchParams = useSearchParams();
  const catParam = searchParams.get("cat");
  const [activeCategory, setActiveCategory] = useState<"All" | GarmentCategory>("All");
  const [orderType, setOrderType] = useState<OrderTypeFilter>("all");
  const [sortBy, setSortBy] = useState<SortOption>("newest");
  const { addToCart, lang, products, currency } = useStore();
  const isAr = lang === "ar";

  useEffect(() => {
    if (catParam && CATEGORIES.includes(catParam as GarmentCategory)) {
      setActiveCategory(catParam as GarmentCategory);
    } else if (!catParam) {
      setActiveCategory("All");
    }
  }, [catParam]);

  const filteredAndSortedProducts = useMemo(() => {
    let list =
      activeCategory === "All"
        ? [...products]
        : products.filter((p) => p.category === activeCategory);

    if (orderType === "bespoke") {
      list = list.filter((p) => p.edits?.includes("Couture"));
    } else if (orderType === "rtw") {
      list = list.filter((p) => !p.edits?.includes("Couture"));
    }

    list.sort((a, b) => {
      if (sortBy === "newest") {
        return (b.createdOrder ?? 0) - (a.createdOrder ?? 0);
      }
      if (sortBy === "oldest") {
        return (a.createdOrder ?? 0) - (b.createdOrder ?? 0);
      }
      if (sortBy === "price-asc") {
        return a.priceAed - b.priceAed;
      }
      if (sortBy === "price-desc") {
        return b.priceAed - a.priceAed;
      }
      return 0;
    });

    return list;
  }, [products, activeCategory, orderType, sortBy]);

  return (
    <section className="section-wrap" style={{ paddingTop: "0px" }} dir={isAr ? "rtl" : "ltr"}>
      <div className="section-header" style={{ textAlign: "center", marginBottom: "28px" }}>
        <span className="section-subtitle">
          {isAr ? "تصاميم جاهزة ومفصلة حسب الطلب" : "Ready to Wear & Made to Measure"}
        </span>
        <h1 className="section-title" style={{ fontSize: "38px", marginTop: "8px" }}>
          {isAr ? "تشكيلات الهوت كوتور" : "The Couture Collections"}
        </h1>
        <p style={{ maxWidth: "600px", margin: "12px auto 0", color: "#6E7687", fontSize: "14px" }}>
          {isAr
            ? "جلابيات مطرزة يدوياً، قفاطين مغربية انسيابية، وأطقم كيب حرير فرنسية مصممة في دبي."
            : "Hand-embroidered Jalabiyas, fluid Moroccan Kaftans, and French silk cape sets tailored in Dubai."}
        </p>
      </div>

      {/* Category Filter Pills */}
      <div style={{ display: "flex", justifyContent: "center", flexWrap: "wrap", gap: "10px", marginBottom: "20px" }}>
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setActiveCategory(cat)}
            style={{
              padding: "8px 18px",
              fontSize: "12px",
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              borderRadius: "20px",
              border: activeCategory === cat ? "1px solid #0E1015" : "1px solid #DDE2EC",
              backgroundColor: activeCategory === cat ? "#0E1015" : "#ffffff",
              color: activeCategory === cat ? "#ffffff" : "#0E1015",
              cursor: "pointer",
              transition: "all 0.2s ease",
            }}
          >
            {isAr ? CATEGORY_LABELS_AR[cat] || cat : cat}
          </button>
        ))}
      </div>

      {/* Sort & Order-Type Toolbar */}
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "12px",
          padding: "14px 18px",
          marginBottom: "32px",
          backgroundColor: "#FFFFFF",
          border: "1px solid #DDE2EC",
          borderRadius: "10px",
        }}
      >
        {/* Order Type Filter */}
        <div style={{ display: "flex", alignItems: "center", flexWrap: "wrap", gap: "8px" }}>
          <span style={{ fontSize: "11px", textTransform: "uppercase", letterSpacing: "0.1em", color: "#6E7687", fontWeight: 600 }}>
            {isAr ? "النوع:" : "Type:"}
          </span>
          {(
            [
              { id: "all", en: "All", ar: "الكل" },
              { id: "bespoke", en: "Bespoke Order", ar: "تفصيل خاص" },
              { id: "rtw", en: "Ready to Wear", ar: "جاهز للارتداء" },
            ] as const
          ).map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setOrderType(t.id)}
              style={{
                padding: "6px 12px",
                fontSize: "11.5px",
                borderRadius: "16px",
                border: orderType === t.id ? "1px solid #0E1015" : "1px solid #E2E6EF",
                backgroundColor: orderType === t.id ? "#0E1015" : "#FAFAFC",
                color: orderType === t.id ? "#FFFFFF" : "#1A1D24",
                cursor: "pointer",
                transition: "all 0.2s ease",
              }}
            >
              {isAr ? t.ar : t.en}
            </button>
          ))}
        </div>

        {/* Count + Sort Select */}
        <div style={{ display: "flex", alignItems: "center", gap: "14px", flexWrap: "wrap" }}>
          <span style={{ fontSize: "12px", color: "#6E7687" }}>
            {isAr
              ? `${filteredAndSortedProducts.length} قطعة`
              : `${filteredAndSortedProducts.length} ${filteredAndSortedProducts.length === 1 ? "Piece" : "Pieces"}`}
          </span>

          <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
            <label
              htmlFor="collectionSortSelect"
              style={{ fontSize: "11px", textTransform: "uppercase", letterSpacing: "0.1em", color: "#6E7687", fontWeight: 600 }}
            >
              {isAr ? "الترتيب:" : "Sort by:"}
            </label>
            <select
              id="collectionSortSelect"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
              style={{
                padding: "7px 12px",
                fontSize: "12.5px",
                border: "1px solid #DDE2EC",
                borderRadius: "6px",
                backgroundColor: "#FAFAFC",
                color: "#0E1015",
                cursor: "pointer",
                outline: "none",
              }}
            >
              <option value="newest">{isAr ? "الأحدث إلى الأقدم" : "New to Old"}</option>
              <option value="oldest">{isAr ? "الأقدم إلى الأحدث" : "Old to New"}</option>
              <option value="price-asc">{isAr ? "السعر: من الأقل للأعلى" : "Price: Low to High"}</option>
              <option value="price-desc">{isAr ? "السعر: من الأعلى للأقل" : "Price: High to Low"}</option>
            </select>
          </div>
        </div>
      </div>

      {/* Product Grid using template.css */}
      <div className="product-grid">
        {filteredAndSortedProducts.map((p) => {
          const loc = getLocalizedProduct(p, lang);
          return (
            <article key={p.slug} className="product-card" style={{ opacity: 1, transform: "none" }}>
              <div className="product-frame">
                <Link href={`/products/${p.slug}`}>
                  <img
                    src={p.images[0]}
                    alt={loc.title}
                    className="product-img-default"
                    style={{ opacity: 1 }}
                  />
                  {p.images[1] && (
                    <img
                      src={p.images[1]}
                      alt={loc.title}
                      className="product-img-hover"
                    />
                  )}
                </Link>
                <span className={`product-badge ${p.edits?.includes("Couture") ? "bespoke" : "rtw"}`}>
                  {p.saleBadge
                    ? p.saleBadge
                    : p.edits?.includes("Couture")
                      ? isAr ? "تفصيل خاص" : "Bespoke Order"
                      : isAr ? "جاهز للارتداء" : "Ready to Wear"}
                </span>
              </div>
              <div className="product-meta">
                <div className="product-info">
                  <span className="product-tag">{p.fabric}</span>
                  <Link href={`/products/${p.slug}`} className="product-name">
                    {loc.title}
                  </Link>
                  <div className="product-price" style={{ display: "flex", alignItems: "center", gap: "8px", flexWrap: "wrap" }}>
                    <span>{formatPrice(p.priceAed, currency)}</span>
                    {p.compareAtAed && p.compareAtAed > p.priceAed && (
                      <span style={{ textDecoration: "line-through", color: "#8C93A3", fontSize: "12px", fontWeight: 400 }}>
                        {formatPrice(p.compareAtAed, currency)}
                      </span>
                    )}
                  </div>
                </div>
                <button
                  type="button"
                  className="card-cart-btn"
                  onClick={() => addToCart(p, "Standard", true)}
                  aria-label={isAr ? "أضف للحقيبة" : "Add to bag"}
                  title={isAr ? "أضف للحقيبة" : "Add to bag"}
                >
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true">
                    <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
                    <line x1="3" y1="6" x2="21" y2="6" />
                    <path d="M16 10a4 4 0 0 1-8 0" />
                  </svg>
                </button>
              </div>
            </article>
          );
        })}
      </div>

      {filteredAndSortedProducts.length === 0 && (
        <div style={{ textAlign: "center", padding: "60px", color: "#6E7687" }}>
          {isAr ? "لا توجد قطع مطابقة للفلتر المحدد حالياً." : "No pieces found matching your selected filters."}
        </div>
      )}
    </section>
  );
}

export default function CollectionsPage() {
  return (
    <>
      <Header />
      <main style={{ minHeight: "80vh", paddingTop: "36px", paddingBottom: "80px", backgroundColor: "#FAFAFC" }}>
        <Suspense fallback={<div style={{ textAlign: "center", padding: "80px", color: "#6E7687" }}>Loading collection...</div>}>
          <CollectionsContent />
        </Suspense>
      </main>
      <Footer />
    </>
  );
}
