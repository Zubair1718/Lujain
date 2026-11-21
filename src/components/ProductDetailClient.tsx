"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Check, MessageCircle, ShoppingBag, Truck, Sparkles, Clock, Ruler, ChevronDown } from "lucide-react";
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
  const [bespokeNotes, setBespokeNotes] = useState("");
  const [justAdded, setJustAdded] = useState(false);
  const [openTab, setOpenTab] = useState<"details" | "craft" | "delivery">("details");

  const handleAddToCart = () => {
    const sizeLabel =
      selectedSize === "BESPOKE" && bespokeNotes.trim()
        ? `BESPOKE (${bespokeNotes.trim()})`
        : selectedSize;
    addToCart(product, sizeLabel, true);
    setJustAdded(true);
    setTimeout(() => {
      setJustAdded(false);
      window.location.href = "/cart";
    }, 400);
  };

  const buyNowUrl = buildWhatsAppUrl(
    `Hello Lujain Dubai, I would like to purchase:\n\n• ${product.title}\n• Size: ${selectedSize}${
      selectedSize === "BESPOKE" && bespokeNotes.trim()
        ? `\n• Custom Measurements / Notes: ${bespokeNotes.trim()}`
        : ""
    }\n• Price: ${formatPrice(product.priceAed, currency)}\n\nPlease share payment & delivery confirmation.`
  );

  const relatedProducts = PRODUCTS.filter((p) => p.slug !== product.slug).slice(
    0,
    4
  );

  const installmentAmount = Math.round(product.priceAed / 4);

  return (
    <div className="min-h-screen bg-[#FAFAFC] text-[#0E1015] flex flex-col">
      <Header />

      <main className="flex-1" style={{ paddingTop: "120px", paddingBottom: "100px" }}>
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Breadcrumbs */}
          <nav
            aria-label="Breadcrumb"
            className="text-[12px] uppercase tracking-[0.1em] text-[#6E7687] mb-8 flex flex-wrap items-center gap-2"
          >
            <Link href="/" className="hover:text-[#0E1015] transition-colors">
              Home
            </Link>
            <span>/</span>
            <Link href="/collections" className="hover:text-[#0E1015] transition-colors">
              Collections
            </Link>
            <span>/</span>
            <Link href={`/collections?cat=${encodeURIComponent(product.category)}`} className="hover:text-[#0E1015] transition-colors">
              {product.category}
            </Link>
            <span>/</span>
            <span className="text-[#0E1015] font-medium">{product.title}</span>
          </nav>

          {/* Product Showcase: Gallery + Details */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-start">
            
            {/* Left Gallery: Vertical Thumbnails + Main View */}
            <div className="lg:col-span-7 flex flex-col-reverse sm:flex-row gap-4 lg:sticky lg:top-[120px]">
              
              {/* Thumbnails */}
              {product.images.length > 1 && (
                <div className="flex sm:flex-col gap-3 sm:w-[84px] shrink-0 overflow-x-auto sm:overflow-visible pb-2 sm:pb-0">
                  {product.images.map((img, idx) => (
                    <button
                      key={img + idx}
                      type="button"
                      onClick={() => setActiveImageIdx(idx)}
                      className={`relative w-[64px] sm:w-full aspect-[3/4] bg-[#f2f2ee] rounded-md overflow-hidden shrink-0 cursor-pointer transition-all duration-200 border-2 ${
                        activeImageIdx === idx
                          ? "border-[#0E1015] shadow-sm scale-102"
                          : "border-transparent opacity-70 hover:opacity-100"
                      }`}
                      aria-label={`View image ${idx + 1}`}
                    >
                      <Image
                        src={img}
                        alt={`${product.title} thumbnail ${idx + 1}`}
                        fill
                        sizes="84px"
                        className="object-cover object-top"
                      />
                    </button>
                  ))}
                </div>
              )}

              {/* Main Image Frame */}
              <div className="relative flex-1 aspect-[3/4] bg-[#f2f2ee] rounded-lg overflow-hidden shadow-sm">
                {product.saleBadge && (
                  <span className="absolute top-3 left-3 z-10 bg-[#0E1015] text-[#FAFAFC] text-[10px] tracking-[0.12em] uppercase font-medium px-3 py-1.5 rounded">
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
              </div>
            </div>

            {/* Right Buy Box */}
            <div className="lg:col-span-5 space-y-6">
              
              {/* Header Details */}
              <div className="space-y-2">
                <span className="text-[11px] uppercase tracking-[0.2em] font-semibold text-[#C5A059] block">
                  {product.category} · {product.edits?.[0] || "Couture"}
                </span>
                
                <h1 className="text-2xl sm:text-3xl lg:text-[32px] font-serif font-light text-[#0E1015] tracking-tight leading-snug">
                  {product.title}
                </h1>

                {/* Price Display */}
                <div className="pt-2 flex items-baseline gap-3">
                  <span className="text-xl sm:text-2xl font-medium text-[#0E1015]">
                    {formatPrice(product.priceAed, currency)}
                  </span>
                  {product.compareAtAed && (
                    <span className="line-through text-sm text-[#6E7687]">
                      {formatPrice(product.compareAtAed, currency)}
                    </span>
                  )}
                </div>

                {/* Tabby Installment Pill */}
                <div className="mt-3 p-3 bg-white border border-[#DDE2EC] rounded-lg flex items-center justify-between text-xs text-[#6E7687]">
                  <span>
                    Or 4 interest-free payments of <strong className="text-[#0E1015]">{formatPrice(installmentAmount, currency)}</strong>
                  </span>
                  <span className="px-2 py-0.5 bg-[#0E1015] text-white rounded text-[10px] font-semibold tracking-wider">
                    Tabby
                  </span>
                </div>
              </div>

              {/* Guarantees Strip */}
              <div className="grid grid-cols-3 gap-2 py-4 border-y border-[#DDE2EC] text-[11px] text-[#6E7687]">
                <div className="flex flex-col items-center text-center gap-1.5">
                  <Truck className="w-4 h-4 text-[#C5A059]" />
                  <span>Free UAE Shipping</span>
                </div>
                <div className="flex flex-col items-center text-center gap-1.5 border-x border-[#DDE2EC] px-1">
                  <Sparkles className="w-4 h-4 text-[#C5A059]" />
                  <span>Bespoke Tailoring</span>
                </div>
                <div className="flex flex-col items-center text-center gap-1.5">
                  <Clock className="w-4 h-4 text-[#C5A059]" />
                  <span>{product.dispatch}</span>
                </div>
              </div>

              {/* Size Selector */}
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs uppercase tracking-[0.15em] text-[#0E1015] font-semibold">
                    Select Size
                  </span>
                  <span className="text-xs text-[#6E7687]">
                    {selectedSize === "BESPOKE" ? "Made-to-Measure Custom Cut" : `Selected: ${selectedSize}`}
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
                        className={`min-w-[50px] h-[40px] px-4 text-xs uppercase tracking-[0.1em] font-medium rounded-full border transition-all duration-200 cursor-pointer ${
                          active
                            ? "bg-[#0E1015] text-white border-[#0E1015] shadow-sm"
                            : "bg-white text-[#0E1015] border-[#DDE2EC] hover:border-[#0E1015]"
                        }`}
                      >
                        {size}
                      </button>
                    );
                  })}
                </div>

                {selectedSize === "BESPOKE" && (
                  <div className="mt-3.5 p-3.5 bg-white border border-[#DDE2EC] rounded-lg space-y-2">
                    <label className="block text-[11px] font-semibold text-[#0E1015] uppercase tracking-wider">
                      Custom Sizing Notes (Optional)
                    </label>
                    <input
                      type="text"
                      value={bespokeNotes}
                      onChange={(e) => setBespokeNotes(e.target.value)}
                      placeholder="e.g. Height 168cm, Abaya Length 58 in, Bust 36 in"
                      className="w-full border border-[#DDE2EC] px-3.5 py-2 text-xs text-[#0E1015] bg-[#FAFAFC] rounded focus:outline-none focus:border-[#0E1015]"
                    />
                    <p className="text-[10px] text-[#6E7687]">
                      Our master fitter in Dubai will also follow up on WhatsApp to verify measurements.
                    </p>
                  </div>
                )}
              </div>

              {/* Action Buttons */}
              <div className="space-y-3 pt-2">
                <button
                  type="button"
                  onClick={handleAddToCart}
                  className="w-full py-4 bg-[#0E1015] text-white text-xs uppercase tracking-[0.2em] font-medium hover:bg-[#C5A059] transition-all duration-200 rounded flex items-center justify-center gap-2.5 shadow-sm cursor-pointer"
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
                  className="w-full py-3.5 bg-white text-[#0E1015] border border-[#0E1015] text-xs uppercase tracking-[0.18em] font-medium hover:bg-[#0E1015] hover:text-white transition-all duration-200 rounded flex items-center justify-center gap-2"
                >
                  <MessageCircle className="w-4 h-4 text-[#25D366]" />
                  <span>WhatsApp Concierge Order</span>
                </a>
              </div>

              {/* Information Accordion Tabs */}
              <div className="pt-4 border-t border-[#DDE2EC] space-y-2">
                
                {/* Tab 1: Details */}
                <div className="bg-white border border-[#DDE2EC] rounded-lg overflow-hidden">
                  <button
                    type="button"
                    onClick={() => setOpenTab(openTab === "details" ? "details" : "details")}
                    className="w-full px-4 py-3 flex items-center justify-between text-left text-xs font-semibold uppercase tracking-wider text-[#0E1015]"
                  >
                    <span>Description &amp; Silhouette</span>
                    <span className="text-[#6E7687]">▾</span>
                  </button>
                  <div className="px-4 pb-4 pt-1 text-xs text-[#6E7687] leading-relaxed border-t border-[#F0F2F5] space-y-2">
                    <p className="font-medium text-[#0E1015]">{product.subtitle}</p>
                    <p>{product.description}</p>
                  </div>
                </div>

                {/* Tab 2: Craftsmanship */}
                <div className="bg-white border border-[#DDE2EC] rounded-lg overflow-hidden">
                  <button
                    type="button"
                    onClick={() => setOpenTab(openTab === "craft" ? "details" : "craft")}
                    className="w-full px-4 py-3 flex items-center justify-between text-left text-xs font-semibold uppercase tracking-wider text-[#0E1015]"
                  >
                    <span>Fabric &amp; Craftsmanship</span>
                    <span className="text-[#6E7687]">{openTab === "craft" ? "▴" : "▾"}</span>
                  </button>
                  {openTab === "craft" && (
                    <div className="px-4 pb-4 pt-2 text-xs text-[#6E7687] border-t border-[#F0F2F5]">
                      <table className="w-full text-left space-y-2">
                        <tbody>
                          <tr className="border-b border-[#F0F2F5]">
                            <td className="py-1.5 font-medium text-[#0E1015] w-1/3">Fabric</td>
                            <td className="py-1.5">{product.fabric}</td>
                          </tr>
                          <tr className="border-b border-[#F0F2F5]">
                            <td className="py-1.5 font-medium text-[#0E1015]">Color</td>
                            <td className="py-1.5">{product.color}</td>
                          </tr>
                          <tr className="border-b border-[#F0F2F5]">
                            <td className="py-1.5 font-medium text-[#0E1015]">Embroidery</td>
                            <td className="py-1.5">{product.embroidery}</td>
                          </tr>
                          <tr className="border-b border-[#F0F2F5]">
                            <td className="py-1.5 font-medium text-[#0E1015]">Silhouette</td>
                            <td className="py-1.5">{product.silhouette}</td>
                          </tr>
                          <tr>
                            <td className="py-1.5 font-medium text-[#0E1015]">Care</td>
                            <td className="py-1.5">Specialist Dry Clean Only</td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  )}
                </div>

                {/* Tab 3: Delivery */}
                <div className="bg-white border border-[#DDE2EC] rounded-lg overflow-hidden">
                  <button
                    type="button"
                    onClick={() => setOpenTab(openTab === "delivery" ? "details" : "delivery")}
                    className="w-full px-4 py-3 flex items-center justify-between text-left text-xs font-semibold uppercase tracking-wider text-[#0E1015]"
                  >
                    <span>Delivery &amp; Atelier Fittings</span>
                    <span className="text-[#6E7687]">{openTab === "delivery" ? "▴" : "▾"}</span>
                  </button>
                  {openTab === "delivery" && (
                    <div className="px-4 pb-4 pt-2 text-xs text-[#6E7687] leading-relaxed border-t border-[#F0F2F5] space-y-2">
                      <p>• Complimentary UAE delivery on all orders over AED 250.</p>
                      <p>• Doorstep alterations &amp; fitting available across Dubai, Abu Dhabi, and Sharjah.</p>
                      <p>• Private salon visits at Dubai Design District (d3), Building 7.</p>
                    </div>
                  )}
                </div>

              </div>

            </div>
          </div>

          {/* Related Products: You May Also Like */}
          <section className="mt-28 pt-16 border-t border-[#DDE2EC]">
            <div className="text-center mb-10">
              <span className="text-[11px] uppercase tracking-[0.2em] font-semibold text-[#C5A059] block mb-1">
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
                    <span className={`product-badge ${p.edit === "Couture" ? "bespoke" : "rtw"}`}>
                      {p.edit === "Couture" ? "Bespoke" : "Ready to Wear"}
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
