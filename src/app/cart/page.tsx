"use client";

import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { useStore } from "@/components/StoreContext";
import { formatPrice } from "@/data/catalog";

export default function CartPage() {
  const { cartItems, updateQuantity, removeFromCart, currency, lang } = useStore();
  const isAr = lang === "ar";

  const subtotalAed = cartItems.reduce(
    (acc, item) => acc + item.priceAed * item.quantity,
    0
  );
  const isFreeDelivery = subtotalAed >= 250;

  return (
    <>
      <Header />
      <main style={{ minHeight: "80vh", backgroundColor: "#FAFAFC", padding: "36px 20px 80px" }}>
        <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", paddingBottom: "20px", borderBottom: "1px solid #DDE2EC", marginBottom: "24px", flexWrap: "wrap", gap: "12px" }}>
            <div>
              <h1 style={{ fontSize: "32px", fontFamily: "'Cormorant Garamond', Georgia, serif", fontWeight: 400, color: "#0E1015", margin: 0 }}>
                {isAr ? "حقيبة التسوق الخاصة بكِ" : "Your Shopping Bag"}
              </h1>
              <p style={{ fontSize: "14px", color: "#6E7687", marginTop: "4px", margin: 0 }}>
                {cartItems.length} {isAr ? "قطع مختارة" : (cartItems.length === 1 ? "piece selected" : "pieces selected")}
              </p>
            </div>
            <Link
              href="/collections"
              style={{
                color: "#0E1015",
                fontSize: "14px",
                fontWeight: 600,
                textDecoration: "underline",
                textUnderlineOffset: "4px",
                display: "inline-flex",
                alignItems: "center",
                gap: "6px"
              }}
            >
              {isAr ? "متابعة التسوق ←" : "← Continue Shopping"}
            </Link>
          </div>

          {cartItems.length === 0 ? (
            <div style={{ textAlign: "center", padding: "80px 20px", backgroundColor: "#ffffff", border: "1px solid #DDE2EC", borderRadius: "12px" }}>
              <p style={{ fontSize: "18px", color: "#0E1015", marginBottom: "8px" }}>
                {isAr ? "حقيبة التسوق فارغة حالياً." : "Your shopping bag is currently empty."}
              </p>
              <p style={{ fontSize: "14px", color: "#6E7687", maxWidth: "420px", margin: "0 auto 24px" }}>
                {isAr
                  ? "اكتشفي تصاميمنا الحصرية المحتشمة، والجلابيات المطرزة يدوياً، وبشوت المناسبات."
                  : "Discover our bespoke modest collections, handcrafted Jalabiyas, and evening bishts."}
              </p>
              <Link
                href="/collections"
                className="btn-solid-dark"
                style={{ display: "inline-block", textDecoration: "none" }}
              >
                {isAr ? "استكشاف التشكيلات ←" : "Explore Collections →"}
              </Link>
            </div>
          ) : (
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: "32px", alignItems: "start" }}>
              {/* Items List */}
              <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
                {cartItems.map((item) => (
                  <div
                    key={item.id}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      gap: "16px",
                      padding: "16px",
                      backgroundColor: "#ffffff",
                      border: "1px solid #DDE2EC",
                      borderRadius: "8px",
                      flexWrap: "wrap",
                    }}
                  >
                    <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
                      <img
                        src={item.image}
                        alt={item.title}
                        style={{ width: "70px", height: "90px", objectFit: "cover", borderRadius: "4px", backgroundColor: "#f4f4f0" }}
                      />
                      <div>
                        <h3 style={{ fontSize: "15px", fontWeight: 500, color: "#0E1015", margin: "0 0 4px" }}>{item.title}</h3>
                        <p style={{ fontSize: "12px", color: "#6E7687", margin: "0 0 6px" }}>
                          {isAr ? "المقاس: " : "Size: "} {item.size}
                        </p>
                        <p style={{ fontSize: "14px", fontWeight: 600, color: "#0E1015", margin: 0 }}>
                          {formatPrice(item.priceAed, currency)}
                        </p>
                      </div>
                    </div>

                    <div style={{ display: "flex", alignItems: "center", gap: "20px" }}>
                      {/* Quantity Controls */}
                      <div style={{ display: "flex", alignItems: "center", border: "1px solid #DDE2EC", borderRadius: "4px" }}>
                        <button
                          onClick={() => updateQuantity(item.id, -1)}
                          style={{ padding: "6px 10px", background: "none", border: "none", cursor: "pointer", fontSize: "14px" }}
                          aria-label={isAr ? "تقليل الكمية" : "Decrease quantity"}
                        >
                          -
                        </button>
                        <span style={{ padding: "0 8px", fontSize: "13px", fontWeight: 500 }}>{item.quantity}</span>
                        <button
                          onClick={() => updateQuantity(item.id, 1)}
                          style={{ padding: "6px 10px", background: "none", border: "none", cursor: "pointer", fontSize: "14px" }}
                          aria-label={isAr ? "زيادة الكمية" : "Increase quantity"}
                        >
                          +
                        </button>
                      </div>

                      {/* Remove Button */}
                      <button
                        onClick={() => removeFromCart(item.id)}
                        style={{ background: "none", border: "none", color: "#6E7687", cursor: "pointer", padding: "4px", fontSize: "16px" }}
                        aria-label={isAr ? "حذف القطعة" : "Remove item"}
                        title={isAr ? "حذف" : "Remove"}
                      >
                        ✕
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              {/* Order Summary */}
              <div style={{ backgroundColor: "#ffffff", border: "1px solid #DDE2EC", borderRadius: "12px", padding: "24px" }}>
                <h2 style={{ fontSize: "14px", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.1em", color: "#0E1015", margin: "0 0 16px", paddingBottom: "12px", borderBottom: "1px solid #DDE2EC" }}>
                  {isAr ? "ملخص الطلب" : "Order Summary"}
                </h2>

                <div style={{ display: "flex", flexDirection: "column", gap: "12px", fontSize: "14px", marginBottom: "20px" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", color: "#6E7687" }}>
                    <span>{isAr ? "المجموع الفرعي" : "Subtotal"}</span>
                    <span style={{ color: "#0E1015", fontWeight: 500 }}>{formatPrice(subtotalAed, currency)}</span>
                  </div>

                  <div style={{ display: "flex", justifyContent: "space-between", color: "#6E7687" }}>
                    <span>{isAr ? "التوصيل داخل الإمارات" : "UAE Delivery"}</span>
                    <span style={{ color: "#0E1015", fontWeight: 500 }}>
                      {isFreeDelivery ? (isAr ? "مجاني" : "Complimentary") : formatPrice(35, currency)}
                    </span>
                  </div>

                  <div style={{ display: "flex", justifyContent: "space-between", fontSize: "16px", fontWeight: 600, color: "#0E1015", paddingTop: "12px", borderTop: "1px solid #DDE2EC" }}>
                    <span>{isAr ? "المجموع الإجمالي المقدر" : "Estimated Total"}</span>
                    <span>{formatPrice(subtotalAed + (isFreeDelivery ? 0 : 35), currency)}</span>
                  </div>
                </div>

                <Link
                  href="/checkout"
                  className="btn-solid-dark"
                  style={{ display: "block", textAlign: "center", textDecoration: "none", width: "100%", boxSizing: "border-box", padding: "14px", marginBottom: "12px" }}
                >
                  {isAr ? "المتابعة لإتمام الطلب ←" : "Proceed to Checkout →"}
                </Link>

                <Link
                  href="/collections"
                  style={{
                    display: "block",
                    textAlign: "center",
                    textDecoration: "none",
                    width: "100%",
                    boxSizing: "border-box",
                    padding: "12px",
                    marginBottom: "16px",
                    border: "1px solid #0E1015",
                    borderRadius: "4px",
                    color: "#0E1015",
                    fontSize: "13px",
                    fontWeight: 600,
                    letterSpacing: "0.5px",
                    textTransform: "uppercase",
                    backgroundColor: "transparent",
                    transition: "all 0.2s ease"
                  }}
                >
                  {isAr ? "متابعة التسوق وإضافة المزيد ←" : "← Continue Shopping & Add More"}
                </Link>

                <div style={{ fontSize: "12px", color: "#6E7687", lineHeight: 1.6, paddingTop: "16px", borderTop: "1px solid #DDE2EC" }}>
                  <p style={{ margin: "0 0 6px" }}>
                    {isAr ? "✓ توصيل مجاني داخل الإمارات للطلبات أكثر من 250 درهم" : "✓ Complimentary UAE delivery over AED 250"}
                  </p>
                  <p style={{ margin: "0 0 6px" }}>
                    {isAr ? "✓ قسّمي دفعاتكِ على 4 مع تابي أو تمارا" : "✓ Split in 4 with Tabby or Tamara"}
                  </p>
                  <p style={{ margin: 0 }}>
                    {isAr ? "✓ يشمل استشارة القياس والتفصيل الخاص" : "✓ Made-to-measure consultation included"}
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}
