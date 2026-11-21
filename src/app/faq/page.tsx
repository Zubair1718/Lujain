"use client";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FaqSection from "@/components/FaqSection";
import Link from "next/link";

export default function FaqPage() {
  return (
    <>
      <Header />
      <main style={{ minHeight: "80vh", backgroundColor: "#FAFAFC", padding: "120px 20px 80px" }}>
        <div style={{ maxWidth: "900px", margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: "32px" }}>
            <span className="section-subtitle">Assistance &amp; Advisory</span>
            <h1 className="section-title" style={{ fontSize: "36px", marginTop: "8px" }}>
              Frequently Asked Questions
            </h1>
            <p style={{ maxWidth: "480px", margin: "12px auto 0", color: "#6E7687", fontSize: "14px" }}>
              Details on sizing, bespoke tailoring, doorstep alterations, and international GCC dispatch.
            </p>
          </div>

          <div style={{ backgroundColor: "#ffffff", border: "1px solid #DDE2EC", borderRadius: "12px", padding: "32px 24px", marginBottom: "40px" }}>
            <FaqSection />
          </div>

          {/* Need More Assistance Banner */}
          <div style={{ backgroundColor: "#ffffff", border: "1px solid #DDE2EC", borderRadius: "12px", padding: "36px 24px", textAlign: "center" }}>
            <h3 style={{ fontSize: "22px", fontFamily: "'Cormorant Garamond', Georgia, serif", color: "#0E1015", margin: "0 0 8px" }}>
              Require Bespoke Sizing or Consultation?
            </h3>
            <p style={{ fontSize: "14px", color: "#6E7687", maxWidth: "460px", margin: "0 auto 24px", lineHeight: 1.6 }}>
              Our couture advisors in Dubai Design District are available directly on WhatsApp for fabric swatches and measurements.
            </p>
            <div style={{ display: "flex", justifyContent: "center", flexWrap: "wrap", gap: "16px" }}>
              <a
                href="https://wa.me/971501234567"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-solid-dark"
                style={{ textDecoration: "none" }}
              >
                Message on WhatsApp →
              </a>
              <Link
                href="/contact"
                className="btn-outline-dark"
                style={{ textDecoration: "none" }}
              >
                Book Atelier Salon
              </Link>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
