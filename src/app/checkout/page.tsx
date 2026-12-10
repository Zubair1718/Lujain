"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { useStore } from "@/components/StoreContext";
import { formatPrice } from "@/data/catalog";

export default function CheckoutPage() {
  const router = useRouter();
  const { cartItems, currency, clearCart, lang } = useStore();
  const [mounted, setMounted] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [confirmedOrderNumber, setConfirmedOrderNumber] = useState("");
  const [promoInput, setPromoInput] = useState("");
  const [appliedPromo, setAppliedPromo] = useState<{ code: string; discountPercent: number } | null>(null);
  const [promoError, setPromoError] = useState("");
  const [checkingPromo, setCheckingPromo] = useState(false);
  const isAr = lang === "ar";

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (mounted && !isSubmitted && cartItems.length === 0) {
      router.replace("/collections");
    }
  }, [mounted, isSubmitted, cartItems.length, router]);

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    deliveryAddress: "",
    city: "Dubai",
    specialInstructions: "",
    paymentMethod: "card",
  });

  const subtotalAed = cartItems.reduce(
    (acc, item) => acc + item.priceAed * item.quantity,
    0
  );
  const discountAed = appliedPromo
    ? Math.round((subtotalAed * appliedPromo.discountPercent) / 100)
    : 0;
  const deliveryAed = subtotalAed >= 250 ? 0 : 35;
  const totalAed = Math.max(0, subtotalAed - discountAed + deliveryAed);

  const handleApplyPromo = async () => {
    const code = promoInput.trim();
    if (!code) return;
    setCheckingPromo(true);
    setPromoError("");
    try {
      const res = await fetch("/api/promo-codes/validate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ code }),
      });
      const json = await res.json();
      if (!res.ok || !json.valid) {
        setAppliedPromo(null);
        setPromoError(isAr ? "كود الخصم غير صالح أو منتهي." : json.error || "Invalid promo code.");
        return;
      }
      setAppliedPromo({ code: json.code, discountPercent: json.discountPercent });
      setPromoInput("");
    } catch {
      setPromoError(isAr ? "تعذر التحقق من الكود." : "Unable to verify promo code.");
    } finally {
      setCheckingPromo(false);
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (cartItems.length === 0) {
      setErrorMessage(isAr ? "حقيبة التسوق فارغة." : "Your shopping bag is empty.");
      return;
    }

    setIsSubmitting(true);
    setErrorMessage("");

    try {
      const response = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customer: formData,
          cartItems,
          currency,
          subtotalAed,
          deliveryAed,
          totalAed,
          promoCode: appliedPromo?.code || null,
        }),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || "Failed to place order.");
      }

      setConfirmedOrderNumber(result.orderNumber);
      setIsSubmitted(true);
      clearCart();
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : "Something went wrong.";
      setErrorMessage(msg);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!mounted || (!isSubmitted && cartItems.length === 0)) {
    return null;
  }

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
              {confirmedOrderNumber && (
                <div style={{ display: "inline-block", backgroundColor: "rgba(197, 160, 89, 0.12)", color: "#9E7A36", padding: "6px 16px", borderRadius: "20px", fontSize: "12px", fontWeight: 600, letterSpacing: "0.08em", marginBottom: "16px" }}>
                  {isAr ? `رقم الطلب: ${confirmedOrderNumber}` : `Order Reference: ${confirmedOrderNumber}`}
                </div>
              )}
              <h1 style={{ fontSize: "28px", fontFamily: "'Cormorant Garamond', Georgia, serif", color: "#0E1015", margin: "0 0 12px" }}>
                {isAr ? "تم استلام طلبكِ بكل سرور" : "Order Received with Pleasure"}
              </h1>
              <p style={{ fontSize: "14px", color: "#6E7687", lineHeight: 1.6, marginBottom: "24px" }}>
                {isAr
                  ? "شكراً لاختياركِ لُوجَين. سيتواصل معكِ كونسيرج الدار عبر واتساب لتأكيد تفاصيل المقاس وموعد التسليم."
                  : "Thank you for choosing LUJAIN. Our atelier concierge will contact you via WhatsApp to confirm sizing details and delivery schedule."}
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
                {errorMessage && (
                  <div style={{ padding: "12px 14px", backgroundColor: "#FEE2E2", border: "1px solid #FCA5A5", borderRadius: "6px", color: "#B91C1C", fontSize: "13px", marginBottom: "16px" }}>
                    {errorMessage}
                  </div>
                )}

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
                      name="firstName"
                      value={formData.firstName}
                      onChange={handleChange}
                      type="text"
                      placeholder={isAr ? "الاسم الأول" : "First name"}
                      style={{ width: "100%", padding: "10px 12px", fontSize: "14px", border: "1px solid #DDE2EC", borderRadius: "4px", backgroundColor: "#FAFAFC", boxSizing: "border-box" }}
                    />
                  </div>
                  <div>
                    <label style={{ display: "block", fontSize: "11px", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.08em", color: "#0E1015", marginBottom: "6px" }}>
                      {isAr ? "اسم العائلة *" : "Last Name *"}
                    </label>
                    <input
                      required
                      name="lastName"
                      value={formData.lastName}
                      onChange={handleChange}
                      type="text"
                      placeholder={isAr ? "اسم العائلة" : "Last name"}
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
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      type="email"
                      placeholder={isAr ? "البريد الإلكتروني" : "Email address"}
                      style={{ width: "100%", padding: "10px 12px", fontSize: "14px", border: "1px solid #DDE2EC", borderRadius: "4px", backgroundColor: "#FAFAFC", boxSizing: "border-box" }}
                    />
                  </div>
                  <div>
                    <label style={{ display: "block", fontSize: "11px", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.08em", color: "#0E1015", marginBottom: "6px" }}>
                      {isAr ? "الهاتف / واتساب *" : "Mobile / WhatsApp *"}
                    </label>
                    <input
                      required
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      type="tel"
                      placeholder="+971 XX XXX XXXX"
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
                    name="deliveryAddress"
                    value={formData.deliveryAddress}
                    onChange={handleChange}
                    type="text"
                    placeholder={isAr ? "اسم الشارع، رقم الفيلا أو الشقة" : "Street address, villa / apartment"}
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
                      name="city"
                      value={formData.city}
                      onChange={handleChange}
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
                      name="specialInstructions"
                      value={formData.specialInstructions}
                      onChange={handleChange}
                      type="text"
                      placeholder={isAr ? "اكتبي ملاحظات المقاس أو التفصيل هنا..." : "Enter sizing or custom fitting notes..."}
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
                      <input
                        type="radio"
                        name="paymentMethod"
                        value="card"
                        checked={formData.paymentMethod === "card"}
                        onChange={handleChange}
                      />
                      <span>{isAr ? "بطاقة ائتمان / مدى (فيزا، ماستركارد، أبل باي)" : "Credit / Debit Card (Visa, Mastercard, Apple Pay)"}</span>
                    </label>
                    <label style={{ display: "flex", alignItems: "center", gap: "10px", padding: "12px", border: "1px solid #DDE2EC", borderRadius: "6px", cursor: "pointer", fontSize: "13px" }}>
                      <input
                        type="radio"
                        name="paymentMethod"
                        value="tabby"
                        checked={formData.paymentMethod === "tabby"}
                        onChange={handleChange}
                      />
                      <span>{isAr ? "تابي (قسّمي دفعاتكِ على 4 دفعات بدون فوائد)" : "Tabby (Split in 4 Interest-Free Payments)"}</span>
                    </label>
                    <label style={{ display: "flex", alignItems: "center", gap: "10px", padding: "12px", border: "1px solid #DDE2EC", borderRadius: "6px", cursor: "pointer", fontSize: "13px" }}>
                      <input
                        type="radio"
                        name="paymentMethod"
                        value="cod"
                        checked={formData.paymentMethod === "cod"}
                        onChange={handleChange}
                      />
                      <span>{isAr ? "الدفع عند الاستلام / القياس المنزلي داخل الإمارات" : "Cash / Card upon UAE Doorstep Fitting"}</span>
                    </label>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting || cartItems.length === 0}
                  className="btn-solid-dark"
                  style={{ width: "100%", padding: "16px", fontSize: "12px", letterSpacing: "0.15em", cursor: isSubmitting ? "not-allowed" : "pointer", opacity: isSubmitting ? 0.7 : 1 }}
                >
                  {isSubmitting
                    ? (isAr ? "جاري تسجيل طلبكِ الفاخر..." : "Processing Couture Order...")
                    : (isAr ? "تأكيد الطلب الفاخر ←" : "Place Couture Order")}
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

                {/* Promo Code Box */}
                <div style={{ paddingTop: "14px", paddingBottom: "14px", borderTop: "1px solid #DDE2EC" }}>
                  <label style={{ display: "block", fontSize: "11px", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.08em", color: "#0E1015", marginBottom: "8px" }}>
                    {isAr ? "كود الخصم" : "Promo Code"}
                  </label>
                  {appliedPromo ? (
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "8px 12px", backgroundColor: "#F5F6F9", border: "1px solid #C5A059", borderRadius: "6px", fontSize: "12px" }}>
                      <span style={{ fontWeight: 600, color: "#0E1015" }}>
                        {appliedPromo.code} ({appliedPromo.discountPercent}% {isAr ? "خصم" : "OFF"})
                      </span>
                      <button
                        type="button"
                        onClick={() => setAppliedPromo(null)}
                        style={{ background: "none", border: "none", color: "#B91C1C", fontSize: "11px", cursor: "pointer", textDecoration: "underline" }}
                      >
                        {isAr ? "إزالة" : "Remove"}
                      </button>
                    </div>
                  ) : (
                    <div style={{ display: "flex", gap: "8px" }}>
                      <input
                        type="text"
                        value={promoInput}
                        onChange={(e) => setPromoInput(e.target.value.toUpperCase())}
                        placeholder={isAr ? "أدخلي كود الخصم" : "Enter promo code"}
                        style={{ flex: 1, padding: "8px 10px", fontSize: "13px", border: "1px solid #DDE2EC", borderRadius: "4px", backgroundColor: "#FAFAFC" }}
                      />
                      <button
                        type="button"
                        onClick={handleApplyPromo}
                        disabled={checkingPromo || !promoInput.trim()}
                        style={{ padding: "8px 14px", fontSize: "11px", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.08em", backgroundColor: "#0E1015", color: "#FFFFFF", border: "none", borderRadius: "4px", cursor: "pointer" }}
                      >
                        {checkingPromo ? "..." : isAr ? "تطبيق" : "Apply"}
                      </button>
                    </div>
                  )}
                  {promoError && (
                    <p style={{ margin: "6px 0 0", fontSize: "11px", color: "#B91C1C" }}>{promoError}</p>
                  )}
                </div>

                <div style={{ paddingTop: "16px", borderTop: "1px solid #DDE2EC", display: "flex", flexDirection: "column", gap: "8px", fontSize: "13px" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", color: "#6E7687" }}>
                    <span>{isAr ? "المجموع الفرعي" : "Subtotal"}</span>
                    <span style={{ color: "#0E1015", fontWeight: 500 }}>{formatPrice(subtotalAed, currency)}</span>
                  </div>
                  {discountAed > 0 && (
                    <div style={{ display: "flex", justifyContent: "space-between", color: "#B38D44", fontWeight: 600 }}>
                      <span>{isAr ? `خصم (${appliedPromo?.code})` : `Promo (${appliedPromo?.code})`}</span>
                      <span>-{formatPrice(discountAed, currency)}</span>
                    </div>
                  )}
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
