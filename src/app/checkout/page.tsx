"use client";

import { useState } from "react";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { useStore } from "@/components/StoreContext";
import { formatPrice } from "@/data/catalog";

export default function CheckoutPage() {
  const { cartItems, currency, clearCart } = useStore();
  const [isSubmitted, setIsSubmitted] = useState(false);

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
      <main style={{ minHeight: "80vh", backgroundColor: "#FAFAFC", padding: "120px 20px 80px" }}>
        <div style={{ maxWidth: "1000px", margin: "0 auto" }}>
          <Link
            href="/cart"
            style={{ fontSize: "12px", textTransform: "uppercase", letterSpacing: "0.1em", color: "#6E7687", textDecoration: "none", display: "inline-block", marginBottom: "24px" }}
          >
            ← Back to shopping bag
          </Link>

          {isSubmitted ? (
            <div style={{ backgroundColor: "#ffffff", border: "1px solid #DDE2EC", borderRadius: "16px", padding: "48px 24px", textAlign: "center", maxWidth: "560px", margin: "0 auto" }}>
              <div style={{ width: "60px", height: "60px", borderRadius: "50%", backgroundColor: "rgba(197, 160, 89, 0.15)", color: "#C5A059", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 20px", fontSize: "28px" }}>
                ✓
              </div>
              <h1 style={{ fontSize: "28px", fontFamily: "'Cormorant Garamond', Georgia, serif", color: "#0E1015", margin: "0 0 12px" }}>
                Order Received with Pleasure
              </h1>
              <p style={{ fontSize: "14px", color: "#6E7687", lineHeight: 1.6, marginBottom: "24px" }}>
                Thank you for choosing LOJAIN. Our atelier concierge will contact you via WhatsApp to confirm sizing details and delivery schedule.
              </p>
              <div style={{ padding: "16px", backgroundColor: "#FAFAFC", border: "1px solid #DDE2EC", borderRadius: "8px", fontSize: "13px", color: "#6E7687", marginBottom: "32px", textAlign: "left" }}>
                <p style={{ margin: "0 0 6px" }}><strong style={{ color: "#0E1015" }}>Concierge Hotline:</strong> +971 4 290 0000</p>
                <p style={{ margin: 0 }}><strong style={{ color: "#0E1015" }}>Atelier Location:</strong> Dubai Design District (d3), Building 7</p>
              </div>
              <Link
                href="/collections"
                className="btn-solid-dark"
                style={{ display: "inline-block", textDecoration: "none" }}
              >
                Continue Browsing
              </Link>
            </div>
          ) : (
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: "32px", alignItems: "start" }}>
              {/* Checkout Form */}
              <form onSubmit={handleSubmit} style={{ backgroundColor: "#ffffff", border: "1px solid #DDE2EC", borderRadius: "12px", padding: "28px" }}>
                <div style={{ paddingBottom: "16px", borderBottom: "1px solid #DDE2EC", marginBottom: "20px" }}>
                  <h2 style={{ fontSize: "18px", fontWeight: 500, color: "#0E1015", margin: "0 0 4px" }}>Shipping &amp; Delivery Details</h2>
                  <p style={{ fontSize: "12px", color: "#6E7687", margin: 0 }}>Please provide your UAE or GCC delivery address</p>
                </div>

                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px", marginBottom: "16px" }}>
                  <div>
                    <label style={{ display: "block", fontSize: "11px", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.08em", color: "#0E1015", marginBottom: "6px" }}>
                      First Name *
                    </label>
                    <input
                      required
                      type="text"
                      placeholder="Sheikha"
                      style={{ width: "100%", padding: "10px 12px", fontSize: "14px", border: "1px solid #DDE2EC", borderRadius: "4px", backgroundColor: "#FAFAFC", boxSizing: "border-box" }}
                    />
                  </div>
                  <div>
                    <label style={{ display: "block", fontSize: "11px", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.08em", color: "#0E1015", marginBottom: "6px" }}>
                      Last Name *
                    </label>
                    <input
                      required
                      type="text"
                      placeholder="Al Maktoum"
                      style={{ width: "100%", padding: "10px 12px", fontSize: "14px", border: "1px solid #DDE2EC", borderRadius: "4px", backgroundColor: "#FAFAFC", boxSizing: "border-box" }}
                    />
                  </div>
                </div>

                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px", marginBottom: "16px" }}>
                  <div>
                    <label style={{ display: "block", fontSize: "11px", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.08em", color: "#0E1015", marginBottom: "6px" }}>
                      Email Address *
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
                      Mobile / WhatsApp *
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
                    Street Address &amp; Villa / Apt *
                  </label>
                  <input
                    required
                    type="text"
                    placeholder="Jumeirah 1, Villa 42"
                    style={{ width: "100%", padding: "10px 12px", fontSize: "14px", border: "1px solid #DDE2EC", borderRadius: "4px", backgroundColor: "#FAFAFC", boxSizing: "border-box" }}
                  />
                </div>

                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px", marginBottom: "20px" }}>
                  <div>
                    <label style={{ display: "block", fontSize: "11px", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.08em", color: "#0E1015", marginBottom: "6px" }}>
                      Emirate / City *
                    </label>
                    <select
                      required
                      style={{ width: "100%", padding: "10px 12px", fontSize: "14px", border: "1px solid #DDE2EC", borderRadius: "4px", backgroundColor: "#FAFAFC", boxSizing: "border-box" }}
                    >
                      <option value="Dubai">Dubai</option>
                      <option value="Abu Dhabi">Abu Dhabi</option>
                      <option value="Sharjah">Sharjah</option>
                      <option value="Ajman">Ajman</option>
                      <option value="Ras Al Khaimah">Ras Al Khaimah</option>
                      <option value="Fujairah">Fujairah</option>
                      <option value="Umm Al Quwain">Umm Al Quwain</option>
                      <option value="Riyadh">Riyadh (Saudi Arabia)</option>
                      <option value="Doha">Doha (Qatar)</option>
                    </select>
                  </div>
                  <div>
                    <label style={{ display: "block", fontSize: "11px", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.08em", color: "#0E1015", marginBottom: "6px" }}>
                      Sizing Notes / Custom Fitting
                    </label>
                    <input
                      type="text"
                      placeholder="Height 168cm, standard abaya length"
                      style={{ width: "100%", padding: "10px 12px", fontSize: "14px", border: "1px solid #DDE2EC", borderRadius: "4px", backgroundColor: "#FAFAFC", boxSizing: "border-box" }}
                    />
                  </div>
                </div>

                {/* Payment Selection */}
                <div style={{ paddingTop: "16px", borderTop: "1px solid #DDE2EC", marginBottom: "24px" }}>
                  <label style={{ display: "block", fontSize: "11px", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.08em", color: "#0E1015", marginBottom: "12px" }}>
                    Payment Preference
                  </label>
                  <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                    <label style={{ display: "flex", alignItems: "center", gap: "10px", padding: "12px", border: "1px solid #DDE2EC", borderRadius: "6px", cursor: "pointer", fontSize: "13px" }}>
                      <input type="radio" name="payment" defaultChecked />
                      <span>Credit / Debit Card (Visa, Mastercard, Apple Pay)</span>
                    </label>
                    <label style={{ display: "flex", alignItems: "center", gap: "10px", padding: "12px", border: "1px solid #DDE2EC", borderRadius: "6px", cursor: "pointer", fontSize: "13px" }}>
                      <input type="radio" name="payment" />
                      <span>Tabby (Split in 4 Interest-Free Payments)</span>
                    </label>
                    <label style={{ display: "flex", alignItems: "center", gap: "10px", padding: "12px", border: "1px solid #DDE2EC", borderRadius: "6px", cursor: "pointer", fontSize: "13px" }}>
                      <input type="radio" name="payment" />
                      <span>Cash / Card upon UAE Doorstep Fitting</span>
                    </label>
                  </div>
                </div>

                <button
                  type="submit"
                  className="btn-solid-dark"
                  style={{ width: "100%", padding: "16px", fontSize: "12px", letterSpacing: "0.15em", cursor: "pointer" }}
                >
                  Place Couture Order
                </button>
              </form>

              {/* Order Summary Sidebar */}
              <div style={{ backgroundColor: "#ffffff", border: "1px solid #DDE2EC", borderRadius: "12px", padding: "24px" }}>
                <h3 style={{ fontSize: "14px", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.1em", color: "#0E1015", margin: "0 0 16px", paddingBottom: "12px", borderBottom: "1px solid #DDE2EC" }}>
                  Summary ({cartItems.length})
                </h3>

                <div style={{ display: "flex", flexDirection: "column", gap: "12px", maxHeight: "280px", overflowY: "auto", marginBottom: "16px" }}>
                  {cartItems.map((item) => (
                    <div key={item.id} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: "13px" }}>
                      <div>
                        <p style={{ margin: "0 0 2px", fontWeight: 500, color: "#0E1015" }}>{item.title}</p>
                        <p style={{ margin: 0, fontSize: "11px", color: "#6E7687" }}>Qty: {item.quantity} · Size: {item.size}</p>
                      </div>
                      <span style={{ fontWeight: 600, color: "#0E1015" }}>
                        {formatPrice(item.priceAed * item.quantity, currency)}
                      </span>
                    </div>
                  ))}
                </div>

                <div style={{ paddingTop: "16px", borderTop: "1px solid #DDE2EC", display: "flex", flexDirection: "column", gap: "8px", fontSize: "13px" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", color: "#6E7687" }}>
                    <span>Subtotal</span>
                    <span style={{ color: "#0E1015", fontWeight: 500 }}>{formatPrice(subtotalAed, currency)}</span>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between", color: "#6E7687" }}>
                    <span>Delivery</span>
                    <span style={{ color: "#0E1015", fontWeight: 500 }}>
                      {deliveryAed === 0 ? "Complimentary" : formatPrice(deliveryAed, currency)}
                    </span>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between", fontSize: "15px", fontWeight: 600, color: "#0E1015", paddingTop: "8px", borderTop: "1px solid #DDE2EC" }}>
                    <span>Total</span>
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
