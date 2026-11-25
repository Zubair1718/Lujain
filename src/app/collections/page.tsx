"use client";

import { useState, useEffect, Suspense } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { PRODUCTS, GarmentCategory } from "@/data/catalog";
import { useStore } from "@/components/StoreContext";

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
  const { addToCart, lang } = useStore();

  useEffect(() => {
    if (catParam && CATEGORIES.includes(catParam as any)) {
      setActiveCategory(catParam as GarmentCategory);
    } else if (!catParam) {
      setActiveCategory("All");
    }
  }, [catParam]);

  const filteredProducts =
    activeCategory === "All"
      ? PRODUCTS
      : PRODUCTS.filter((p) => p.category === activeCategory);

  return (
    <section className="section-wrap" style={{ paddingTop: "0px" }}>
      <div className="section-header" style={{ textAlign: "center", marginBottom: "28px" }}>
        <span className="section-subtitle">
          {lang === 'ar' ? 'تصاميم جاهزة ومفصلة حسب الطلب' : 'Ready to Wear & Made to Measure'}
        </span>
        <h1 className="section-title" style={{ fontSize: "38px", marginTop: "8px" }}>
          {lang === 'ar' ? 'تشكيلات الهوت كوتور' : 'The Couture Collections'}
        </h1>
        <p style={{ maxWidth: "600px", margin: "12px auto 0", color: "#6E7687", fontSize: "14px" }}>
          {lang === 'ar'
            ? 'جلابيات مطرزة يدوياً، قفاطين مغربية انسيابية، وأطقم كيب حرير فرنسية مصممة في دبي.'
            : 'Hand-embroidered Jalabiyas, fluid Moroccan Kaftans, and French silk cape sets tailored in Dubai.'}
        </p>
      </div>

      {/* Category Filter Pills */}
      <div style={{ display: "flex", justifyContent: "center", flexWrap: "wrap", gap: "10px", marginBottom: "40px" }}>
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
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
            {lang === 'ar' ? (CATEGORY_LABELS_AR[cat] || cat) : cat}
          </button>
        ))}
      </div>

      {/* Product Grid using template.css */}
      <div className="product-grid">
        {filteredProducts.map((p) => (
          <article key={p.slug} className="product-card" style={{ opacity: 1, transform: "none" }}>
            <div className="product-frame">
              <Link href={`/products/${p.slug}`}>
                <img
                  src={p.images[0]}
                  alt={p.title}
                  className="product-img-default"
                  style={{ opacity: 1 }}
                />
                {p.images[1] && (
                  <img
                    src={p.images[1]}
                    alt={p.title}
                    className="product-img-hover"
                  />
                )}
              </Link>
              <span className={`product-badge ${p.edits?.includes("Couture") ? "bespoke" : "rtw"}`}>
                {p.edits?.includes("Couture")
                  ? (lang === 'ar' ? 'طلب تفصيل' : 'Bespoke Order')
                  : (lang === 'ar' ? 'تصميم جاهز' : 'Ready to Wear')}
              </span>
            </div>
            <div className="product-meta">
              <div className="product-info">
                <span className="product-tag">{p.fabric}</span>
                <Link href={`/products/${p.slug}`} className="product-name">
                  {p.title}
                </Link>
                <div className="product-price">AED {p.priceAed.toLocaleString()}</div>
              </div>
              <button
                className="card-cart-btn"
                onClick={() => addToCart(p, "Standard", true)}
                aria-label={lang === 'ar' ? 'أضف للحقيبة' : 'Add to bag'}
                title={lang === 'ar' ? 'أضف للحقيبة' : 'Add to bag'}
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true">
                  <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
                  <line x1="3" y1="6" x2="21" y2="6" />
                  <path d="M16 10a4 4 0 0 1-8 0" />
                </svg>
              </button>
            </div>
          </article>
        ))}
      </div>

      {filteredProducts.length === 0 && (
        <div style={{ textAlign: "center", padding: "60px", color: "#6E7687" }}>
          {lang === 'ar' ? 'لا توجد قطع في هذه الفئة حالياً.' : 'No pieces found in this category.'}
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
