"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Check, MessageCircle } from "lucide-react";
import {
  Product,
  PRODUCTS,
  formatPrice,
  buildWhatsAppUrl,
} from "@/data/catalog";
import { useStore } from "@/components/StoreContext";
import SiteHeader from "@/components/SiteHeader";
import ProductCard from "@/components/ProductCard";
import Footer from "@/components/Footer";
import ArabesquePattern from "@/components/ArabesquePattern";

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

  const handleAddToCart = () => {
    const sizeLabel =
      selectedSize === "BESPOKE" && bespokeNotes.trim()
        ? `BESPOKE (${bespokeNotes.trim()})`
        : selectedSize;
    addToCart(product, sizeLabel, true);
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1800);
  };

  const buyNowUrl = buildWhatsAppUrl(
    `Hello Lujain Dubai, I would like to purchase:\n\n• ${product.title}\n• Size: ${selectedSize}${
      selectedSize === "BESPOKE" && bespokeNotes.trim()
        ? `\n• Custom Measurements / Notes: ${bespokeNotes.trim()}`
        : ""
    }\n• Price: ${formatPrice(product.priceAed, currency)}\n\nPlease share payment & delivery confirmation.`
  );

  const enquireUrl = buildWhatsAppUrl(
    `Hello Lujain Dubai, I would like to enquire about customization for:\n\n• ${product.title}\n• Preferred Size: ${selectedSize}\n\nCould you assist with bespoke sizing or embroidery options?`
  );

  const relatedProducts = PRODUCTS.filter((p) => p.slug !== product.slug).slice(
    0,
    4
  );

  return (
    <div className="min-h-screen bg-white text-black flex flex-col">
      <SiteHeader activeCollection={product.category} />

      <main className="relative flex-1 overflow-x-clip">
        <ArabesquePattern className="hidden lg:block absolute -left-28 top-10 w-[260px] h-[260px] text-black" />

        <div className="relative z-10 max-w-[1360px] mx-auto px-4 sm:px-8 lg:px-12 pt-6 pb-16">
          <nav
            aria-label="Breadcrumb"
            className="text-[12px] text-[#666] mb-6 flex flex-wrap items-center gap-1.5"
          >
            <Link href="/" className="hover:text-black">
              Home
            </Link>
            <span>/</span>
            <Link href="/" className="hover:text-black">
              Womenswear
            </Link>
            <span>/</span>
            <span className="text-black">{product.title}</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            {/* Left Gallery: Vertical Thumbnails + Main 2:3 Image */}
            <div className="lg:col-span-7 flex flex-col-reverse sm:flex-row gap-3.5">
              <div className="flex sm:flex-col gap-2.5 sm:w-[82px] shrink-0 overflow-x-auto sm:overflow-visible">
                {product.images.map((img, idx) => (
                  <button
                    key={img + idx}
                    type="button"
                    onClick={() => setActiveImageIdx(idx)}
                    className={`relative w-[68px] sm:w-full aspect-[2/3] bg-[#f7f7f7] overflow-hidden shrink-0 cursor-pointer border transition-colors ${
                      activeImageIdx === idx
                        ? "border-black"
                        : "border-transparent hover:border-[#ccc]"
                    }`}
                    aria-label={`View image ${idx + 1}`}
                  >
                    <Image
                      src={img}
                      alt={`${product.title} thumbnail ${idx + 1}`}
                      fill
                      sizes="82px"
                      className="object-cover object-top"
                    />
                  </button>
                ))}
              </div>

              <div className="relative flex-1 aspect-[2/3] bg-[#f7f7f7] overflow-hidden">
                {product.saleBadge && (
                  <span className="absolute top-0 left-0 z-10 bg-black text-white text-[11px] leading-none px-[10px] py-[8px]">
                    {product.saleBadge}
                  </span>
                )}
                <Image
                  src={product.images[activeImageIdx] ?? product.images[0]}
                  alt={product.title}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover object-top"
                />
              </div>
            </div>

            {/* Right Buy Box */}
            <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-5">
              <div>
                <h1 className="text-[20px] sm:text-[24px] uppercase tracking-[0.1em] font-medium text-black leading-snug">
                  {product.title}
                </h1>

                <div className="mt-2.5 flex items-baseline gap-3 text-[17px]">
                  {product.compareAtAed ? (
                    <>
                      <span className="line-through text-[#666]">
                        {formatPrice(product.compareAtAed, currency)}
                      </span>
                      <span className="text-[#C41E3A] font-medium">
                        {formatPrice(product.priceAed, currency)}
                      </span>
                    </>
                  ) : (
                    <span className="text-black font-normal">
                      {formatPrice(product.priceAed, currency)}
                    </span>
                  )}
                </div>

                <p className="mt-2.5 text-[13px] text-[#333] leading-relaxed">
                  Free Shipping In U.A.E | AED 150 Express Delivery For Rest of
                  The World.
                </p>
                <p className="mt-1 text-[13px] text-[#333] underline underline-offset-4">
                  Bespoke tailoring &amp; WhatsApp concierge available.
                </p>
              </div>

              <hr className="border-[#e8e8e1]" />

              <div>
                <div className="flex items-center justify-between mb-2.5">
                  <span className="text-[11px] uppercase tracking-[0.2em] text-black font-medium">
                    SIZE
                  </span>
                  <span className="text-[12px] text-[#666]">
                    {selectedSize === "BESPOKE"
                      ? "Custom Made-to-Measure"
                      : `Selected: ${selectedSize}`}
                  </span>
                </div>

                <div className="flex flex-wrap gap-2">
                  {product.sizes.map((size) => {
                    const active = selectedSize === size;
                    return (
                      <button
                        key={size}
                        type="button"
                        onClick={() => setSelectedSize(size)}
                        className={`min-w-[46px] h-[42px] px-3.5 text-[13px] uppercase tracking-[0.12em] border transition-colors cursor-pointer ${
                          active
                            ? "border-2 border-black text-black font-medium"
                            : "border-[#e8e8e1] text-[#333] hover:border-black"
                        }`}
                      >
                        {size}
                      </button>
                    );
                  })}
                </div>

                {selectedSize === "BESPOKE" && (
                  <div className="mt-3">
                    <input
                      type="text"
                      value={bespokeNotes}
                      onChange={(e) => setBespokeNotes(e.target.value)}
                      placeholder="Optional: Height / Bust / Length notes (e.g. 168cm, 58 in length)"
                      className="w-full border border-[#e8e8e1] px-3.5 py-2.5 text-[13px] text-black placeholder:text-[#888] focus:outline-none focus:border-black"
                    />
                  </div>
                )}
              </div>

              <div className="space-y-2.5 pt-1">
                <button
                  type="button"
                  onClick={handleAddToCart}
                  className="w-full py-3.5 border border-black bg-white text-black text-[12px] font-semibold uppercase tracking-[0.24em] hover:bg-black hover:text-white transition-colors flex items-center justify-center gap-2 cursor-pointer"
                >
                  {justAdded ? (
                    <>
                      <Check className="w-4 h-4" />
                      <span>ADDED TO CART</span>
                    </>
                  ) : (
                    <span>ADD TO CART</span>
                  )}
                </button>

                <a
                  href={buyNowUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3.5 bg-black text-white text-[12px] font-semibold uppercase tracking-[0.24em] hover:bg-[#222] transition-colors flex items-center justify-center"
                >
                  BUY IT NOW
                </a>

                <a
                  href={enquireUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3.5 bg-[#8F937F] text-white text-[12px] font-medium uppercase tracking-[0.2em] hover:bg-[#7d826e] transition-colors flex items-center justify-center gap-2"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>ENQUIRE FOR CUSTOMIZATION</span>
                </a>
              </div>

              <div className="pt-2 space-y-4 text-[14px] text-[#222] leading-relaxed">
                <p className="font-normal text-black">{product.subtitle}</p>
                <p className="text-[13.5px] text-[#444]">
                  {product.description}
                </p>

                <ul className="space-y-1.5 text-[13.5px] list-disc pl-5 text-[#222]">
                  <li>
                    <span className="font-semibold">Fabric :</span>{" "}
                    {product.fabric}
                  </li>
                  <li>
                    <span className="font-semibold">Color :</span>{" "}
                    {product.color}
                  </li>
                  <li>
                    <span className="font-semibold">Embroidery :</span>{" "}
                    {product.embroidery}
                  </li>
                  <li>
                    <span className="font-semibold">Silhouette :</span>{" "}
                    {product.silhouette}
                  </li>
                  <li>
                    <span className="font-semibold">Dispatch :</span>{" "}
                    {product.dispatch}
                  </li>
                  <li>
                    <span className="font-semibold">Care :</span> Specialist
                    Dry Clean Only
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <section className="mt-20 pt-12 border-t border-[#e8e8e1]">
            <h2 className="text-center text-[20px] sm:text-[24px] font-medium uppercase tracking-[0.12em] text-black mb-8">
              YOU MAY ALSO LIKE
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-x-[17px] gap-y-8">
              {relatedProducts.map((p) => (
                <ProductCard key={p.slug} product={p} />
              ))}
            </div>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
}
