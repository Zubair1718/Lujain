"use client";

import { useState, useRef, useEffect } from "react";
import { ChevronDown, X } from "lucide-react";
import { CURRENCIES, CurrencyCode, buildWhatsAppUrl } from "@/data/catalog";
import { useStore } from "./StoreContext";

export default function FloatingWidgets() {
  const { currency, setCurrency, lang, setLang } = useStore();
  const [open, setOpen] = useState(false);
  const [langDismissed, setLangDismissed] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const activeCurrency =
    CURRENCIES.find((c) => c.code === currency) ?? CURRENCIES[0];

  useEffect(() => {
    const onClickOutside = (e: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target as Node)
      ) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", onClickOutside);
    return () => document.removeEventListener("mousedown", onClickOutside);
  }, []);

  return (
    <>
      {/* Bottom-Left Currency Selector Pill matching Shaira */}
      <div
        ref={dropdownRef}
        className="fixed bottom-5 left-5 sm:bottom-8 sm:left-8 z-30"
      >
        {open && (
          <ul className="mb-2 bg-white border border-[#e8e8e1] shadow-lg rounded-[6px] overflow-hidden min-w-[130px] divide-y divide-[#e8e8e1]">
            {CURRENCIES.map((c) => (
              <li key={c.code}>
                <button
                  type="button"
                  onClick={() => {
                    setCurrency(c.code as CurrencyCode);
                    setOpen(false);
                  }}
                  className={`w-full flex items-center gap-2.5 px-3.5 py-2.5 text-[13px] text-left hover:bg-[#f2f2f2] transition-colors cursor-pointer ${
                    c.code === currency ? "font-semibold bg-[#f7f7f7]" : ""
                  }`}
                >
                  <span className="text-[15px] leading-none">{c.flag}</span>
                  <span className="text-black">{c.code}</span>
                </button>
              </li>
            ))}
          </ul>
        )}

        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          aria-label="Select Currency"
          className="flex items-center gap-2 bg-white border border-[#e8e8e1] shadow-[0_2px_12px_rgba(0,0,0,0.12)] rounded-[5px] px-3 py-2 text-[13px] font-medium text-black hover:bg-[#fafafa] transition-colors cursor-pointer"
        >
          <span className="text-[15px] leading-none">{activeCurrency.flag}</span>
          <span>{activeCurrency.code}</span>
          <ChevronDown
            className={`w-3.5 h-3.5 text-[#444] transition-transform ${
              open ? "rotate-180" : ""
            }`}
          />
        </button>
      </div>

      {/* Mobile-Only Floating Language Pill (Dismissible) */}
      {!langDismissed && (
        <div
          className="md:hidden fixed bottom-5 left-1/2 -translate-x-1/2 z-30 flex items-center gap-1 bg-white/95 backdrop-blur-md border border-[#DDE2EC] shadow-[0_4px_18px_rgba(14,16,21,0.12)] rounded-full p-1"
          role="group"
          aria-label="Language switcher"
        >
          <button
            type="button"
            onClick={() => setLang("en")}
            className={`px-2.5 py-1 rounded-full text-[11px] font-semibold tracking-wider transition-colors cursor-pointer ${
              lang === "en" ? "bg-[#0E1015] text-white" : "text-[#6E7687]"
            }`}
          >
            EN
          </button>
          <button
            type="button"
            onClick={() => setLang("ar")}
            className={`px-2.5 py-1 rounded-full text-[11px] font-semibold transition-colors cursor-pointer ${
              lang === "ar" ? "bg-[#0E1015] text-white" : "text-[#6E7687]"
            }`}
          >
            عر
          </button>
          <button
            type="button"
            onClick={() => setLangDismissed(true)}
            aria-label="Hide language switcher"
            className="w-6 h-6 rounded-full flex items-center justify-center text-[#6E7687] hover:text-[#0E1015] hover:bg-[#F2F4F7] transition-colors cursor-pointer"
          >
            <X className="w-3 h-3" />
          </button>
        </div>
      )}

      {/* Bottom-Right Floating WhatsApp Button matching Shaira */}
      <a
        href={buildWhatsAppUrl(
          "Hello Lujain Dubai, I would like assistance with sizing, custom tailoring, or placing an order."
        )}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className="fixed bottom-5 right-5 sm:bottom-7 sm:right-7 z-30 w-13 h-13 sm:w-14 sm:h-14 rounded-full bg-[#25D366] text-white shadow-[0_4px_18px_rgba(0,0,0,0.22)] flex items-center justify-center hover:scale-105 transition-transform"
      >
        <svg viewBox="0 0 32 32" className="w-7 h-7 fill-current">
          <path d="M16.004 3.2c-7.058 0-12.8 5.742-12.8 12.8 0 2.256.59 4.456 1.71 6.394L3.09 28.8l6.582-1.724a12.74 12.74 0 0 0 6.332 1.672h.006c7.056 0 12.794-5.742 12.794-12.8 0-3.418-1.332-6.632-3.75-9.048A12.712 12.712 0 0 0 16.004 3.2zm7.448 18.212c-.314.884-1.834 1.69-2.55 1.798-.648.098-1.472.14-2.376-.148-.548-.174-1.25-.406-2.148-.794-3.778-1.632-6.244-5.442-6.432-5.694-.188-.252-1.536-2.044-1.536-3.9 0-1.856.972-2.768 1.318-3.146.346-.378.754-.472 1.006-.472.252 0 .504.002.724.014.232.012.544-.088.85.648.314.756 1.068 2.61 1.162 2.798.094.188.156.408.032.66-.126.252-.188.408-.376.628-.188.22-.396.492-.566.66-.188.188-.384.392-.166.768.22.378.976 1.61 2.094 2.606 1.438 1.282 2.652 1.68 3.03 1.868.378.188.598.158.818-.094.22-.252.942-1.1 1.194-1.478.252-.378.504-.314.85-.188.346.126 2.202 1.038 2.58 1.226.378.188.628.282.722.44.094.156.094.91-.22 1.794z" />
        </svg>
      </a>
    </>
  );
}
