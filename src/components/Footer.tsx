// Footer component – mirrors the original footer markup
'use client';
import React from 'react';
import Link from 'next/link';
import { useStore } from './StoreContext';

export default function Footer() {
  const { lang } = useStore();
  const isAr = lang === 'ar';

  return (
    <footer className="footer bg-[#0E1015] text-white py-12 px-6 sm:px-12" role="contentinfo">
      <div className="max-w-[1280px] mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 mb-12">
        <div className="footer-col">
          <h5 className="text-[13px] uppercase tracking-[0.15em] font-semibold text-[#C5A059] mb-4">
            {isAr ? 'التشكيلات' : 'Collections'}
          </h5>
          <ul className="space-y-2 text-[14px] text-gray-300">
            <li><Link href="/collections" className="hover:text-white transition-colors">{isAr ? 'عبايات تفصيل خاص' : 'Bespoke Abayas'}</Link></li>
            <li><Link href="/collections" className="hover:text-white transition-colors">{isAr ? 'قفاطين الحرير السائل' : 'Liquid Silk Kaftans'}</Link></li>
            <li><Link href="/collections" className="hover:text-white transition-colors">{isAr ? 'أطقم وتنانير أنيقة' : 'Tailored Co-ords'}</Link></li>
            <li><Link href="/collections" className="hover:text-white transition-colors">{isAr ? 'بشوت المناسبات والأعياد' : 'Occasion Bishts'}</Link></li>
            <li><Link href="/collections" className="hover:text-white transition-colors">{isAr ? 'شيلات شاش سويسري' : 'Swiss Voile Sheilas'}</Link></li>
          </ul>
        </div>
        <div className="footer-col">
          <h5 className="text-[13px] uppercase tracking-[0.15em] font-semibold text-[#C5A059] mb-4">
            {isAr ? 'خدمة العملاء' : 'Client Services'}
          </h5>
          <ul className="space-y-2 text-[14px] text-gray-300">
            <li><a href="https://wa.me/971501234567" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">{isAr ? 'دليل أخذ المقاسات بدقة' : 'Custom Sizing Consultation'}</a></li>
            <li><Link href="/contact" className="hover:text-white transition-colors">{isAr ? 'مواعيد التوصيل والقياس' : 'UAE Delivery & Fitting'}</Link></li>
            <li><Link href="/contact" className="hover:text-white transition-colors">{isAr ? 'خدمة التعديل المنزلي' : 'Doorstep Alterations'}</Link></li>
            <li><Link href="/contact" className="hover:text-white transition-colors">{isAr ? 'متابعة حالة طلبكِ' : 'Order Status Concierge'}</Link></li>
            <li><Link href="/contact" className="hover:text-white transition-colors">{isAr ? 'حجز موعد بالصالون الخاص' : 'Private Salon Bookings'}</Link></li>
          </ul>
        </div>
        <div className="footer-col">
          <h5 className="text-[13px] uppercase tracking-[0.15em] font-semibold text-[#C5A059] mb-4">
            {isAr ? 'دار لُجَيْن' : 'The Atelier'}
          </h5>
          <ul className="space-y-2 text-[14px] text-gray-300">
            <li><Link href="/#the-atelier" className="hover:text-white transition-colors">{isAr ? 'قصة معنى اسم لُجَيْن' : 'The Origin of Lojain'}</Link></li>
            <li><Link href="/faq" className="hover:text-white transition-colors">{isAr ? 'الأسئلة الشائعة' : 'Frequently Asked Questions'}</Link></li>
            <li><Link href="/contact" className="hover:text-white transition-colors">{isAr ? 'صالون دبي الرئيسي' : 'Dubai Flagship Salon'}</Link></li>
            <li><Link href="/privacy" className="hover:text-white transition-colors">{isAr ? 'سياسة الخصوصية' : 'Privacy Policy'}</Link></li>
            <li><Link href="/terms" className="hover:text-white transition-colors">{isAr ? 'الشروط والأحكام' : 'Terms & Conditions'}</Link></li>
          </ul>
        </div>
        <div className="footer-col">
          <h5 className="text-[13px] uppercase tracking-[0.15em] font-semibold text-[#C5A059] mb-4">
            {isAr ? 'تواصل معنا' : 'Stay Connected'}
          </h5>
          <p className="text-[13px] text-gray-400 mb-4">
            {isAr ? 'حي دبي للتصميم (d3)، الإمارات العربية المتحدة' : 'Dubai Design District (d3), United Arab Emirates'}
          </p>
          <div className="flex items-center gap-3">
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-[#C5A059] transition-colors" aria-label="Instagram">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5" /><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" /><line x1="17.5" y1="6.5" x2="17.51" y2="6.5" /></svg>
            </a>
            <a href="https://tiktok.com" target="_blank" rel="noopener noreferrer" className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-[#C5A059] transition-colors" aria-label="TikTok">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" /></svg>
            </a>
            <a href="https://wa.me/971501234567" target="_blank" rel="noopener noreferrer" className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-[#C5A059] transition-colors" aria-label="WhatsApp">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" /></svg>
            </a>
          </div>
        </div>
      </div>
      <div className="max-w-[1280px] mx-auto pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4 text-[13px] text-gray-400">
        <p>
          {isAr
            ? '© 2026 شركة لُجَيْن للأزياء الفاخرة ذ.م.م — مسجلة في دبي، الإمارات 🇦🇪'
            : '© 2026 LOJAIN Luxury Apparel LLC — Registered in Dubai, UAE 🇦🇪'}
        </p>
        <div className="flex flex-wrap items-center gap-2">
          <span className="px-2.5 py-1 rounded bg-white/5 border border-white/10 text-xs">Visa</span>
          <span className="px-2.5 py-1 rounded bg-white/5 border border-white/10 text-xs">Mastercard</span>
          <span className="px-2.5 py-1 rounded bg-white/5 border border-white/10 text-xs">Apple Pay</span>
          <span className="px-2.5 py-1 rounded bg-white/5 border border-white/10 text-xs">Tabby</span>
          <span className="px-2.5 py-1 rounded bg-white/5 border border-white/10 text-xs">Tamara</span>
        </div>
        <p>
          {isAr ? 'جميع الأسعار بالدرهم الإماراتي (د.إ) شاملة ضريبة القيمة المضافة' : 'Prices in AED (د.إ) inclusive of UAE VAT'}
        </p>
      </div>
    </footer>
  );
}
