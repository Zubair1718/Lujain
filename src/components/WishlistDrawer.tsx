"use client";

import Image from "next/image";
import Link from "next/link";
import { X, Trash2 } from "lucide-react";
import { formatPrice } from "@/data/catalog";
import { useStore } from "./StoreContext";

export default function WishlistDrawer() {
  const {
    currency,
    wishlistSlugs,
    toggleWishlist,
    isWishlistOpen,
    setIsWishlistOpen,
    addToCart,
    lang,
    products,
  } = useStore();

  const isAr = lang === "ar";

  if (!isWishlistOpen) return null;

  const savedProducts = products.filter((p) => wishlistSlugs.includes(p.slug));

  return (
    <div className="fixed inset-0 flex justify-end" style={{ zIndex: 99999 }} dir={isAr ? "rtl" : "ltr"}>
      <div
        className="fixed inset-0 bg-black/45"
        onClick={() => setIsWishlistOpen(false)}
      />

      <aside
        role="dialog"
        aria-label={isAr ? "قائمة الأمنيات" : "Wishlist"}
        className={`relative z-10 w-full max-w-[400px] bg-white h-full flex flex-col shadow-2xl ${isAr ? "border-r border-[#e8e8e1]" : "border-l border-[#e8e8e1]"}`}
      >
        <div className="flex items-center justify-between px-6 py-5 border-b border-[#e8e8e1]">
          <h2 className="text-[18px] uppercase tracking-[0.14em] font-medium text-black">
            {isAr ? "قائمة الأمنيات" : "WISHLIST"} ({savedProducts.length})
          </h2>
          <button
            type="button"
            onClick={() => setIsWishlistOpen(false)}
            className="p-1 text-black hover:opacity-65 cursor-pointer"
            aria-label={isAr ? "إغلاق قائمة الأمنيات" : "Close wishlist"}
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-5">
          {savedProducts.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-16">
              <p className="text-[14px] text-[#555] mb-5">
                {isAr ? "لم تحفظي أي قطع في قائمة أمنياتكِ بعد." : "No pieces saved to your wishlist yet."}
              </p>
              <button
                type="button"
                onClick={() => setIsWishlistOpen(false)}
                className="px-7 py-3 bg-black text-white text-[11px] font-semibold uppercase tracking-[0.22em] cursor-pointer"
              >
                {isAr ? "استكشاف التشكيلة" : "EXPLORE COLLECTION"}
              </button>
            </div>
          ) : (
            <div className="divide-y divide-[#e8e8e1]">
              {savedProducts.map((item) => (
                <div key={item.slug} className="py-4 flex gap-4">
                  <Link
                    href={`/products/${item.slug}`}
                    onClick={() => setIsWishlistOpen(false)}
                    className="relative w-20 aspect-[2/3] bg-[#f7f7f7] shrink-0 overflow-hidden"
                  >
                    <Image
                      src={item.images[0]}
                      alt={item.title}
                      fill
                      sizes="80px"
                      className="object-cover object-top"
                    />
                  </Link>
                  <div className="flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <Link
                          href={`/products/${item.slug}`}
                          onClick={() => setIsWishlistOpen(false)}
                          className="text-[12px] uppercase tracking-[0.12em] text-black leading-snug hover:underline"
                        >
                          {item.title}
                        </Link>
                        <button
                          type="button"
                          onClick={() => toggleWishlist(item.slug)}
                          aria-label={isAr ? "إزالة من قائمة الأمنيات" : "Remove from wishlist"}
                          className="text-[#777] hover:text-black cursor-pointer shrink-0"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                      <p className="text-[13px] text-black mt-1">
                        {formatPrice(item.priceAed, currency)}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        addToCart(item, "M");
                        setIsWishlistOpen(false);
                      }}
                      className="mt-3 py-2 px-3 border border-black text-[10px] font-semibold uppercase tracking-[0.18em] text-black hover:bg-black hover:text-white transition-colors cursor-pointer"
                    >
                      {isAr ? "أضف إلى السلة (M)" : "ADD TO CART (M)"}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </aside>
    </div>
  );
}
