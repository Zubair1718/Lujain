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
} from "lucide-react";
import {
  Product,
  PRODUCTS,
  formatPrice,
  buildWhatsAppUrl,
} from "@/data/catalog";
import { useStore } from "@/components/StoreContext";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function ProductDetailClient({
  product,
}: {
  product: Product;
}) {
  const { currency, addToCart } = useStore();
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
      window.location.href = "/cart";
    }, 400);
  };

  const buyNowUrl = buildWhatsAppUrl(
    `Hello Lujain Dubai, I would like to purchase:\n\n• ${product.title}\n• Quantity: ${quantity}\n• Size: ${selectedSize}${selectedSize === "BESPOKE" && bespokeNotes.trim()
      ? `\n• Custom Measurements: ${bespokeNotes.trim()}`
      : ""
    }\n• Price: ${formatPrice(product.priceAed * quantity, currency)}\n\nPlease share payment & delivery confirmation.`
  );

  const relatedProducts = PRODUCTS.filter((p) => p.slug !== product.slug).slice(
    0,
    4
  );

  return (
    <div className="min-h-screen bg-white text-[#0E1015] flex flex-col font-sans">
      <Header />

      <main className="flex-1" style={{ paddingTop: "110px", paddingBottom: "100px" }}>
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12">

          {/* Breadcrumb Navigation */}
          <nav
            aria-label="Breadcrumb"
            className="text-[11px] uppercase tracking-[0.18em] text-[#8C93A3] mb-8 sm:mb-10 flex flex-wrap items-center gap-2"
          >
            <Link href="/" className="hover:text-[#0E1015] transition-colors">
              Home
            </Link>
            <span className="text-[#C4C8D0]">/</span>
            <Link href="/collections" className="hover:text-[#0E1015] transition-colors">
              Collections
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

          {/* Product Showcase: Left Gallery + Right Details */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 xl:gap-18 items-start">

            {/* LEFT: Image Gallery with Next/Prev Arrows */}
            <div className="lg:col-span-7 flex flex-col-reverse sm:flex-row gap-4 items-start lg:sticky lg:top-[120px]">

              {/* Thumbnail Strip */}
              {totalImages > 1 && (
                <div className="flex sm:flex-col gap-3 shrink-0 overflow-x-auto sm:overflow-visible w-full sm:w-[76px] pb-2 sm:pb-0">
                  {product.images.map((img, idx) => (
                    <button
                      key={img + idx}
                      type="button"
                      onClick={() => setActiveImageIdx(idx)}
                      style={{
                        borderColor: activeImageIdx === idx ? "#0E1015" : "#E5E7EB",
                        opacity: activeImageIdx === idx ? 1 : 0.6,
                      }}
                      className="relative w-[64px] sm:w-full aspect-[3/4] bg-[#F7F7F6] overflow-hidden cursor-pointer transition-all duration-200 border"
                      aria-label={`View image ${idx + 1}`}
                    >
                      <Image
                        src={img}
                        alt={`${product.title} view ${idx + 1}`}
                        fill
                        sizes="76px"
                        className="object-cover object-top"
                      />
                    </button>
                  ))}
                </div>
              )}

              {/* Main Image Viewport with Next/Prev Controls */}
              <div className="relative flex-1 w-full aspect-[3/4] bg-[#F7F7F6] overflow-hidden group">
                {product.saleBadge && (
                  <span
                    style={{ backgroundColor: "#0E1015", color: "#FFFFFF" }}
                    className="absolute top-4 left-4 z-10 text-[10px] tracking-[0.2em] uppercase font-medium px-3 py-1.5"
                  >
                    {product.saleBadge}
                  </span>
                )}

                <Image
                  src={product.images[activeImageIdx] ?? product.images[0]}
                  alt={product.title}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 55vw"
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
                        backgroundColor: "rgba(255, 255, 255, 0.9)",
                        color: "#0E1015",
                      }}
                      className="absolute left-3.5 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full flex items-center justify-center shadow-md hover:bg-white transition-all cursor-pointer"
                    >
                      <ChevronLeft className="w-5 h-5" />
                    </button>

                    <button
                      type="button"
                      onClick={handleNextImage}
                      aria-label="Next image"
                      style={{
                        backgroundColor: "rgba(255, 255, 255, 0.9)",
                        color: "#0E1015",
                      }}
                      className="absolute right-3.5 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full flex items-center justify-center shadow-md hover:bg-white transition-all cursor-pointer"
                    >
                      <ChevronRight className="w-5 h-5" />
                    </button>

                    {/* Image Counter */}
                    <div
                      style={{
                        backgroundColor: "rgba(14, 16, 21, 0.75)",
                        color: "#FFFFFF",
                      }}
                      className="absolute bottom-4 right-4 z-10 text-[11px] tracking-widest font-mono px-2.5 py-1 rounded"
                    >
                      0{activeImageIdx + 1} / 0{totalImages}
                    </div>
                  </>
                )}
              </div>
            </div>

            {/* RIGHT: Elegant, Balanced Editorial Details */}
            <div className="lg:col-span-5 flex flex-col justify-start">

              {/* Category */}
              <span className="text-[11px] uppercase tracking-[0.2em] font-medium text-[#8C93A3] block mb-2.5">
                {product.category} · {product.edits?.[0] || "Couture"}
              </span>

              {/* Title */}
              <h1 className="text-2xl sm:text-3xl lg:text-[32px] font-serif font-light text-[#0E1015] tracking-tight leading-snug mb-3">
                {product.title}
              </h1>

              {/* Price */}
              <div className="flex items-baseline gap-3 mb-6">
                <span className="text-xl sm:text-2xl font-light text-[#0E1015]">
                  {formatPrice(product.priceAed, currency)}
                </span>
                {product.compareAtAed && (
                  <span className="line-through text-sm text-[#9CA3AF]">
                    {formatPrice(product.compareAtAed, currency)}
                  </span>
                )}
              </div>

              {/* Description */}
              <div className="space-y-3 pb-6 border-b border-[#E5E7EB]">
                <span className="text-xs uppercase tracking-wider font-semibold text-[#0E1015] block">
                  Description
                </span>
                <p className="text-xs sm:text-[13.5px] text-[#4A5568] leading-relaxed">
                  {product.description}
                </p>
                <div className="text-[12px] text-[#6E7687] space-y-1 pt-1">
                  <p>• <strong>Fabric:</strong> {product.fabric}</p>
                  <p>• <strong>Embroidery:</strong> {product.embroidery}</p>
                  <p>• <strong>Silhouette:</strong> {product.silhouette}</p>
                  <p>• <strong>Dispatch:</strong> {product.dispatch}</p>
                  <p>• <strong>Care:</strong> Specialist Dry Clean Only</p>
                </div>
              </div>

              {/* Size Selector */}
              <div className="py-6 border-b border-[#E5E7EB]">
                <div className="flex items-center justify-between mb-3.5">
                  <span className="text-xs uppercase tracking-widest font-semibold text-[#0E1015]">
                    Size
                  </span>
                  <span className="text-xs text-[#6E7687]">
                    Selected: <strong className="text-[#0E1015]">{selectedSize}</strong>
                  </span>
                </div>

                <div className="flex flex-wrap gap-2.5">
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
                          borderColor: active ? "#0E1015" : "#D1D5DB",
                          borderWidth: "1px",
                        }}
                        className="min-w-[54px] h-[42px] px-4 text-xs uppercase tracking-[0.12em] font-medium transition-all duration-200 cursor-pointer flex items-center justify-center"
                      >
                        {size}
                      </button>
                    );
                  })}
                </div>

                {selectedSize === "BESPOKE" && (
                  <div className="mt-4 p-4 bg-[#F9FAFB] border border-[#E5E7EB] space-y-2">
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-[#0E1015] block">
                      Custom Measurements (Optional)
                    </span>
                    <input
                      type="text"
                      value={bespokeNotes}
                      onChange={(e) => setBespokeNotes(e.target.value)}
                      placeholder="e.g. Height 168cm, Abaya Length 58 in, Bust 36 in"
                      className="w-full border border-[#D1D5DB] px-3.5 py-2 text-xs text-[#0E1015] bg-white focus:outline-none focus:border-[#0E1015]"
                    />
                    <p className="text-[10px] text-[#6E7687]">
                      Our master atelier cutter in Dubai will also verify measurements via WhatsApp.
                    </p>
                  </div>
                )}
              </div>

              {/* Quantity Stepper */}
              <div className="py-6 border-b border-[#E5E7EB]">
                <span className="text-xs uppercase tracking-widest font-semibold text-[#0E1015] block mb-3">
                  Quantity
                </span>
                <div className="inline-flex items-center border border-[#0E1015]">
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    style={{ backgroundColor: "#0E1015", color: "#FFFFFF" }}
                    className="w-8 h-8 flex items-center justify-center hover:opacity-80 transition-opacity cursor-pointer"
                    aria-label="Decrease quantity"
                  >
                    <Minus className="w-3.5 h-3.5" />
                  </button>
                  <span className="w-12 text-center text-xs font-semibold text-[#0E1015]">
                    {quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => q + 1)}
                    style={{ backgroundColor: "#0E1015", color: "#FFFFFF" }}
                    className="w-8 h-8 flex items-center justify-center hover:opacity-80 transition-opacity cursor-pointer"
                    aria-label="Increase quantity"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              {/* Action Buttons: Add to Bag & Buy Now (WhatsApp Concierge) */}
              <div className="space-y-3 pt-6">
                <button
                  type="button"
                  onClick={handleAddToCart}
                  style={{
                    backgroundColor: "#0E1015",
                    color: "#FFFFFF",
                  }}
                  className="w-full h-[52px] hover:bg-[#C5A059] text-xs uppercase tracking-[0.2em] font-medium transition-all duration-200 flex items-center justify-center gap-2.5 cursor-pointer shadow-sm"
                >
                  {justAdded ? (
                    <>
                      <Check className="w-4 h-4 text-white" />
                      <span>Added to Shopping Bag</span>
                    </>
                  ) : (
                    <>
                      <ShoppingBag className="w-4 h-4" />
                      <span>Add to Shopping Bag</span>
                    </>
                  )}
                </button>

                <a
                  href={buyNowUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    backgroundColor: "#FFFFFF",
                    color: "#0E1015",
                    borderColor: "#0E1015",
                    borderWidth: "1px",
                  }}
                  className="w-full h-[50px] hover:bg-[#0E1015] hover:text-white text-xs uppercase tracking-[0.18em] font-medium transition-all duration-200 flex items-center justify-center gap-2.5"
                >
                  <MessageCircle className="w-4 h-4 text-[#25D366]" />
                  <span>Order via WhatsApp Concierge</span>
                </a>
              </div>

              {/* Understated Delivery & Fittings Note */}
              <div className="pt-6 text-[11px] text-[#6E7687] leading-relaxed">
                <p>• Complimentary UAE delivery on all orders over AED 250.</p>
                <p>• Bespoke fitting consultations available across Dubai, Abu Dhabi, and Sharjah.</p>
              </div>

            </div>
          </div>

          {/* You May Also Like / Curated Selection Section */}
          <section className="mt-24 pt-16 border-t border-[#E5E7EB]">
            <div className="text-center mb-12">
              <span className="text-[11px] uppercase tracking-[0.2em] font-medium text-[#8C93A3] block mb-1.5">
                Curated Selection
              </span>
              <h2 className="text-2xl sm:text-3xl font-serif font-light text-[#0E1015]">
                You May Also Like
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
                      {p.edits?.includes("Couture") ? "Bespoke" : "Ready to Wear"}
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
                      aria-label="Add to bag"
                      title="Add to bag"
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