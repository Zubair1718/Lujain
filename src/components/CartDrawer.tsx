"use client";

import Image from "next/image";
import Link from "next/link";
import { X, Plus, Minus, Trash2, MessageCircle } from "lucide-react";
import { formatPrice, buildWhatsAppUrl } from "@/data/catalog";
import { useStore } from "./StoreContext";

export default function CartDrawer() {
  const {
    currency,
    cartItems,
    isCartOpen,
    setIsCartOpen,
    updateQuantity,
    removeFromCart,
    clearCart,
  } = useStore();

  if (!isCartOpen) return null;

  const subtotalAed = cartItems.reduce(
    (sum, item) => sum + item.priceAed * item.quantity,
    0
  );

  const whatsappSummary = cartItems
    .map(
      (i, idx) =>
        `${idx + 1}. ${i.title} (Size: ${i.size}) x${i.quantity} — ${formatPrice(
          i.priceAed * i.quantity,
          currency
        )}`
    )
    .join("\n");

  const checkoutUrl = buildWhatsAppUrl(
    `Hello Lujain Dubai, I would like to place my order:\n\n${whatsappSummary}\n\nSubtotal: ${formatPrice(
      subtotalAed,
      currency
    )}\n\nPlease confirm availability and delivery details.`
  );

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <div
        className="fixed inset-0 bg-black/45"
        onClick={() => setIsCartOpen(false)}
      />

      <aside
        role="dialog"
        aria-label="Shopping Bag"
        className="relative z-10 w-full max-w-[420px] bg-white h-full flex flex-col justify-between shadow-2xl border-l border-[#e8e8e1]"
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-[#e8e8e1]">
          <h2 className="text-[18px] uppercase tracking-[0.14em] font-medium text-black">
            CART
          </h2>
          <button
            type="button"
            onClick={() => setIsCartOpen(false)}
            className="p-1 text-black hover:opacity-65 cursor-pointer"
            aria-label="Close cart"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto px-6 py-5">
          {cartItems.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-16">
              <p className="text-[14px] text-[#555] mb-5">
                Your cart is currently empty.
              </p>
              <button
                type="button"
                onClick={() => setIsCartOpen(false)}
                className="px-7 py-3 bg-black text-white text-[11px] font-semibold uppercase tracking-[0.22em] cursor-pointer hover:opacity-85 transition-opacity"
              >
                CONTINUE SHOPPING
              </button>
            </div>
          ) : (
            <div className="divide-y divide-[#e8e8e1]">
              {cartItems.map((item) => (
                <div key={item.id} className="py-4 flex gap-4">
                  <Link
                    href={`/products/${item.slug}`}
                    onClick={() => setIsCartOpen(false)}
                    className="relative w-20 aspect-[2/3] bg-[#f7f7f7] shrink-0 overflow-hidden"
                  >
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      sizes="80px"
                      className="object-cover object-top"
                    />
                  </Link>

                  <div className="flex-1 min-w-0 flex flex-col justify-between">
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <Link
                          href={`/products/${item.slug}`}
                          onClick={() => setIsCartOpen(false)}
                          className="text-[12px] uppercase tracking-[0.12em] text-black leading-snug hover:underline"
                        >
                          {item.title}
                        </Link>
                        <button
                          type="button"
                          onClick={() => removeFromCart(item.id)}
                          aria-label="Remove item"
                          className="text-[#777] hover:text-black cursor-pointer shrink-0"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                      <p className="text-[12px] text-[#666] mt-1">
                        Size: <span className="text-black">{item.size}</span>
                      </p>
                    </div>

                    <div className="flex items-center justify-between mt-3">
                      <div className="inline-flex items-center border border-[#e8e8e1]">
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.id, -1)}
                          className="w-7 h-7 flex items-center justify-center text-black hover:bg-[#f2f2f2] cursor-pointer"
                          aria-label="Decrease quantity"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="w-8 text-center text-[12px] text-black">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.id, 1)}
                          className="w-7 h-7 flex items-center justify-center text-black hover:bg-[#f2f2f2] cursor-pointer"
                          aria-label="Increase quantity"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>

                      <span className="text-[13px] font-medium text-black">
                        {formatPrice(item.priceAed * item.quantity, currency)}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        {cartItems.length > 0 && (
          <div className="border-t border-[#e8e8e1] px-6 py-5 space-y-4 bg-white">
            <div className="flex items-center justify-between text-[13px] uppercase tracking-[0.16em]">
              <span className="text-black">SUBTOTAL</span>
              <span className="text-black font-semibold">
                {formatPrice(subtotalAed, currency)}
              </span>
            </div>
            <p className="text-[12px] text-[#666]">
              Complimentary UAE shipping · Orders confirmed via WhatsApp Atelier Concierge.
            </p>
            <a
              href={checkoutUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-3.5 bg-black text-white flex items-center justify-center gap-2 text-[11px] font-semibold uppercase tracking-[0.22em] hover:bg-[#1f1f1f] transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              <span>CHECK OUT VIA WHATSAPP</span>
            </a>
            <button
              type="button"
              onClick={clearCart}
              className="w-full text-center text-[11px] uppercase tracking-[0.15em] text-[#777] hover:text-black cursor-pointer"
            >
              Clear Bag
            </button>
          </div>
        )}
      </aside>
    </div>
  );
}
