"use client";

import { useState } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <>
      <Header />
      <main style={{ minHeight: "80vh", backgroundColor: "#FAFAFC", padding: "120px 20px 80px" }}>
        <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: "40px" }}>
            <span className="section-subtitle">Dubai Design District (d3)</span>
            <h1 className="section-title" style={{ fontSize: "38px", marginTop: "8px" }}>
              Contact &amp; Private Salon
            </h1>
            <p style={{ maxWidth: "500px", margin: "12px auto 0", color: "#6E7687", fontSize: "14px" }}>
              Schedule a bespoke fitting, request custom fabric consultations, or speak with our atelier concierge.
            </p>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: "32px", alignItems: "start" }}>
            {/* Contact Form */}
            <div style={{ backgroundColor: "#ffffff", border: "1px solid #DDE2EC", borderRadius: "12px", padding: "32px" }}>
              <h2 style={{ fontSize: "20px", fontFamily: "'Cormorant Garamond', Georgia, serif", color: "#0E1015", margin: "0 0 4px" }}>
                Send an Inquiry or Book Appointment
              </h2>
              <p style={{ fontSize: "12px", color: "#6E7687", margin: "0 0 24px" }}>
                Our client director will respond within 4 business hours.
              </p>

              {submitted ? (
                <div style={{ padding: "48px 16px", textAlign: "center" }}>
                  <div style={{ width: "50px", height: "50px", borderRadius: "50%", backgroundColor: "rgba(197, 160, 89, 0.15)", color: "#C5A059", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 16px", fontSize: "24px" }}>
                    ✓
                  </div>
                  <h3 style={{ fontSize: "18px", color: "#0E1015", margin: "0 0 8px" }}>Message Received with Thanks</h3>
                  <p style={{ fontSize: "13px", color: "#6E7687", maxWidth: "340px", margin: "0 auto" }}>
                    A couture specialist will be in touch shortly via WhatsApp or phone.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
                  <div>
                    <label style={{ display: "block", fontSize: "11px", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.08em", color: "#0E1015", marginBottom: "6px" }}>
                      Full Name *
                    </label>
                    <input
                      required
                      type="text"
                      placeholder="Sheikha Al Nahyan"
                      style={{ width: "100%", padding: "10px 12px", fontSize: "14px", border: "1px solid #DDE2EC", borderRadius: "4px", backgroundColor: "#FAFAFC", boxSizing: "border-box" }}
                    />
                  </div>

                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
                    <div>
                      <label style={{ display: "block", fontSize: "11px", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.08em", color: "#0E1015", marginBottom: "6px" }}>
                        Email *
                      </label>
                      <input
                        required
                        type="email"
                        placeholder="client@luxury.ae"
                        style={{ width: "100%", padding: "10px 12px", fontSize: "14px", border: "1px solid #DDE2EC", borderRadius: "4px", backgroundColor: "#FAFAFC", boxSizing: "border-box" }}
                      />
                    </div>
                    <div>
                      <label style={{ display: "block", fontSize: "11px", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.08em", color: "#0E1015", marginBottom: "6px" }}>
                        WhatsApp / Mobile *
                      </label>
                      <input
                        required
                        type="tel"
                        placeholder="+971 50 123 4567"
                        style={{ width: "100%", padding: "10px 12px", fontSize: "14px", border: "1px solid #DDE2EC", borderRadius: "4px", backgroundColor: "#FAFAFC", boxSizing: "border-box" }}
                      />
                    </div>
                  </div>

                  <div>
                    <label style={{ display: "block", fontSize: "11px", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.08em", color: "#0E1015", marginBottom: "6px" }}>
                      Service of Interest
                    </label>
                    <select style={{ width: "100%", padding: "10px 12px", fontSize: "14px", border: "1px solid #DDE2EC", borderRadius: "4px", backgroundColor: "#FAFAFC", boxSizing: "border-box" }}>
                      <option>Bespoke Made-to-Measure Jalabiya</option>
                      <option>Moroccan Kaftan Bridal Consultation</option>
                      <option>Private d3 Salon Appointment</option>
                      <option>Doorstep UAE Fitting &amp; Alterations</option>
                      <option>Corporate &amp; VIP Gifting</option>
                    </select>
                  </div>

                  <div>
                    <label style={{ display: "block", fontSize: "11px", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.08em", color: "#0E1015", marginBottom: "6px" }}>
                      Your Notes / Preferred Date
                    </label>
                    <textarea
                      rows={4}
                      placeholder="Please let us know your preferred dates, occasion, or any specific silhouettes..."
                      style={{ width: "100%", padding: "10px 12px", fontSize: "14px", border: "1px solid #DDE2EC", borderRadius: "4px", backgroundColor: "#FAFAFC", boxSizing: "border-box" }}
                    ></textarea>
                  </div>

                  <button
                    type="submit"
                    className="btn-solid-dark"
                    style={{ width: "100%", padding: "14px", fontSize: "12px", letterSpacing: "0.15em", cursor: "pointer", marginTop: "8px" }}
                  >
                    Send Atelier Inquiry
                  </button>
                </form>
              )}
            </div>

            {/* Atelier Info & Direct Contact */}
            <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
              <div style={{ backgroundColor: "#ffffff", border: "1px solid #DDE2EC", borderRadius: "12px", padding: "28px" }}>
                <h3 style={{ fontSize: "18px", fontFamily: "'Cormorant Garamond', Georgia, serif", color: "#0E1015", margin: "0 0 16px", paddingBottom: "12px", borderBottom: "1px solid #DDE2EC" }}>
                  Flagship Atelier &amp; Salon
                </h3>

                <div style={{ display: "flex", flexDirection: "column", gap: "16px", fontSize: "13px", color: "#6E7687" }}>
                  <div>
                    <p style={{ margin: "0 0 2px", fontWeight: 600, color: "#0E1015" }}>Location</p>
                    <p style={{ margin: 0 }}>Dubai Design District (d3), Building 7, Ground Floor Salon, Dubai, UAE</p>
                  </div>

                  <div>
                    <p style={{ margin: "0 0 2px", fontWeight: 600, color: "#0E1015" }}>Salon Hours</p>
                    <p style={{ margin: "0 0 2px" }}>Saturday – Thursday: 10:00 AM – 9:00 PM</p>
                    <p style={{ margin: 0 }}>Friday: 2:00 PM – 9:00 PM (By Private Appointment)</p>
                  </div>

                  <div>
                    <p style={{ margin: "0 0 2px", fontWeight: 600, color: "#0E1015" }}>Direct Concierge</p>
                    <p style={{ margin: "0 0 2px" }}>Phone: +971 4 290 0000</p>
                    <a
                      href="https://wa.me/971501234567"
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{ color: "#C5A059", textDecoration: "none", fontWeight: 500 }}
                    >
                      WhatsApp: +971 50 123 4567 (Instant Chat) →
                    </a>
                  </div>
                </div>
              </div>

              {/* VIP Visit card */}
              <div style={{ backgroundColor: "#0E1015", color: "#ffffff", borderRadius: "12px", padding: "28px" }}>
                <span style={{ fontSize: "11px", textTransform: "uppercase", letterSpacing: "0.15em", color: "#C5A059", fontWeight: 600, display: "block", marginBottom: "6px" }}>
                  VIP Services
                </span>
                <h4 style={{ fontSize: "18px", fontFamily: "'Cormorant Garamond', Georgia, serif", margin: "0 0 10px" }}>
                  Private Home &amp; Hotel Visits
                </h4>
                <p style={{ fontSize: "12px", color: "#a0a5b2", lineHeight: 1.6, margin: "0 0 16px" }}>
                  For clientele seeking utmost privacy, our master fitter and stylist can bring custom fabric selections and silhouette samples directly to your residence across Dubai, Abu Dhabi, and Sharjah.
                </p>
                <a
                  href="https://wa.me/971501234567"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-solid-light"
                  style={{ display: "inline-block", textDecoration: "none", fontSize: "11px", padding: "10px 18px" }}
                >
                  Inquire for Doorstep Visit →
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
