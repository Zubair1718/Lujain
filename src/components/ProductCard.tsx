"use client";

import Link from "next/link";
import Image from "next/image";
import { Heart } from "lucide-react";
import { Product, formatPrice } from "@/data/catalog";
import { getLocalizedProduct } from "@/data/translations";
import { useStore } from "./StoreContext";

export default function ProductCard({ product }: { product: Product }) {
  const { currency, wishlistSlugs, toggleWishlist, lang } = useStore();
  const loc = getLocalizedProduct(product, lang);
  const isWishlisted = wishlistSlugs.includes(product.slug);
  const hoverImage = product.images[1] ?? product.images[0];

  return (
    <div className="group relative flex flex-col">
      {/* Image Container: 4:5 portrait ratio with luxury cross-fading */}
      <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#f7f7f7]">
        {/* Sale Tag Badge - Top Left */}
        {product.saleBadge && (
          <span className="absolute top-0 left-0 z-20 bg-black text-white text-[10px] sm:text-[11px] leading-none px-[9px] py-[7px] tracking-[0.04em]">
            {product.saleBadge}
          </span>
        )}

        {/* Wishlist Toggle - Top Right */}
        <button
          type="button"
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            toggleWishlist(product.slug);
          }}
          aria-label={isWishlisted ? "Remove from wishlist" : "Add to wishlist"}
          className={`absolute top-2.5 right-2.5 z-20 w-8 h-8 flex items-center justify-center bg-white/85 backdrop-blur-xs transition-opacity duration-200 cursor-pointer ${isWishlisted ? "opacity-100" : "opacity-0 group-hover:opacity-100"
            }`}
        >
          <Heart
            className={`w-4 h-4 stroke-[1.6] transition-colors ${isWishlisted ? "fill-[#C41E3A] text-[#C41E3A]" : "text-black"
              }`}
          />
        </button>

        <Link
          href={`/products/${product.slug}`}
          className="block relative w-full h-full"
        >
          {/* Primary Image */}
          <Image
            src={product.images[0]}
            alt={product.title}
            fill
            sizes="(max-width: 640px) 48vw, (max-width: 1024px) 32vw, 24vw"
            className={`object-cover object-top transition-opacity duration-500 ${hoverImage !== product.images[0]
                ? "group-hover:opacity-0"
                : "group-hover:scale-[1.03] transition-transform duration-500"
              }`}
          />

          {/* Hover Secondary Angle */}
          {hoverImage !== product.images[0] && (
            <Image
              src={hoverImage}
              alt={`${product.title} alternate view`}
              fill
              sizes="(max-width: 640px) 48vw, (max-width: 1024px) 32vw, 24vw"
              className="object-cover object-top opacity-0 group-hover:opacity-100 transition-opacity duration-500"
            />
          )}
        </Link>
      </div>

      {/* Product Meta */}
      <Link
        href={`/products/${product.slug}`}
        className="pt-3 text-center block group-hover:opacity-80 transition-opacity"
      >
        <h3 className="font-serif text-[13px] sm:text-[14px] uppercase tracking-[0.14em] text-black leading-[1.45] font-normal">
          {loc.title}
        </h3>
        <div className="mt-1.5 text-[13px] leading-snug">
          {product.compareAtAed ? (
            <>
              <span className="line-through text-black/75 mr-2">
                {formatPrice(product.compareAtAed, currency)}
              </span>
              <span className="text-[#C41E3A] font-medium">
                {formatPrice(product.priceAed, currency)}
              </span>
            </>
          ) : (
            <span className="text-black">
              {formatPrice(product.priceAed, currency)}
            </span>
          )}
        </div>
      </Link>
    </div>
  );
}
