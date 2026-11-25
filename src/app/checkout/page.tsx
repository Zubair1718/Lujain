"use client";

import { useState } from "react";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { useStore } from "@/components/StoreContext";
import { formatPrice } from "@/data/catalog";

export default function CheckoutPage() {
  const { cartItems, currency, clearCart, lang } = useStore();
  const [isSubmitted, setIsSubmitted] = useState(false);
  const isAr = lang === "ar";

  const subtotalAed = cartItems.reduce(
    (acc, item) => acc + item.priceAed * item.quantity,
    0
  );
  const deliveryAed = subtotalAed >= 250 ? 0 : 35;
  const totalAed = subtotalAed + deliveryAed;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
    clearCart();
  };

  return (
    <>
      <Header />
      <main style={{ minHeight: "80vh", backgroundColor: "#FAFAFC", padding: "36px 20px 80px" }}>
        <div style={{ maxWidth: "1000px", margin: "0 auto" }}>
          <Link
            href="/cart"
            style={{ fontSize: "12px", textTransform: "uppercase", letterSpacing: "0.1em", color: "#6E7687", textDecoration: "none", display: "inline-block", marginBottom: "18px" }}
          >
            {isAr ? "العودة إلى حقيبة التسوق ←" : "← Back to shopping bag"}
          </Link>

          {isSubmitted ? (
            <div style={{ backgroundColor: "#ffffff", border: "1px solid #DDE2EC", borderRadius: "16px", padding: "48px 24px", textAlign: "center", maxWidth: "560px", margin: "0 auto" }}>
              <div style={{ width: "60px", height: "60px", borderRadius: "50%", backgroundColor: "rgba(197, 160, 89, 0.15)", color: "#C5A059", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 20px", fontSize: "28px" }}>
                ✓
              </div>
              <h1 style={{ fontSize: "28px", fontFamily: "'Cormorant Garamond', Georgia, serif", color: "#0E1015", margin: "0 0 12px" }}>
                {isAr ? "تم استلام طلبكِ بكل سرور" : "Order Received with Pleasure"}
              </h1>
              <p style={{ fontSize: "14px", color: "#6E7687", lineHeight: 1.6, marginBottom: "24px" }}>
                {isAr
                  ? "شكراً لاختياركِ لُجَيْن. سيتواصل معكِ كونسيرج الدار عبر واتساب لتأكيد تفاصيل المقاس وموعد التسليم."
                  : "Thank you for choosing LOJAIN. Our atelier concierge will contact you via WhatsApp to confirm sizing details and delivery schedule."}
              </p>
              <div style={{ padding: "16px", backgroundColor: "#FAFAFC", border: "1px solid #DDE2EC", borderRadius: "8px", fontSize: "13px", color: "#6E7687", marginBottom: "32px", textAlign: isAr ? "right" : "left" }}>
                <p style={{ margin: "0 0 6px" }}>
                  <strong style={{ color: "#0E1015" }}>{isAr ? "الخط الساخن للكونسيرج: " : "Concierge Hotline: "}</strong> +971 4 290 0000
                </p>
                <p style={{ margin: 0 }}>
                  <strong style={{ color: "#0E1015" }}>{isAr ? "مقر الدار: " : "Atelier Location: "}</strong>
                  {isAr ? "حي دبي للتصميم (d3)، المبنى 7" : "Dubai Design District (d3), Building 7"}
                </p>
              </div>
              <Link
                href="/collections"
                className="btn-solid-dark"
                style={{ display: "inline-block", textDecoration: "none" }}
              >
                {isAr ? "متابعة تصفح التشكيلات" : "Continue Browsing"}
              </Link>
            </div>
          ) : (
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: "32px", alignItems: "start" }}>
              {/* Checkout Form */}
              <form onSubmit={handleSubmit} style={{ backgroundColor: "#ffffff", border: "1px solid #DDE2EC", borderRadius: "12px", padding: "28px" }}>
                <div style={{ paddingBottom: "16px", borderBottom: "1px solid #DDE2EC", marginBottom: "20px" }}>
                  <h2 style={{ fontSize: "18px", fontWeight: 500, color: "#0E1015", margin: "0 0 4px" }}>
                    {isAr ? "بيانات الشحن والتوصيل" : "Shipping & Delivery Details"}
                  </h2>
                  <p style={{ fontSize: "12px", color: "#6E7687", margin: 0 }}>
                    {isAr ? "يرجى تزويدنا بعنوان التوصيل داخل الإمارات أو دول الخليج" : "Please provide your UAE or GCC delivery address"}
                  </p>
                </div>

                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px", marginBottom: "16px" }}>
                  <div>
                    <label style={{ display: "block", fontSize: "11px", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.08em", color: "#0E1015", marginBottom: "6px" }}>
                      {isAr ? "الاسم الأول *" : "First Name *"}
                    </label>
                    <input
                      required
                      type="text"
                      placeholder={isAr ? "الشيخة" : "Sheikha"}
                      style={{ width: "100%", padding: "10px 12px", fontSize: "14px", border: "1px solid #DDE2EC", borderRadius: "4px", backgroundColor: "#FAFAFC", boxSizing: "border-box" }}
                    />
                  </div>
                  <div>
                    <label style={{ display: "block", fontSize: "11px", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.08em", color: "#0E1015", marginBottom: "6px" }}>
                      {isAr ? "اسم العائلة *" : "Last Name *"}
                    </label>
                    <input
                      required
                      type="text"
                      placeholder={isAr ? "آل مكتوم" : "Al Maktoum"}
                      style={{ width: "100%", padding: "10px 12px", fontSize: "14px", border: "1px solid #DDE2EC", borderRadius: "4px", backgroundColor: "#FAFAFC", boxSizing: "border-box" }}
                    />
                  </div>
                </div>

                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px", marginBottom: "16px" }}>
                  <div>
                    <label style={{ display: "block", fontSize: "11px", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.08em", color: "#0E1015", marginBottom: "6px" }}>
                      {isAr ? "البريد الإلكتروني *" : "Email Address *"}
                    </label>
                    <input
                      required
                      type="email"
                      placeholder="client@example.com"
                      style={{ width: "100%", padding: "10px 12px", fontSize: "14px", border: "1px solid #DDE2EC", borderRadius: "4px", backgroundColor: "#FAFAFC", boxSizing: "border-box" }}
                    />
                  </div>
                  <div>
                    <label style={{ display: "block", fontSize: "11px", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.08em", color: "#0E1015", marginBottom: "6px" }}>
                      {isAr ? "الهاتف / واتساب *" : "Mobile / WhatsApp *"}
                    </label>
                    <input
                      required
                      type="tel"
                      placeholder="+971 50 000 0000"
                      style={{ width: "100%", padding: "10px 12px", fontSize: "14px", border: "1px solid #DDE2EC", borderRadius: "4px", backgroundColor: "#FAFAFC", boxSizing: "border-box" }}
                    />
                  </div>
                </div>

                <div style={{ marginBottom: "16px" }}>
                  <label style={{ display: "block", fontSize: "11px", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.08em", color: "#0E1015", marginBottom: "6px" }}>
                    {isAr ? "عنوان الشارع والفيلا / البناية *" : "Street Address & Villa / Apt *"}
                  </label>
                  <input
                    required
                    type="text"
                    placeholder={isAr ? "جميرا 1، فيلا 42" : "Jumeirah 1, Villa 42"}
                    style={{ width: "100%", padding: "10px 12px", fontSize: "14px", border: "1px solid #DDE2EC", borderRadius: "4px", backgroundColor: "#FAFAFC", boxSizing: "border-box" }}
                  />
                </div>

                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px", marginBottom: "20px" }}>
                  <div>
                    <label style={{ display: "block", fontSize: "11px", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.08em", color: "#0E1015", marginBottom: "6px" }}>
                      {isAr ? "الإمارة / المدينة *" : "Emirate / City *"}
                    </label>
                    <select
                      required
                      style={{ width: "100%", padding: "10px 12px", fontSize: "14px", border: "1px solid #DDE2EC", borderRadius: "4px", backgroundColor: "#FAFAFC", boxSizing: "border-box" }}
                    >
                      <option value="Dubai">{isAr ? "دبي" : "Dubai"}</option>
                      <option value="Abu Dhabi">{isAr ? "أبوظبي" : "Abu Dhabi"}</option>
                      <option value="Sharjah">{isAr ? "الشارقة" : "Sharjah"}</option>
                      <option value="Ajman">{isAr ? "عجمان" : "Ajman"}</option>
                      <option value="Ras Al Khaimah">{isAr ? "رأس الخيمة" : "Ras Al Khaimah"}</option>
                      <option value="Fujairah">{isAr ? "الفجيرة" : "Fujairah"}</option>
                      <option value="Umm Al Quwain">{isAr ? "أم القيوين" : "Umm Al Quwain"}</option>
                      <option value="Riyadh">{isAr ? "الرياض (السعودية)" : "Riyadh (Saudi Arabia)"}</option>
                      <option value="Doha">{isAr ? "الدوحة (قطر)" : "Doha (Qatar)"}</option>
                    </select>
                  </div>
                  <div>
                    <label style={{ display: "block", fontSize: "11px", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.08em", color: "#0E1015", marginBottom: "6px" }}>
                      {isAr ? "ملاحظات المقاس / التفصيل الخاص" : "Sizing Notes / Custom Fitting"}
                    </label>
                    <input
                      type="text"
                      placeholder={isAr ? "الطول 168 سم، طول العباية المعتاد" : "Height 168cm, standard abaya length"}
                      style={{ width: "100%", padding: "10px 12px", fontSize: "14px", border: "1px solid #DDE2EC", borderRadius: "4px", backgroundColor: "#FAFAFC", boxSizing: "border-box" }}
                    />
                  </div>
                </div>

                {/* Payment Selection */}
                <div style={{ paddingTop: "16px", borderTop: "1px solid #DDE2EC", marginBottom: "24px" }}>
                  <label style={{ display: "block", fontSize: "11px", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.08em", color: "#0E1015", marginBottom: "12px" }}>
                    {isAr ? "طريقة الدفع المفضلة" : "Payment Preference"}
                  </label>
                  <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                    <label style={{ display: "flex", alignItems: "center", gap: "10px", padding: "12px", border: "1px solid #DDE2EC", borderRadius: "6px", cursor: "pointer", fontSize: "13px" }}>
                      <input type="radio" name="payment" defaultChecked />
                      <span>{isAr ? "بطاقة ائتمان / مدى (فيزا، ماستركارد، أبل باي)" : "Credit / Debit Card (Visa, Mastercard, Apple Pay)"}</span>
                    </label>
                    <label style={{ display: "flex", alignItems: "center", gap: "10px", padding: "12px", border: "1px solid #DDE2EC", borderRadius: "6px", cursor: "pointer", fontSize: "13px" }}>
                      <input type="radio" name="payment" />
                      <span>{isAr ? "تابي (قسّمي دفعاتكِ على 4 دفعات بدون فوائد)" : "Tabby (Split in 4 Interest-Free Payments)"}</span>
                    </label>
                    <label style={{ display: "flex", alignItems: "center", gap: "10px", padding: "12px", border: "1px solid #DDE2EC", borderRadius: "6px", cursor: "pointer", fontSize: "13px" }}>
                      <input type="radio" name="payment" />
                      <span>{isAr ? "الدفع عند الاستلام / القياس المنزلي داخل الإمارات" : "Cash / Card upon UAE Doorstep Fitting"}</span>
                    </label>
                  </div>
                </div>

                <button
                  type="submit"
                  className="btn-solid-dark"
                  style={{ width: "100%", padding: "16px", fontSize: "12px", letterSpacing: "0.15em", cursor: "pointer" }}
                >
                  {isAr ? "تأكيد الطلب الفاخر ←" : "Place Couture Order"}
                </button>
              </form>

              {/* Order Summary Sidebar */}
              <div style={{ backgroundColor: "#ffffff", border: "1px solid #DDE2EC", borderRadius: "12px", padding: "24px" }}>
                <h3 style={{ fontSize: "14px", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.1em", color: "#0E1015", margin: "0 0 16px", paddingBottom: "12px", borderBottom: "1px solid #DDE2EC" }}>
                  {isAr ? `ملخص الطلب (${cartItems.length})` : `Summary (${cartItems.length})`}
                </h3>

                <div style={{ display: "flex", flexDirection: "column", gap: "12px", maxHeight: "280px", overflowY: "auto", marginBottom: "16px" }}>
                  {cartItems.map((item) => (
                    <div key={item.id} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: "13px" }}>
                      <div>
                        <p style={{ margin: "0 0 2px", fontWeight: 500, color: "#0E1015" }}>{item.title}</p>
                        <p style={{ margin: 0, fontSize: "11px", color: "#6E7687" }}>
                          {isAr ? "الكمية: " : "Qty: "}{item.quantity} · {isAr ? "المقاس: " : "Size: "}{item.size}
                        </p>
                      </div>
                      <span style={{ fontWeight: 600, color: "#0E1015" }}>
                        {formatPrice(item.priceAed * item.quantity, currency)}
                      </span>
                    </div>
                  ))}
                </div>

                <div style={{ paddingTop: "16px", borderTop: "1px solid #DDE2EC", display: "flex", flexDirection: "column", gap: "8px", fontSize: "13px" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", color: "#6E7687" }}>
                    <span>{isAr ? "المجموع الفرعي" : "Subtotal"}</span>
                    <span style={{ color: "#0E1015", fontWeight: 500 }}>{formatPrice(subtotalAed, currency)}</span>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between", color: "#6E7687" }}>
                    <span>{isAr ? "التوصيل" : "Delivery"}</span>
                    <span style={{ color: "#0E1015", fontWeight: 500 }}>
                      {deliveryAed === 0 ? (isAr ? "مجاني" : "Complimentary") : formatPrice(deliveryAed, currency)}
                    </span>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between", fontSize: "15px", fontWeight: 600, color: "#0E1015", paddingTop: "8px", borderTop: "1px solid #DDE2EC" }}>
                    <span>{isAr ? "المجموع الكلي" : "Total"}</span>
                    <span>{formatPrice(totalAed, currency)}</span>
                  </div>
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
