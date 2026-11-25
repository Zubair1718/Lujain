"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { FAQS } from "@/data/catalog";
import { ARABIC_FAQS } from "@/data/translations";
import { useStore } from "@/components/StoreContext";

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const { lang } = useStore();
  const isAr = lang === "ar";
  const items = isAr ? ARABIC_FAQS : FAQS;

  return (
    <section className="max-w-[900px] mx-auto px-4 sm:px-6 pt-12 pb-16">
      <h2 className="text-center text-[22px] sm:text-[26px] font-medium uppercase tracking-[0.12em] text-black mb-8">
        {isAr ? "الأسئلة الشائعة" : "FAQS"}
      </h2>

      <div className="divide-y divide-[#e8e8e1] border-t border-b border-[#e8e8e1]">
        {items.map((item, idx) => {
          const isOpen = openIndex === idx;
          return (
            <div key={item.q}>
              <button
                type="button"
                onClick={() => setOpenIndex(isOpen ? null : idx)}
                aria-expanded={isOpen}
                className="w-full flex items-center justify-between gap-4 py-4 text-left cursor-pointer group"
                style={{ textAlign: isAr ? "right" : "left" }}
              >
                <span className="text-[15px] sm:text-[16px] text-black font-normal leading-snug group-hover:opacity-75 transition-opacity">
                  {item.q}
                </span>
                <span className="w-7 h-7 rounded-full border border-[#e8e8e1] flex items-center justify-center shrink-0 transition-colors group-hover:border-black">
                  <ChevronDown
                    className={`w-3.5 h-3.5 text-black transition-transform duration-200 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </span>
              </button>
              {isOpen && (
                <div
                  className="pb-5 text-[14px] text-[#444] leading-[1.7]"
                  style={{
                    paddingRight: isAr ? "0px" : "40px",
                    paddingLeft: isAr ? "40px" : "0px",
                    textAlign: isAr ? "right" : "left",
                  }}
                >
                  {item.a}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
