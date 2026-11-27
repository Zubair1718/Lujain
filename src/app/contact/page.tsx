"use client";

import { useState } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { useStore } from "@/components/StoreContext";

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const { lang } = useStore();

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    inquiryType: "Bespoke Made-to-Measure Jalabiya",
    message: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrorMessage("");

    try {
      const response = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || "Failed to submit inquiry");
      }

      setSubmitted(true);
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : "Something went wrong. Please try again.";
      setErrorMessage(msg);
    } finally {
      setIsSubmitting(false);
    }
  };

  const isAr = lang === "ar";

  return (
    <>
      <Header />
      <main style={{ minHeight: "80vh", backgroundColor: "#FAFAFC", padding: "36px 20px 80px" }}>
        <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: "28px" }}>
            <span className="section-subtitle">
              {isAr ? "حي دبي للتصميم (d3)" : "Dubai Design District (d3)"}
            </span>
            <h1 className="section-title" style={{ fontSize: "38px", marginTop: "8px" }}>
              {isAr ? "التواصل والصالون الخاص" : "Contact & Private Salon"}
            </h1>
            <p style={{ maxWidth: "500px", margin: "12px auto 0", color: "#6E7687", fontSize: "14px" }}>
              {isAr
                ? "احجزي موعداً للقياس الخاص، اطلبي استشارة للأقمشة الحصرية، أو تواصلي مع كونسيرج الدار."
                : "Schedule a bespoke fitting, request custom fabric consultations, or speak with our atelier concierge."}
            </p>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: "32px", alignItems: "start" }}>
            {/* Contact Form */}
            <div style={{ backgroundColor: "#ffffff", border: "1px solid #DDE2EC", borderRadius: "12px", padding: "32px" }}>
              <h2 style={{ fontSize: "20px", fontFamily: "'Cormorant Garamond', Georgia, serif", color: "#0E1015", margin: "0 0 4px" }}>
                {isAr ? "إرسال استفسار أو حجز موعد" : "Send an Inquiry or Book Appointment"}
              </h2>
              <p style={{ fontSize: "12px", color: "#6E7687", margin: "0 0 24px" }}>
                {isAr ? "سيتواصل معكِ مسؤول خدمة العملاء خلال 4 ساعات عمل." : "Our client director will respond within 4 business hours."}
              </p>

              {submitted ? (
                <div style={{ padding: "48px 16px", textAlign: "center" }}>
                  <div style={{ width: "50px", height: "50px", borderRadius: "50%", backgroundColor: "rgba(197, 160, 89, 0.15)", color: "#C5A059", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 16px", fontSize: "24px" }}>
                    ✓
                  </div>
                  <h3 style={{ fontSize: "18px", color: "#0E1015", margin: "0 0 8px" }}>
                    {isAr ? "تم استلام رسالتكِ بكل تقدير" : "Message Received with Thanks"}
                  </h3>
                  <p style={{ fontSize: "13px", color: "#6E7687", maxWidth: "340px", margin: "0 auto" }}>
                    {isAr ? "سيتواصل معكِ أحد اختصاصيي الكوتور قريباً عبر واتساب أو الهاتف." : "A couture specialist will be in touch shortly via WhatsApp or phone."}
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
                  {errorMessage && (
                    <div style={{ padding: "12px 14px", backgroundColor: "#FEE2E2", border: "1px solid #FCA5A5", borderRadius: "6px", color: "#B91C1C", fontSize: "13px" }}>
                      {errorMessage}
                    </div>
                  )}

                  <div>
                    <label style={{ display: "block", fontSize: "11px", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.08em", color: "#0E1015", marginBottom: "6px" }}>
                      {isAr ? "الاسم الكامل *" : "Full Name *"}
                    </label>
                    <input
                      required
                      name="fullName"
                      value={formData.fullName}
                      onChange={handleChange}
                      type="text"
                      placeholder={isAr ? "الشيخة النهيان" : "Sheikha Al Nahyan"}
                      style={{ width: "100%", padding: "10px 12px", fontSize: "14px", border: "1px solid #DDE2EC", borderRadius: "4px", backgroundColor: "#FAFAFC", boxSizing: "border-box" }}
                    />
                  </div>

                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
                    <div>
                      <label style={{ display: "block", fontSize: "11px", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.08em", color: "#0E1015", marginBottom: "6px" }}>
                        {isAr ? "البريد الإلكتروني *" : "Email *"}
                      </label>
                      <input
                        required
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        type="email"
                        placeholder="client@luxury.ae"
                        style={{ width: "100%", padding: "10px 12px", fontSize: "14px", border: "1px solid #DDE2EC", borderRadius: "4px", backgroundColor: "#FAFAFC", boxSizing: "border-box" }}
                      />
                    </div>
                    <div>
                      <label style={{ display: "block", fontSize: "11px", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.08em", color: "#0E1015", marginBottom: "6px" }}>
                        {isAr ? "رقم الهاتف / واتساب *" : "WhatsApp / Mobile *"}
                      </label>
                      <input
                        required
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        type="tel"
                        placeholder="+971 50 123 4567"
                        style={{ width: "100%", padding: "10px 12px", fontSize: "14px", border: "1px solid #DDE2EC", borderRadius: "4px", backgroundColor: "#FAFAFC", boxSizing: "border-box" }}
                      />
                    </div>
                  </div>

                  <div>
                    <label style={{ display: "block", fontSize: "11px", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.08em", color: "#0E1015", marginBottom: "6px" }}>
                      {isAr ? "نوع الخدمة المطلوبة" : "Service of Interest"}
                    </label>
                    <select
                      name="inquiryType"
                      value={formData.inquiryType}
                      onChange={handleChange}
                      style={{ width: "100%", padding: "10px 12px", fontSize: "14px", border: "1px solid #DDE2EC", borderRadius: "4px", backgroundColor: "#FAFAFC", boxSizing: "border-box" }}
                    >
                      <option value="Bespoke Made-to-Measure Jalabiya">{isAr ? "طلب تفصيل جلابية حسب المقاس" : "Bespoke Made-to-Measure Jalabiya"}</option>
                      <option value="Moroccan Kaftan Bridal Consultation">{isAr ? "استشارة قفطان مغربي للعرائس" : "Moroccan Kaftan Bridal Consultation"}</option>
                      <option value="Private d3 Salon Appointment">{isAr ? "حجز موعد خاص بصالون d3" : "Private d3 Salon Appointment"}</option>
                      <option value="Doorstep UAE Fitting & Alterations">{isAr ? "خدمة القياس والتعديل المنزلي بالإمارات" : "Doorstep UAE Fitting & Alterations"}</option>
                      <option value="Corporate & VIP Gifting">{isAr ? "هدايا كبار الشخصيات والشركات" : "Corporate & VIP Gifting"}</option>
                    </select>
                  </div>

                  <div>
                    <label style={{ display: "block", fontSize: "11px", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.08em", color: "#0E1015", marginBottom: "6px" }}>
                      {isAr ? "تفاصيل طلبكِ / الموعد المفضل" : "Your Notes / Preferred Date"}
                    </label>
                    <textarea
                      required
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      maxLength={1000}
                      rows={4}
                      placeholder={isAr ? "يرجى ذكر التواريخ المفضلة، المناسبة، أو تفضيلات الأقمشة والقصات..." : "Please let us know your preferred dates, occasion, or any specific silhouettes..."}
                      style={{ width: "100%", padding: "10px 12px", fontSize: "14px", border: "1px solid #DDE2EC", borderRadius: "4px", backgroundColor: "#FAFAFC", boxSizing: "border-box" }}
                    ></textarea>
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="btn-solid-dark"
                    style={{ width: "100%", padding: "14px", fontSize: "12px", letterSpacing: "0.15em", cursor: isSubmitting ? "not-allowed" : "pointer", marginTop: "8px", opacity: isSubmitting ? 0.7 : 1 }}
                  >
                    {isSubmitting
                      ? (isAr ? "جاري الإرسال للدار..." : "Submitting to Atelier...")
                      : (isAr ? "إرسال الاستفسار للدار ←" : "Send Atelier Inquiry")}
                  </button>
                </form>
              )}
            </div>

            {/* Atelier Info & Direct Contact */}
            <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
              <div style={{ backgroundColor: "#ffffff", border: "1px solid #DDE2EC", borderRadius: "12px", padding: "28px" }}>
                <h3 style={{ fontSize: "18px", fontFamily: "'Cormorant Garamond', Georgia, serif", color: "#0E1015", margin: "0 0 16px", paddingBottom: "12px", borderBottom: "1px solid #DDE2EC" }}>
                  {isAr ? "الصالون الرئيسي ودار الأزياء" : "Flagship Atelier & Salon"}
                </h3>

                <div style={{ display: "flex", flexDirection: "column", gap: "16px", fontSize: "13px", color: "#6E7687" }}>
                  <div>
                    <p style={{ margin: "0 0 2px", fontWeight: 600, color: "#0E1015" }}>{isAr ? "الموقع" : "Location"}</p>
                    <p style={{ margin: 0 }}>
                      {isAr ? "حي دبي للتصميم (d3)، المبنى 7، صالون الطابق الأرضي، دبي، الإمارات" : "Dubai Design District (d3), Building 7, Ground Floor Salon, Dubai, UAE"}
                    </p>
                  </div>

                  <div>
                    <p style={{ margin: "0 0 2px", fontWeight: 600, color: "#0E1015" }}>{isAr ? "أوقات الصالون" : "Salon Hours"}</p>
                    <p style={{ margin: "0 0 2px" }}>{isAr ? "السبت – الخميس: 10:00 ص – 9:00 م" : "Saturday – Thursday: 10:00 AM – 9:00 PM"}</p>
                    <p style={{ margin: 0 }}>{isAr ? "الجمعة: 2:00 م – 9:00 م (بموعد خاص مسبق)" : "Friday: 2:00 PM – 9:00 PM (By Private Appointment)"}</p>
                  </div>

                  <div>
                    <p style={{ margin: "0 0 2px", fontWeight: 600, color: "#0E1015" }}>{isAr ? "الكونسيرج المباشر" : "Direct Concierge"}</p>
                    <p style={{ margin: "0 0 2px" }}>{isAr ? "الهاتف: 0000 290 4 971+" : "Phone: +971 4 290 0000"}</p>
                    <a
                      href="https://wa.me/971501234567"
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{ color: "#C5A059", textDecoration: "none", fontWeight: 500 }}
                    >
                      {isAr ? "واتساب: 4567 123 50 971+ (محادثة فورية) ←" : "WhatsApp: +971 50 123 4567 (Instant Chat) →"}
                    </a>
                  </div>
                </div>
              </div>

              {/* VIP Visit card */}
              <div style={{ backgroundColor: "#0E1015", color: "#ffffff", borderRadius: "12px", padding: "28px" }}>
                <span style={{ fontSize: "11px", textTransform: "uppercase", letterSpacing: "0.15em", color: "#C5A059", fontWeight: 600, display: "block", marginBottom: "6px" }}>
                  {isAr ? "خدمات كبار الشخصيات" : "VIP Services"}
                </span>
                <h4 style={{ fontSize: "18px", fontFamily: "'Cormorant Garamond', Georgia, serif", margin: "0 0 10px" }}>
                  {isAr ? "زيارات خاصة للمنازل والفنادق" : "Private Home & Hotel Visits"}
                </h4>
                <p style={{ fontSize: "12px", color: "#a0a5b2", lineHeight: 1.6, margin: "0 0 16px" }}>
                  {isAr
                    ? "للعميلات الباحثات عن الخصوصية التامة، يمكن لخبير القياس والمصمم لدينا إحضار عينات الأقمشة وتصاميم القطع مباشرة إلى مقر إقامتكِ في دبي وأبوظبي والشارقة."
                    : "For clientele seeking utmost privacy, our master fitter and stylist can bring custom fabric selections and silhouette samples directly to your residence across Dubai, Abu Dhabi, and Sharjah."}
                </p>
                <a
                  href="https://wa.me/971501234567"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-solid-light"
                  style={{ display: "inline-block", textDecoration: "none", fontSize: "11px", padding: "10px 18px" }}
                >
                  {isAr ? "طلب زيارة خاصة لمنزلكِ ←" : "Inquire for Doorstep Visit →"}
                </a>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
