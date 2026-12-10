"use client";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FaqSection from "@/components/FaqSection";
import Link from "next/link";
import { useStore } from "@/components/StoreContext";

export default function FaqPage() {
  const { lang } = useStore();
  const isAr = lang === "ar";

  return (
    <>
      <Header />
      <main style={{ minHeight: "80vh", backgroundColor: "#FAFAFC", padding: "36px 20px 80px" }}>
        <div style={{ maxWidth: "900px", margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: "24px" }}>
            <span className="section-subtitle">
              {isAr ? "المساعدة والاستشارات" : "Assistance & Advisory"}
            </span>
            <h1 className="section-title" style={{ fontSize: "36px", marginTop: "8px" }}>
              {isAr ? "الأسئلة الشائعة" : "Frequently Asked Questions"}
            </h1>
            <p style={{ maxWidth: "480px", margin: "12px auto 0", color: "#6E7687", fontSize: "14px" }}>
              {isAr
                ? "تفاصيل المقاسات، التفصيل الخاص، التعديلات المنزلية، والشحن لدول الخليج."
                : "Details on sizing, bespoke tailoring, doorstep alterations, and international GCC dispatch."}
            </p>
          </div>

          <div style={{ backgroundColor: "#ffffff", border: "1px solid #DDE2EC", borderRadius: "12px", padding: "32px 24px", marginBottom: "40px" }}>
            <FaqSection />
          </div>

          {/* Need More Assistance Banner */}
          <div style={{ backgroundColor: "#ffffff", border: "1px solid #DDE2EC", borderRadius: "12px", padding: "36px 24px", textAlign: "center" }}>
            <h3 style={{ fontSize: "22px", fontFamily: "'Cormorant Garamond', Georgia, serif", color: "#0E1015", margin: "0 0 8px" }}>
              {isAr ? "هل تحتاجين إلى استشارة خاصة أو تفصيل بمقاس محدد؟" : "Require Bespoke Sizing or Consultation?"}
            </h3>
            <p style={{ fontSize: "14px", color: "#6E7687", maxWidth: "460px", margin: "0 auto 24px", lineHeight: 1.6 }}>
              {isAr
                ? "مستشارو الأزياء في حي دبي للتصميم متواجدون مباشرة على واتساب لإرسال عينات الأقمشة وتنسيق المقاسات."
                : "Our couture advisors in Dubai Design District are available directly on WhatsApp for fabric swatches and measurements."}
            </p>
            <div style={{ display: "flex", justifyContent: "center", flexWrap: "wrap", gap: "16px" }}>
              <a
                href="https://wa.me/971544739261"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-solid-dark"
                style={{ textDecoration: "none" }}
              >
                {isAr ? "محادثة عبر واتساب ←" : "Message on WhatsApp →"}
              </a>
              <Link
                href="/contact"
                className="btn-outline-dark"
                style={{ textDecoration: "none" }}
              >
                {isAr ? "حجز موعد بالصالون" : "Book Atelier Salon"}
              </Link>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
