import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, Scale } from "lucide-react";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Terms and Conditions | LUJAIN DUBAI | لُوجَين دبي",
  description:
    "Terms and Conditions governing handcrafted and bespoke garment orders, delivery, and customer service for Lujain Dubai.",
};

export default function TermsAndConditions() {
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
            <Scale className="w-3.5 h-3.5 text-[#C5A059]" />
            <span>TERMS OF ENGAGEMENT</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-serif text-[#1A1A1A]">
            Terms and Conditions
          </h1>
          <p className="text-xs font-mono text-[#8C827A] uppercase tracking-wider">
            Effective Date: October 18, 2026 | Jurisdiction: United Arab Emirates
          </p>
        </div>

        {/* Terms Content */}
        <div className="space-y-10 text-sm font-light text-[#5C554E] leading-relaxed border-t border-[#E8E4DD] pt-8">
          <section className="space-y-3">
            <h2 className="text-lg font-serif text-[#1A1A1A] font-medium">
              1. Preamble & Scope
            </h2>
            <p>
              These Terms and Conditions govern the purchase of ready-to-wear garments and custom made-to-measure pieces provided by Lujain Dubai (&ldquo;Lujain Dubai&rdquo;).
            </p>
            <p>
              By placing an order via our website, WhatsApp, or official communication channels, you agree to be bound by these Terms in their entirety.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-serif text-[#1A1A1A] font-medium">
              2. Made-to-Measure & Sizing
            </h2>
            <p>
              Garments ordered under our custom or bespoke tier are crafted specifically to the measurements provided by the client.
            </p>
            <ul className="list-disc pl-5 space-y-1.5 text-xs text-[#5C554E]">
              <li>Measurements: Clients may submit their custom measurements via WhatsApp or select standard sizing (S, M, L, XL).</li>
              <li>Approval: Sizing specifications are confirmed in writing prior to fabric cutting and stitching.</li>
              <li>Adjustments: We take pride in delivering pieces that fit comfortably and will work with you on reasonable adjustments.</li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-serif text-[#1A1A1A] font-medium">
              3. Payment & Cancellations
            </h2>
            <p>
              Due to the personalized nature of made-to-measure tailoring:
            </p>
            <ul className="list-disc pl-5 space-y-1.5 text-xs text-[#5C554E]">
              <li>Payment terms and deposit requirements are agreed upon during order confirmation.</li>
              <li>Ready-to-wear items may be exchanged within 7 days of receipt provided they are unworn, undamaged, and retain original tags.</li>
              <li>Custom made-to-measure orders cannot be cancelled once cutting or embroidery has commenced.</li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-serif text-[#1A1A1A] font-medium">
              4. Delivery
            </h2>
            <p>
              Garments are packaged with care and delivered via courier across the United Arab Emirates and the GCC. Tracking information is provided via WhatsApp upon dispatch.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-serif text-[#1A1A1A] font-medium">
              5. Intellectual Property
            </h2>
            <p>
              All trademarks, logomarks, product imagery, and designs associated with Lujain Dubai are the intellectual property of Lujain Dubai. Unauthorized reproduction is strictly prohibited.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-serif text-[#1A1A1A] font-medium">
              6. Governing Law
            </h2>
            <p>
              These Terms shall be governed by and construed in accordance with the Federal Laws of the United Arab Emirates.
            </p>
          </section>
        </div>
      </div>
    </div>
    <Footer />
    </>
  );
}
