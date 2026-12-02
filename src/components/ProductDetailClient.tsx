"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Check,
  MessageCircle,
  ShoppingBag,
  ChevronLeft,
  ChevronRight,
  Minus,
  Plus,
  Heart,
} from "lucide-react";
import {
  Product,
  formatPrice,
  buildWhatsAppUrl,
} from "@/data/catalog";
import { getLocalizedProduct } from "@/data/translations";
import { useStore } from "@/components/StoreContext";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function ProductDetailClient({
  product,
}: {
  product: Product;
}) {
  const { currency, addToCart, wishlistSlugs, toggleWishlist, lang, products } = useStore();
  const isWishlisted = (wishlistSlugs || []).includes(product.slug);
  const isAr = lang === "ar";
  const loc = getLocalizedProduct(product, lang);
  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const [selectedSize, setSelectedSize] = useState<string>(
    product.sizes[0] || "M"
  );
  const [quantity, setQuantity] = useState(1);
  const [bespokeNotes, setBespokeNotes] = useState("");
  const [justAdded, setJustAdded] = useState(false);

  const totalImages = product.images.length;

  const handlePrevImage = () => {
    setActiveImageIdx((prev) => (prev - 1 + totalImages) % totalImages);
  };

  const handleNextImage = () => {
    setActiveImageIdx((prev) => (prev + 1) % totalImages);
  };

  const handleAddToCart = () => {
    const sizeLabel =
      selectedSize === "BESPOKE" && bespokeNotes.trim()
        ? `BESPOKE (${bespokeNotes.trim()})`
        : selectedSize;
    for (let i = 0; i < quantity; i++) {
      addToCart(product, sizeLabel, i === 0);
    }
    setJustAdded(true);
    setTimeout(() => {
      setJustAdded(false);
    }, 1500);
  };

  const buyNowUrl = buildWhatsAppUrl(
    `Hello Lujain Dubai, I would like to purchase:\n\n• ${product.title}\n• Quantity: ${quantity}\n• Size: ${selectedSize}${
      selectedSize === "BESPOKE" && bespokeNotes.trim()
        ? `\n• Custom Measurements: ${bespokeNotes.trim()}`
        : ""
    }\n• Price: ${formatPrice(product.priceAed * quantity, currency)}\n\nPlease share payment & delivery confirmation.`
  );

  const relatedProducts = products.filter((p) => p.slug !== product.slug).slice(
    0,
    4
  );

  return (
    <div className="min-h-screen bg-white text-[#0E1015] flex flex-col font-sans">
      <Header />

      {/* Main Container: Normal, balanced top padding */}
      <main className="flex-1" style={{ paddingTop: "24px", paddingBottom: "80px" }}>
        
        {/* Canvas container: Balanced width (1480px) to prevent empty right-side void on widescreen */}
        <div className="max-w-[1480px] w-full mx-auto px-5 sm:px-8 lg:px-12 xl:px-16">
          
          {/* Breadcrumb Navigation: Sits naturally below header with normal margin */}
          <nav
            aria-label="Breadcrumb"
            style={{ marginBottom: "18px" }}
            className="text-[11px] uppercase tracking-[0.18em] text-[#8C93A3] flex flex-wrap items-center gap-2"
          >
            <Link href="/" className="hover:text-[#0E1015] transition-colors">
              {isAr ? "الرئيسية" : "Home"}
            </Link>
            <span className="text-[#C4C8D0]">/</span>
            <Link href="/collections" className="hover:text-[#0E1015] transition-colors">
              {isAr ? "التشكيلات" : "Collections"}
            </Link>
            <span className="text-[#C4C8D0]">/</span>
            <Link
              href={`/collections?cat=${encodeURIComponent(product.category)}`}
              className="hover:text-[#0E1015] transition-colors"
            >
              {product.category}
            </Link>
            <span className="text-[#C4C8D0]">/</span>
            <span className="text-[#0E1015] font-medium">{product.title}</span>
          </nav>

          {/* Balanced 50/50 Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 xl:gap-20 items-start">
            
            {/* LEFT: Image Gallery with Next/Prev Arrows */}
            <div className="flex flex-col-reverse sm:flex-row gap-4 items-start lg:sticky lg:top-[120px]">
              
              {/* Thumbnail Strip */}
              {totalImages > 1 && (
                <div className="flex sm:flex-col gap-3.5 shrink-0 overflow-x-auto sm:overflow-visible w-full sm:w-[84px] pb-2 sm:pb-0">
                  {product.images.map((img, idx) => (
                    <button
                      key={img + idx}
                      type="button"
                      onClick={() => setActiveImageIdx(idx)}
                      style={{
                        borderColor: activeImageIdx === idx ? "#0E1015" : "#E5E7EB",
                        opacity: activeImageIdx === idx ? 1 : 0.65,
                      }}
                      className="relative w-[68px] sm:w-full aspect-[3/4] bg-[#F7F7F6] overflow-hidden cursor-pointer transition-all duration-200 border"
                      aria-label={`View image ${idx + 1}`}
                    >
                      <Image
                        src={img}
                        alt={`${product.title} view ${idx + 1}`}
                        fill
                        sizes="84px"
                        className="object-cover object-top"
                      />
                    </button>
                  ))}
                </div>
              )}

              {/* Main Image Viewport with Next/Prev Controls */}
              <div className="relative flex-1 w-full aspect-[3/4] bg-[#F7F7F6] overflow-hidden shadow-[0_2px_16px_rgba(0,0,0,0.04)] group" style={{ maxHeight: 'calc(100vh - 120px)' }}>
                {product.saleBadge && (
                  <span
                    style={{ backgroundColor: "#0E1015", color: "#FFFFFF" }}
                    className="absolute top-4 left-4 z-10 text-[10px] tracking-[0.2em] uppercase font-medium px-3 py-1.5 shadow-sm"
                  >
                    {product.saleBadge}
                  </span>
                )}

                <Image
                  src={product.images[activeImageIdx] ?? product.images[0]}
                  alt={product.title}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover object-top transition-opacity duration-300"
                />

                {/* Left / Right Arrow Navigation Over Image */}
                {totalImages > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={handlePrevImage}
                      aria-label="Previous image"
                      style={{
                        backgroundColor: "rgba(255, 255, 255, 0.92)",
                        color: "#0E1015",
                      }}
                      className="absolute left-4 top-1/2 -translate-y-1/2 z-10 w-11 h-11 rounded-full flex items-center justify-center shadow-md hover:bg-white transition-all cursor-pointer"
                    >
                      <ChevronLeft className="w-5 h-5" />
                    </button>

                    <button
                      type="button"
                      onClick={handleNextImage}
                      aria-label="Next image"
                      style={{
                        backgroundColor: "rgba(255, 255, 255, 0.92)",
                        color: "#0E1015",
                      }}
                      className="absolute right-4 top-1/2 -translate-y-1/2 z-10 w-11 h-11 rounded-full flex items-center justify-center shadow-md hover:bg-white transition-all cursor-pointer"
                    >
                      <ChevronRight className="w-5 h-5" />
                    </button>

                    {/* Image Counter */}
                    <div
                      style={{
                        backgroundColor: "rgba(14, 16, 21, 0.75)",
                        color: "#FFFFFF",
                      }}
                      className="absolute bottom-4 right-4 z-10 text-[11px] tracking-widest font-mono px-3 py-1 rounded shadow-sm"
                    >
                      0{activeImageIdx + 1} / 0{totalImages}
                    </div>
                  </>
                )}
              </div>
            </div>

            {/* RIGHT: Spacious Editorial Details with Explicit Line Spacing & Margins */}
            <div className="w-full flex flex-col justify-start">
              
              {/* Category Eyebrow */}
              <span
                style={{ marginBottom: "12px", display: "block" }}
                className="text-[11px] sm:text-xs uppercase tracking-[0.25em] font-medium text-[#8C93A3]"
              >
                {loc.category} · {product.edits?.[0] || "Couture"}
              </span>

              {/* Title with Generous Line Height */}
              <h1
                style={{ marginBottom: "16px", lineHeight: 1.35 }}
                className="text-2xl sm:text-3xl lg:text-[34px] xl:text-[36px] font-serif font-light text-[#0E1015] tracking-tight"
              >
                {loc.title}
              </h1>

              {/* Price */}
              <div
                style={{ marginBottom: "28px" }}
                className="flex items-baseline gap-3"
              >
                <span className="text-2xl sm:text-3xl font-light text-[#0E1015] tracking-tight">
                  {formatPrice(product.priceAed, currency)}
                </span>
                {product.compareAtAed && (
                  <span className="line-through text-base text-[#9CA3AF]">
                    {formatPrice(product.compareAtAed, currency)}
                  </span>
                )}
                <span className="text-[11px] uppercase tracking-[0.15em] text-[#8C93A3] font-normal ml-1">
                  {isAr ? "(شامل ضريبة القيمة المضافة)" : "(VAT Inclusive)"}
                </span>
              </div>

              {/* Description & Specifications: Explicit Margins & Line Heights */}
              <div
                style={{
                  marginBottom: "32px",
                  paddingBottom: "32px",
                  borderBottom: "1px solid #E5E7EB",
                }}
              >
                <span
                  style={{
                    display: "block",
                    marginBottom: "14px",
                    fontSize: "12px",
                    fontWeight: 600,
                    letterSpacing: "0.2em",
                    textTransform: "uppercase",
                    color: "#0E1015",
                  }}
                >
                  {isAr ? "تفاصيل التصميم" : "Description"}
                </span>
                
                {/* Paragraph with Generous Line Height */}
                <p
                  style={{
                    fontSize: "14.5px",
                    lineHeight: "2.0",
                    color: "#4A5568",
                    marginBottom: "20px",
                  }}
                >
                  {loc.description}
                </p>

                {/* Atelier Specifications List with Explicit Vertical Margin Per Item */}
                <div
                  style={{
                    paddingTop: "16px",
                    borderTop: "1px solid #F3F4F6",
                  }}
                >
                  <p style={{ fontSize: "13.5px", lineHeight: "1.85", color: "#4A5568", marginBottom: "10px" }}>
                    • <strong style={{ color: "#0E1015", fontWeight: 600 }}>{isAr ? "القماش:" : "Fabric:"}</strong> {product.fabric}
                  </p>
                  <p style={{ fontSize: "13.5px", lineHeight: "1.85", color: "#4A5568", marginBottom: "10px" }}>
                    • <strong style={{ color: "#0E1015", fontWeight: 600 }}>{isAr ? "التطريز:" : "Embroidery:"}</strong> {product.embroidery}
                  </p>
                  <p style={{ fontSize: "13.5px", lineHeight: "1.85", color: "#4A5568", marginBottom: "10px" }}>
                    • <strong style={{ color: "#0E1015", fontWeight: 600 }}>{isAr ? "القصّة:" : "Silhouette:"}</strong> {product.silhouette}
                  </p>
                  <p style={{ fontSize: "13.5px", lineHeight: "1.85", color: "#4A5568", marginBottom: "10px" }}>
                    • <strong style={{ color: "#0E1015", fontWeight: 600 }}>{isAr ? "الشحن:" : "Dispatch:"}</strong> {product.dispatch}
                  </p>
                  <p style={{ fontSize: "13.5px", lineHeight: "1.85", color: "#4A5568", marginBottom: "0px" }}>
                    • <strong style={{ color: "#0E1015", fontWeight: 600 }}>{isAr ? "العناية:" : "Care:"}</strong> {isAr ? "تنظيف جاف متخصص فقط" : "Specialist Dry Clean Only"}
                  </p>
                </div>
              </div>

              {/* Size Selector: Explicit 32px Margin & Padding */}
              <div
                style={{
                  marginBottom: "32px",
                  paddingBottom: "32px",
                  borderBottom: "1px solid #E5E7EB",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    marginBottom: "16px",
                  }}
                >
                  <span
                    style={{
                      fontSize: "12px",
                      fontWeight: 600,
                      letterSpacing: "0.2em",
                      textTransform: "uppercase",
                      color: "#0E1015",
                    }}
                  >
                    {isAr ? "المقاس" : "Size"}
                  </span>
                  <span style={{ fontSize: "12px", color: "#6E7687" }}>
                    {isAr ? "المحدد: " : "Selected: "}<strong style={{ color: "#0E1015", fontWeight: 600 }}>{selectedSize}</strong>
                  </span>
                </div>

                <div style={{ display: "flex", flexWrap: "wrap", gap: "12px" }}>
                  {product.sizes.map((size) => {
                    const active = selectedSize === size;
                    return (
                      <button
                        key={size}
                        type="button"
                        onClick={() => setSelectedSize(size)}
                        style={{
                          backgroundColor: active ? "#0E1015" : "#FFFFFF",
                          color: active ? "#FFFFFF" : "#0E1015",
                          border: `1.5px solid ${active ? "#0E1015" : "#D1D5DB"}`,
                          minWidth: "62px",
                          height: "46px",
                          padding: "0 18px",
                          fontSize: "12px",
                          fontWeight: 600,
                          letterSpacing: "0.15em",
                          textTransform: "uppercase",
                          cursor: "pointer",
                          display: "inline-flex",
                          alignItems: "center",
                          justifyContent: "center",
                          transition: "all 0.2s ease",
                        }}
                      >
                        {size}
                      </button>
                    );
                  })}
                </div>

                {selectedSize === "BESPOKE" && (
                  <div
                    style={{
                      marginTop: "20px",
                      padding: "20px",
                      backgroundColor: "#F9FAFB",
                      border: "1px solid #E5E7EB",
                    }}
                  >
                    <span
                      style={{
                        display: "block",
                        marginBottom: "8px",
                        fontSize: "11px",
                        fontWeight: 600,
                        letterSpacing: "0.1em",
                        textTransform: "uppercase",
                        color: "#0E1015",
                      }}
                    >
                      Custom Measurements (Optional)
                    </span>
                    <input
                      type="text"
                      value={bespokeNotes}
                      onChange={(e) => setBespokeNotes(e.target.value)}
                      placeholder="e.g. Height 168cm, Abaya Length 58 in, Bust 36 in"
                      style={{
                        width: "100%",
                        border: "1px solid #D1D5DB",
                        padding: "10px 14px",
                        fontSize: "12px",
                        color: "#0E1015",
                        backgroundColor: "#FFFFFF",
                        outline: "none",
                        marginBottom: "6px",
                      }}
                    />
                    <p style={{ fontSize: "11px", color: "#6E7687", lineHeight: "1.6" }}>
                      Our master atelier cutter in Dubai will personally verify measurements via WhatsApp before hand-crafting.
                    </p>
                  </div>
                )}
              </div>

              {/* Quantity Stepper: Explicit 32px Margin & Padding */}
              <div
                style={{
                  marginBottom: "32px",
                  paddingBottom: "32px",
                  borderBottom: "1px solid #E5E7EB",
                }}
              >
                <span
                  style={{
                    display: "block",
                    marginBottom: "16px",
                    fontSize: "12px",
                    fontWeight: 600,
                    letterSpacing: "0.2em",
                    textTransform: "uppercase",
                    color: "#0E1015",
                  }}
                >
                  Quantity
                </span>
                
                <div style={{ display: "inline-flex", alignItems: "center", border: "1.5px solid #0E1015" }}>
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    style={{
                      backgroundColor: "#0E1015",
                      color: "#FFFFFF",
                      width: "42px",
                      height: "42px",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      cursor: "pointer",
                      border: "none",
                    }}
                    aria-label="Decrease quantity"
                  >
                    <Minus className="w-3.5 h-3.5" />
                  </button>
                  <span
                    style={{
                      width: "56px",
                      textAlign: "center",
                      fontSize: "13px",
                      fontWeight: 600,
                      color: "#0E1015",
                    }}
                  >
                    {quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => q + 1)}
                    style={{
                      backgroundColor: "#0E1015",
                      color: "#FFFFFF",
                      width: "42px",
                      height: "42px",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      cursor: "pointer",
                      border: "none",
                    }}
                    aria-label="Increase quantity"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              {/* Action Buttons: Add to Bag & Wishlist & WhatsApp Concierge */}
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: "14px",
                  marginBottom: "32px",
                }}
              >
                <div style={{ display: "flex", gap: "10px", width: "100%" }}>
                  <button
                    type="button"
                    onClick={handleAddToCart}
                    style={{
                      flex: 1,
                      height: "56px",
                      backgroundColor: "#0E1015",
                      color: "#FFFFFF",
                      fontSize: "12px",
                      fontWeight: 600,
                      letterSpacing: "0.25em",
                      textTransform: "uppercase",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      gap: "10px",
                      cursor: "pointer",
                      border: "none",
                      boxShadow: "0 2px 8px rgba(0,0,0,0.08)",
                      borderRadius: "2px",
                    }}
                  >
                    {justAdded ? (
                      <>
                        <Check className="w-4 h-4 text-white" />
                        <span>{isAr ? "تمت الإضافة للحقيبة" : "Added to Shopping Bag"}</span>
                      </>
                    ) : (
                      <>
                        <ShoppingBag className="w-4 h-4" />
                        <span>{isAr ? "أضف إلى حقيبة التسوق" : "Add to Shopping Bag"}</span>
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() => toggleWishlist(product.slug)}
                    title={isWishlisted ? (isAr ? "إزالة من قائمة الأمنيات" : "Remove from Wishlist") : (isAr ? "حفظ في قائمة الأمنيات" : "Save to Wishlist")}
                    aria-label={isWishlisted ? (isAr ? "إزالة من قائمة الأمنيات" : "Remove from Wishlist") : (isAr ? "حفظ في قائمة الأمنيات" : "Save to Wishlist")}
                    style={{
                      width: "56px",
                      height: "56px",
                      border: isWishlisted ? "1.5px solid #0E1015" : "1.5px solid #DDE2EC",
                      backgroundColor: isWishlisted ? "#0E1015" : "#FFFFFF",
                      color: isWishlisted ? "#FFFFFF" : "#0E1015",
                      borderRadius: "2px",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      cursor: "pointer",
                      transition: "all 0.2s ease",
                      flexShrink: 0,
                    }}
                  >
                    <Heart
                      className="w-5 h-5"
                      fill={isWishlisted ? "currentColor" : "none"}
                      stroke="currentColor"
                      strokeWidth={1.5}
                    />
                  </button>
                </div>

                <a
                  href={buyNowUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    width: "100%",
                    height: "54px",
                    backgroundColor: "#FFFFFF",
                    color: "#0E1015",
                    border: "1.5px solid #0E1015",
                    fontSize: "12px",
                    fontWeight: 600,
                    letterSpacing: "0.2em",
                    textTransform: "uppercase",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: "10px",
                    cursor: "pointer",
                    textDecoration: "none",
                  }}
                >
                  <MessageCircle className="w-4 h-4 text-[#25D366]" />
                  <span>{isAr ? "الطلب عبر كونسيرج واتساب" : "Order via WhatsApp Concierge"}</span>
                </a>
              </div>

              {/* Understated Delivery & Fittings Note */}
              <div
                style={{
                  fontSize: "12.5px",
                  color: "#6E7687",
                  lineHeight: "1.9",
                }}
              >
                <p>{isAr ? "• توصيل مجاني داخل الإمارات لكافة الطلبات التي تتجاوز 250 درهم." : "• Complimentary UAE delivery on all orders over AED 250."}</p>
                <p>{isAr ? "• استشارات قياس وتفصيل خاصة متوفرة في دبي وأبوظبي والشارقة." : "• Bespoke fitting consultations available across Dubai, Abu Dhabi, and Sharjah."}</p>
              </div>

            </div>
          </div>

          {/* You May Also Like / Curated Selection Section */}
          <section
            style={{
              marginTop: "100px",
              paddingTop: "60px",
              borderTop: "1px solid #E5E7EB",
            }}
          >
            <div className="text-center mb-12">
              <span className="text-[11px] uppercase tracking-[0.25em] font-medium text-[#8C93A3] block mb-2">
                {isAr ? "مختارات حصرية" : "Curated Selection"}
              </span>
              <h2 className="text-2xl sm:text-3xl font-serif font-light text-[#0E1015]">
                {isAr ? "قطع قد تنال إعجابكِ" : "You May Also Like"}
              </h2>
            </div>

            <div className="product-grid">
              {relatedProducts.map((p) => (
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
                      {p.edits?.includes("Couture") ? (isAr ? "تفصيل خاص" : "Bespoke") : (isAr ? "جاهز للارتداء" : "Ready to Wear")}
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
                      aria-label={isAr ? "أضف إلى الحقيبة" : "Add to bag"}
                      title={isAr ? "أضف إلى الحقيبة" : "Add to bag"}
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
          </section>

        </div>
      </main>

      <Footer />
    </div>
  );
}