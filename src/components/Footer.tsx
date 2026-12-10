// Footer component – mirrors the original footer markup
'use client';
import React from 'react';
import Link from 'next/link';
import { useStore } from './StoreContext';

export default function Footer() {
  const { lang } = useStore();
  const isAr = lang === 'ar';

  return (
    <footer role="contentinfo">
      <div className="footer-inner">
        {/* Column 1: Brand */}
        <div>
          <img
            src="/brand/lujain-horizontal-white.svg"
            alt="LUJAIN DUBAI"
            className="footer-svg-logo"
            style={{ height: '24px', width: 'auto', display: 'inline-block', marginBottom: '12px' }}
          />
          <span className="footer-brand-arabic">لُوجَين · أزياء راقية ومحتشمة</span>
          <p className="footer-brand-p">
            {isAr
              ? 'حي دبي للتصميم (d3)، الإمارات العربية المتحدة. أزياء محتشمة فاخرة مُصممة بتفاصيل فضية انسيابية وخياطة متقنة.'
              : 'Dubai Design District (d3), UAE. Bespoke modest couture engineered with fluid silver textures and meticulous tailoring.'}
          </p>
          <div className="footer-socials">
            <a
              href="https://www.instagram.com/lujain.dubai/"
              target="_blank"
              rel="noopener noreferrer"
              className="social-btn"
              aria-label="Instagram"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
              </svg>
            </a>
            <a
              href="https://www.facebook.com/lujain.dubai"
              target="_blank"
              rel="noopener noreferrer"
              className="social-btn"
              aria-label="Facebook"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true">
                <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
              </svg>
            </a>
            <a
              href="https://wa.me/971544739261"
              target="_blank"
              rel="noopener noreferrer"
              className="social-btn"
              aria-label="WhatsApp"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true">
                <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
              </svg>
            </a>
          </div>
        </div>

        {/* Column 2: Collections */}
        <div className="footer-col">
          <h5>{isAr ? 'التشكيلات' : 'Collections'}</h5>
          <ul>
            <li><Link href="/collections">{isAr ? 'عبايات تفصيل خاص' : 'Bespoke Abayas'}</Link></li>
            <li><Link href="/collections">{isAr ? 'قفاطين الحرير السائل' : 'Liquid Silk Kaftans'}</Link></li>
            <li><Link href="/collections">{isAr ? 'أطقم وتنانير أنيقة' : 'Tailored Co-ords'}</Link></li>
            <li><Link href="/collections">{isAr ? 'بشوت المناسبات والأعياد' : 'Occasion Bishts'}</Link></li>
            <li><Link href="/collections">{isAr ? 'شيلات شاش سويسري' : 'Swiss Voile Sheilas'}</Link></li>
          </ul>
        </div>

        {/* Column 3: Client Services */}
        <div className="footer-col">
          <h5>{isAr ? 'خدمة العملاء' : 'Client Services'}</h5>
          <ul>
            <li>
              <a href="https://wa.me/971544739261" target="_blank" rel="noopener noreferrer">
                {isAr ? 'دليل أخذ المقاسات بدقة' : 'Custom Sizing Consultation'}
              </a>
            </li>
            <li><Link href="/contact">{isAr ? 'مواعيد التوصيل والقياس' : 'UAE Delivery & Fitting'}</Link></li>
            <li><Link href="/contact">{isAr ? 'خدمة التعديل المنزلي' : 'Doorstep Alterations'}</Link></li>
            <li><Link href="/contact">{isAr ? 'متابعة حالة طلبكِ' : 'Order Status Concierge'}</Link></li>
            <li><Link href="/contact">{isAr ? 'حجز موعد بالصالون الخاص' : 'Private Salon Bookings'}</Link></li>
          </ul>
        </div>

        {/* Column 4: The Atelier */}
        <div className="footer-col">
          <h5>{isAr ? 'دار لُوجَين' : 'The Atelier'}</h5>
          <ul>
            <li><Link href="/atelier">{isAr ? 'قصة معنى اسم لُوجَين' : 'The Origin of Lujain'}</Link></li>
            <li><Link href="/faq">{isAr ? 'الأسئلة الشائعة' : 'Frequently Asked Questions'}</Link></li>
            <li><Link href="/contact">{isAr ? 'صالون دبي الرئيسي' : 'Dubai Flagship Salon'}</Link></li>
            <li><Link href="/privacy">{isAr ? 'سياسة الخصوصية' : 'Privacy Policy'}</Link></li>
            <li><Link href="/terms">{isAr ? 'الشروط والأحكام' : 'Terms & Conditions'}</Link></li>
          </ul>
        </div>
      </div>

      <hr className="footer-divider" />

      <div className="footer-bottom">
        <p>
          {isAr
            ? '© 2026 شركة لُوجَين للأزياء الفاخرة ذ.م.م · مسجلة في دبي، الإمارات 🇦🇪'
            : '© 2026 LUJAIN Luxury Apparel LLC · Registered in Dubai, UAE 🇦🇪'}
        </p>
        <div className="footer-payments">
          <span className="payment-pill">Visa</span>
          <span className="payment-pill">Mastercard</span>
          <span className="payment-pill">Apple Pay</span>
          <span className="payment-pill">Tabby</span>
          <span className="payment-pill">Tamara</span>
        </div>
        <p>
          {isAr ? 'جميع الأسعار بالدرهم الإماراتي (د.إ) شاملة ضريبة القيمة المضافة' : 'Prices in AED (د.إ) inclusive of UAE VAT'}
        </p>
      </div>
    </footer>
  );
}
