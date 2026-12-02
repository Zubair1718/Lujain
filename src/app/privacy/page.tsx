import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, Shield } from "lucide-react";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Privacy Policy | LUJAIN DUBAI | لُوجَين دبي",
  description:
    "Privacy Policy of Lujain Dubai regarding client measurements, order details, and personal data protection.",
};

export default function PrivacyPolicy() {
  return (
    <>
    <div className="min-h-screen bg-[#FAF8F5] text-[#1A1A1A] py-16 px-4 sm:px-6 lg:px-8 selection:bg-[#C5A059] selection:text-white">
      <div className="max-w-4xl mx-auto space-y-12">
        {/* Navigation Bar Back */}
        <div className="flex items-center justify-between pb-8 border-b border-[#E8E4DD]">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-xs font-mono tracking-widest uppercase text-[#8C6D32] hover:text-[#1A1A1A] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Return to Store</span>
          </Link>
          <div className="relative h-8 w-36">
            <Image
              src="/brand/02_Lockups_Primary/lujain-horizontal-gold.svg"
              alt="Lujain Dubai"
              fill
              className="object-contain"
            />
          </div>
        </div>

        {/* Header Title */}
        <div className="space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-white border border-[#E8E4DD] text-[10px] font-mono tracking-widest text-[#8C6D32] uppercase shadow-2xs">
            <Shield className="w-3.5 h-3.5 text-[#C5A059]" />
            <span>LEGAL & COMPLIANCE</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-serif text-[#1A1A1A]">
            Privacy Policy
          </h1>
          <p className="text-xs font-mono text-[#8C827A] uppercase tracking-wider">
            Effective Date: October 18, 2026 | Governing Law: United Arab Emirates (PDPL)
          </p>
        </div>

        {/* Policy Content */}
        <div className="space-y-10 text-sm font-light text-[#5C554E] leading-relaxed border-t border-[#E8E4DD] pt-8">
          <section className="space-y-3">
            <h2 className="text-lg font-serif text-[#1A1A1A] font-medium">
              1. Commitment to Client Confidentiality
            </h2>
            <p>
              Lujain Dubai (&ldquo;Lujain Dubai&rdquo;, &ldquo;we&rdquo;, &ldquo;us&rdquo;, or &ldquo;our&rdquo;) operates as a handcrafted Gulf ceremonial and ready wear brand based in Ajman, United Arab Emirates. We hold our clientele in the highest regard and treat all personal information, body measurements, and order records with absolute discretion and strict confidentiality.
            </p>
            <p>
              This Privacy Policy explains how we collect, store, utilize, and protect your information in accordance with UAE Federal Decree-Law No. 45 of 2021 regarding the Protection of Personal Data (PDPL).
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-serif text-[#1A1A1A] font-medium">
              2. Information We Collect
            </h2>
            <p>
              To process orders and deliver made-to-measure garments, we collect:
            </p>
            <ul className="list-disc pl-5 space-y-1.5 text-xs text-[#5C554E]">
              <li>Contact details: Name, telephone number, WhatsApp contact, delivery address, and email.</li>
              <li>Sizing data: Individual body measurements, silhouette preferences, and alteration notes.</li>
              <li>Order details: Selected garments, fabric choices, and delivery coordination notes.</li>
              <li>Transaction data: Invoices, receipt records, and payment confirmations.</li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-serif text-[#1A1A1A] font-medium">
              3. Purpose of Processing
            </h2>
            <p>
              Your personal data is collected solely for the following explicit purposes:
            </p>
            <ul className="list-disc pl-5 space-y-1.5 text-xs text-[#5C554E]">
              <li>Fulfilling orders and creating made-to-measure pieces.</li>
              <li>Arranging secure courier delivery of finished garments across the United Arab Emirates and the GCC.</li>
              <li>Providing dedicated WhatsApp and telephone customer assistance.</li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-serif text-[#1A1A1A] font-medium">
              4. Non-Disclosure & Security
            </h2>
            <p>
              We never sell, rent, monetize, or publicly disclose our client lists or order histories to third parties under any circumstances. Access to client measurements is strictly limited to tailoring staff for production purposes.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-serif text-[#1A1A1A] font-medium">
              5. Client Rights
            </h2>
            <p>
              Under UAE PDPL regulations, you retain full rights to inspect, update, or request the permanent deletion of your contact details and measurement records from our records at any time. To exercise these rights, please contact orders@lujaindubai.com.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-serif text-[#1A1A1A] font-medium">
              6. Contact Information
            </h2>
            <p>
              For legal inquiries or privacy questions regarding Lujain Dubai:
            </p>
            <div className="p-5 bg-white border border-[#E8E4DD] text-xs space-y-1 font-mono text-[#1A1A1A] shadow-2xs">
              <div>Lujain Dubai</div>
              <div>Based in Ajman, United Arab Emirates</div>
              <div>Email: orders@lujaindubai.com | WhatsApp: +971 50 123 4567</div>
            </div>
          </section>
        </div>
      </div>
    </div>
    <Footer />
    </>
  );
}
