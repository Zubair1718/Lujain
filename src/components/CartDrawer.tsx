"use client";

import Image from "next/image";
import Link from "next/link";
import { X, Plus, Minus, Trash2 } from "lucide-react";
import { formatPrice } from "@/data/catalog";
import { useStore } from "./StoreContext";

export default function CartDrawer() {
  const {
    currency,
    cartItems,
    isCartOpen,
    setIsCartOpen,
    updateQuantity,
    removeFromCart,
    lang,
  } = useStore();

  const isAr = lang === "ar";

  if (!isCartOpen) return null;

  const subtotalAed = cartItems.reduce(
    (sum, item) => sum + item.priceAed * item.quantity,
    0
  );

  const totalCount = cartItems.reduce((acc, i) => acc + i.quantity, 0);

  return (
    <aside
      role="dialog"
      aria-label={isAr ? "حقيبة التسوق" : "Shopping Bag"}
      dir={isAr ? "rtl" : "ltr"}
      style={{
        position: "fixed",
        top: 0,
        right: isAr ? "auto" : 0,
        left: isAr ? 0 : "auto",
        bottom: 0,
        width: "100%",
        maxWidth: "440px",
        backgroundColor: "#FFFFFF",
        zIndex: 99999,
        boxShadow: isAr ? "12px 0 40px rgba(0, 0, 0, 0.16)" : "-12px 0 40px rgba(0, 0, 0, 0.16)",
        borderLeft: isAr ? "none" : "1px solid #DDE2EC",
        borderRight: isAr ? "1px solid #DDE2EC" : "none",
        display: "flex",
        flexDirection: "column",
        fontFamily: "var(--font-ui, 'Plus Jakarta Sans', sans-serif)",
      }}
    >
      {/* Header */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "22px 24px",
          borderBottom: "1px solid #DDE2EC",
          backgroundColor: "#FFFFFF",
        }}
      >
        <div style={{ display: "flex", alignItems: "baseline", gap: "10px" }}>
          <h2
            style={{
              fontFamily: "var(--font-display, 'Italiana', serif)",
              fontSize: "22px",
              fontWeight: 400,
              letterSpacing: "0.08em",
              color: "#0E1015",
              margin: 0,
              textTransform: "uppercase",
            }}
          >
            {isAr ? "حقيبة التسوق" : "Shopping Bag"}
          </h2>
          <span style={{ fontSize: "13px", color: "#6E7687", fontWeight: 500 }}>
            ({totalCount})
          </span>
        </div>
        <button
          type="button"
          onClick={() => setIsCartOpen(false)}
          aria-label={isAr ? "إغلاق الحقيبة" : "Close cart drawer"}
          style={{
            width: "36px",
            height: "36px",
            borderRadius: "50%",
            border: "1px solid #DDE2EC",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: "#0E1015",
            backgroundColor: "#FAFAFC",
            cursor: "pointer",
            transition: "all 0.2s ease",
          }}
        >
          <X style={{ width: "16px", height: "16px" }} />
        </button>
      </div>

      {/* Complimentary Delivery Notice */}
      <div
        style={{
          backgroundColor: "#F5F6F9",
          padding: "10px 24px",
          fontSize: "12px",
          color: "#2C303B",
          borderBottom: "1px solid #E8ECF2",
          letterSpacing: "0.2px",
        }}
      >
        {isAr ? "✧ توصيل مجاني داخل الإمارات للطلبات أكثر من 250 درهم" : (
          <>✧ Complimentary UAE Delivery over <strong>AED 250</strong></>
        )}
      </div>

      {/* Items List */}
      <div
        style={{
          flex: 1,
          overflowY: "auto",
          padding: "24px",
          display: "flex",
          flexDirection: "column",
          gap: "18px",
        }}
      >
        {cartItems.length === 0 ? (
          <div
            style={{
              height: "100%",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              textAlign: "center",
              padding: "40px 20px",
            }}
          >
            <p style={{ fontSize: "15px", color: "#6E7687", marginBottom: "20px" }}>
              {isAr ? "حقيبة التسوق فارغة حالياً." : "Your shopping bag is currently empty."}
            </p>
            <button
              type="button"
              onClick={() => setIsCartOpen(false)}
              style={{
                padding: "12px 24px",
                backgroundColor: "#0E1015",
                color: "#FFFFFF",
                fontSize: "12px",
                fontWeight: 600,
                letterSpacing: "0.15em",
                textTransform: "uppercase",
                border: "none",
                borderRadius: "4px",
                cursor: "pointer",
              }}
            >
              {isAr ? "متابعة التسوق" : "Continue Shopping"}
            </button>
          </div>
        ) : (
          cartItems.map((item) => (
            <div
              key={item.id}
              style={{
                display: "flex",
                gap: "16px",
                paddingBottom: "18px",
                borderBottom: "1px solid #ECEEF3",
              }}
            >
              <Link
                href={`/products/${item.slug}`}
                onClick={() => setIsCartOpen(false)}
                style={{
                  position: "relative",
                  width: "78px",
                  height: "102px",
                  backgroundColor: "#F4F4F0",
                  flexShrink: 0,
                  borderRadius: "6px",
                  overflow: "hidden",
                  display: "block",
                }}
              >
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  sizes="80px"
                  style={{ objectFit: "cover", objectPosition: "top" }}
                />
              </Link>

              <div
                style={{
                  flex: 1,
                  minWidth: 0,
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                }}
              >
                <div>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "flex-start",
                      justifyContent: "space-between",
                      gap: "8px",
                    }}
                  >
                    <Link
                      href={`/products/${item.slug}`}
                      onClick={() => setIsCartOpen(false)}
                      style={{
                        fontSize: "13px",
                        fontWeight: 600,
                        color: "#0E1015",
                        lineHeight: 1.35,
                        textDecoration: "none",
                      }}
                    >
                      {item.title}
                    </Link>
                    <button
                      type="button"
                      onClick={() => removeFromCart(item.id)}
                      aria-label={isAr ? "حذف القطعة" : "Remove item"}
                      style={{
                        background: "none",
                        border: "none",
                        color: "#8C94A4",
                        cursor: "pointer",
                        padding: "2px",
                        flexShrink: 0,
                      }}
                    >
                      <Trash2 style={{ width: "15px", height: "15px" }} />
                    </button>
                  </div>
                  <p
                    style={{
                      fontSize: "12px",
                      color: "#6E7687",
                      margin: "4px 0 0",
                    }}
                  >
                    {isAr ? "المقاس: " : "Size: "}<span style={{ color: "#0E1015" }}>{item.size}</span>
                  </p>
                </div>

                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    marginTop: "12px",
                  }}
                >
                  {/* Quantity Stepper */}
                  <div
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      border: "1px solid #DDE2EC",
                      borderRadius: "4px",
                      backgroundColor: "#FAFAFC",
                    }}
                  >
                    <button
                      type="button"
                      onClick={() => updateQuantity(item.id, -1)}
                      style={{
                        width: "28px",
                        height: "28px",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        border: "none",
                        background: "none",
                        cursor: "pointer",
                        color: "#0E1015",
                      }}
                      aria-label="Decrease quantity"
                    >
                      <Minus style={{ width: "12px", height: "12px" }} />
                    </button>
                    <span
                      style={{
                        width: "30px",
                        textAlign: "center",
                        fontSize: "12px",
                        fontWeight: 600,
                        color: "#0E1015",
                      }}
                    >
                      {item.quantity}
                    </span>
                    <button
                      type="button"
                      onClick={() => updateQuantity(item.id, 1)}
                      style={{
                        width: "28px",
                        height: "28px",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        border: "none",
                        background: "none",
                        cursor: "pointer",
                        color: "#0E1015",
                      }}
                      aria-label="Increase quantity"
                    >
                      <Plus style={{ width: "12px", height: "12px" }} />
                    </button>
                  </div>

                  <span
                    style={{
                      fontSize: "14px",
                      fontWeight: 600,
                      color: "#0E1015",
                    }}
                  >
                    {formatPrice(item.priceAed * item.quantity, currency)}
                  </span>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Footer */}
      {cartItems.length > 0 && (
        <div
          style={{
            borderTop: "1px solid #DDE2EC",
            padding: "20px 24px 24px",
            backgroundColor: "#FAFAFC",
            boxShadow: "0 -4px 16px rgba(0, 0, 0, 0.03)",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              marginBottom: "6px",
            }}
          >
            <span
              style={{
                fontSize: "13px",
                textTransform: "uppercase",
                letterSpacing: "0.12em",
                color: "#6E7687",
                fontWeight: 500,
              }}
            >
              {isAr ? "المجموع الفرعي" : "Subtotal"}
            </span>
            <span
              style={{
                fontSize: "18px",
                fontWeight: 700,
                color: "#0E1015",
              }}
            >
              {formatPrice(subtotalAed, currency)}
            </span>
          </div>

          <p
            style={{
              fontSize: "12px",
              color: "#6E7687",
              margin: "0 0 16px",
              lineHeight: 1.4,
            }}
          >
            {isAr ? "شحن مجاني داخل الإمارات · قسّمها على 4 دفعات مع تابي" : "Complimentary UAE shipping · Split in 4 with Tabby"}
          </p>

          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "10px",
            }}
          >
            {/* Direct to Cart Page first as requested */}
            <Link
              href="/cart"
              onClick={() => setIsCartOpen(false)}
              style={{
                display: "block",
                textAlign: "center",
                backgroundColor: "#0E1015",
                color: "#FFFFFF",
                padding: "14px 20px",
                fontSize: "13px",
                fontWeight: 600,
                letterSpacing: "0.12em",
                textTransform: "uppercase",
                textDecoration: "none",
                borderRadius: "4px",
                transition: "background 0.2s ease",
              }}
            >
              {isAr ? "عرض السلة وإتمام الطلب ←" : "View Bag & Checkout →"}
            </Link>

            {/* Continue Shopping button - closes side cart so user can add more without interruption */}
            <button
              type="button"
              onClick={() => setIsCartOpen(false)}
              style={{
                display: "block",
                width: "100%",
                textAlign: "center",
                backgroundColor: "#FFFFFF",
                color: "#0E1015",
                border: "1px solid #DDE2EC",
                padding: "12px 20px",
                fontSize: "12px",
                fontWeight: 600,
                letterSpacing: "0.1em",
                textTransform: "uppercase",
                borderRadius: "4px",
                cursor: "pointer",
                transition: "all 0.2s ease",
              }}
            >
              {isAr ? "متابعة التسوق" : "← Continue Shopping"}
            </button>
          </div>
        </div>
      )}
    </aside>
  );
}
