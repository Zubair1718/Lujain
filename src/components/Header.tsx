'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useStore } from './StoreContext';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { cartCount, setIsCartOpen, setIsWishlistOpen, wishlistSlugs, lang, setLang } = useStore();

  return (
    <>
      {/* ════════════════════════════════════════════════════
           MOBILE DRAWER
      ════════════════════════════════════════════════════ */}
      <div
        className={`mobile-drawer ${isMenuOpen ? 'active' : ''}`}
        id="mobileDrawer"
        role="dialog"
        aria-modal="true"
        aria-label="Navigation drawer"
        style={{
          display: isMenuOpen ? 'block' : 'none',
          position: 'fixed',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          zIndex: 99999,
          background: 'rgba(0,0,0,0.6)',
        }}
        onClick={() => setIsMenuOpen(false)}
      >
        <div
          className="mobile-drawer-inner"
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: '320px',
            maxWidth: '85%',
            height: '100%',
            background: '#ffffff',
            padding: '24px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
          }}
          onClick={(e) => e.stopPropagation()}
        >
          <div>
            <div
              className="drawer-header"
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                marginBottom: '32px',
              }}
            >
              <img
                src="/brand/lujain-horizontal-black.svg"
                alt="LUJAIN"
                className="brand-svg-logo"
                style={{ height: '32px', width: 'auto' }}
              />
              <button
                className="drawer-close"
                onClick={() => setIsMenuOpen(false)}
                aria-label="Close menu"
                style={{
                  background: 'none',
                  border: 'none',
                  fontSize: '20px',
                  cursor: 'pointer',
                  padding: '8px',
                }}
              >
                ✕
              </button>
            </div>
            <ul
              className="drawer-nav"
              style={{
                listStyle: 'none',
                padding: 0,
                margin: 0,
                display: 'flex',
                flexDirection: 'column',
                gap: '16px',
              }}
            >
              <li>
                <Link
                  href="/collections"
                  onClick={() => setIsMenuOpen(false)}
                  style={{
                    color: '#0E1015',
                    fontSize: '15px',
                    fontWeight: 600,
                    textDecoration: 'none',
                    letterSpacing: '0.05em',
                  }}
                >
                  {lang === 'ar' ? 'جميع التشكيلات' : 'All Collections'}
                </Link>
              </li>
              <li style={{ paddingLeft: '12px' }}>
                <Link
                  href="/collections?cat=Jalabiyas"
                  onClick={() => setIsMenuOpen(false)}
                  style={{ color: '#6E7687', fontSize: '13px', textDecoration: 'none' }}
                >
                  — {lang === 'ar' ? 'جلابيات مفصلة' : 'Bespoke Jalabiyas'}
                </Link>
              </li>
              <li style={{ paddingLeft: '12px' }}>
                <Link
                  href="/collections?cat=Moroccan+Kaftans"
                  onClick={() => setIsMenuOpen(false)}
                  style={{ color: '#6E7687', fontSize: '13px', textDecoration: 'none' }}
                >
                  — {lang === 'ar' ? 'قفاطين مغربية' : 'Moroccan Kaftans'}
                </Link>
              </li>
              <li style={{ paddingLeft: '12px' }}>
                <Link
                  href="/collections?cat=Cape+Sets"
                  onClick={() => setIsMenuOpen(false)}
                  style={{ color: '#6E7687', fontSize: '13px', textDecoration: 'none' }}
                >
                  — {lang === 'ar' ? 'أطقم كيب حرير' : 'Cape Sets'}
                </Link>
              </li>
              <li>
                <Link
                  href="/#bespoke-atelier"
                  onClick={() => setIsMenuOpen(false)}
                  style={{
                    color: '#0E1015',
                    fontSize: '15px',
                    fontWeight: 500,
                    textDecoration: 'none',
                  }}
                >
                  {lang === 'ar' ? 'دار التفصيل الخاص' : 'Bespoke Atelier'}
                </Link>
              </li>
              <li>
                <Link
                  href="/collections"
                  onClick={() => setIsMenuOpen(false)}
                  style={{
                    color: '#0E1015',
                    fontSize: '15px',
                    fontWeight: 500,
                    textDecoration: 'none',
                  }}
                >
                  {lang === 'ar' ? 'التصاميم الجاهزة' : 'Ready to Wear'}
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  onClick={() => setIsMenuOpen(false)}
                  style={{
                    color: '#0E1015',
                    fontSize: '15px',
                    fontWeight: 500,
                    textDecoration: 'none',
                  }}
                >
                  {lang === 'ar' ? 'التواصل' : 'Contact'}
                </Link>
              </li>
            </ul>
          </div>
          <div
            className="drawer-footer"
            style={{
              paddingTop: '24px',
              borderTop: '1px solid #DDE2EC',
              fontSize: '13px',
              color: '#6E7687',
            }}
          >
            <p>{lang === 'ar' ? 'حي دبي للتصميم (d3)، الإمارات العربية المتحدة' : 'Dubai Design District (d3), UAE'}</p>
            <p style={{ marginTop: '6px' }}>{lang === 'ar' ? 'الكونسيرج: 0000 290 4 971+' : 'Concierge: +971 4 290 0000'}</p>
          </div>
        </div>
      </div>

      {/* ════════════════════════════════════════════════════
           ANNOUNCEMENT BAR
      ════════════════════════════════════════════════════ */}
      <aside className="announcement-bar" data-i18n="announcement">
        {lang === 'ar' ? (
          <>خياطة وتفصيل راقٍ وتصاميم جاهزة · توصيل مجاني داخل الإمارات للطلبات فوق <strong>250 درهم</strong> · قسّميها على 4 دفعات مع <strong>تابي</strong></>
        ) : (
          <>Bespoke Couture &amp; Ready-to-Wear · Complimentary UAE Delivery over <strong>AED 250</strong> · Split in 4 with <strong>Tabby</strong></>
        )}
      </aside>

      {/* ════════════════════════════════════════════════════
           HEADER / NAVIGATION
      ════════════════════════════════════════════════════ */}
      <header className="nav" role="banner">
        <div className="nav-container">
          {/* Left: Mobile button + Official Brand Logo */}
          <div className="nav-left">
            <button
              className="mobile-menu-btn"
              id="hamburgerBtn"
              onClick={() => setIsMenuOpen(true)}
              aria-label="Toggle navigation menu"
              aria-expanded={isMenuOpen}
            >
              <span></span>
              <span></span>
              <span></span>
            </button>

            <Link href="/" className="nav-brand" aria-label="LUJAIN Atelier Home">
              <span className="brand-lockup">
                <img
                  src="/brand/lujain-symbol-black.svg"
                  alt=""
                  className="brand-symbol"
                  aria-hidden="true"
                />
                <span className="brand-wordmark">LUJAIN</span>
              </span>
            </Link>
          </div>

          {/* Center: Desktop Menu */}
          <nav className="nav-menu" aria-label="Primary navigation">
            {/* Collections with Dropdown */}
            <div className="nav-item has-dropdown">
              <Link href="/collections">
                <span data-i18n="nav_collections">{lang === 'ar' ? 'التشكيلات' : 'Collections'}</span>
                <svg className="dropdown-chevron" width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden="true">
                  <path d="m6 9 6 6 6-6" />
                </svg>
              </Link>
              <div className="dropdown-menu">
                <Link href="/collections" className="dropdown-link">
                  {lang === 'ar' ? 'جميع التصاميم' : 'All Creations'}
                </Link>
                <div className="dropdown-divider"></div>
                <Link href="/collections?cat=Jalabiyas" className="dropdown-link">
                  {lang === 'ar' ? 'جلابيات مفصلة' : 'Bespoke Jalabiyas'}
                </Link>
                <Link href="/collections?cat=Moroccan+Kaftans" className="dropdown-link">
                  {lang === 'ar' ? 'قفاطين مغربية' : 'Moroccan Kaftans'}
                </Link>
                <Link href="/collections?cat=Cape+Sets" className="dropdown-link">
                  {lang === 'ar' ? 'أطقم كيب حرير' : 'Silk Cape Sets'}
                </Link>
                <Link href="/collections?cat=Evening+Gown" className="dropdown-link">
                  {lang === 'ar' ? 'فساتين سهرة' : 'Evening Gowns'}
                </Link>
              </div>
            </div>

            <Link href="/#bespoke-atelier" data-i18n="nav_bespoke">
              {lang === 'ar' ? 'دار التفصيل' : 'Bespoke Atelier'}
            </Link>
            <Link href="/collections" data-i18n="nav_rtw">
              {lang === 'ar' ? 'التصاميم الجاهزة' : 'Ready to Wear'}
            </Link>
            <Link href="/#the-atelier" data-i18n="nav_story">
              {lang === 'ar' ? 'الدار وقصتها' : 'The Atelier'}
            </Link>
            <Link href="/contact" data-i18n="nav_contact">
              {lang === 'ar' ? 'التواصل' : 'Contact'}
            </Link>
          </nav>

          {/* Right: Lang, Wishlist, Cart */}
          <div className="nav-right">
            <div className="lang-toggle" role="group" aria-label="Language selector">
              <button
                type="button"
                className={lang === 'en' ? 'active' : ''}
                onClick={() => setLang('en')}
              >
                EN
              </button>
              <button
                type="button"
                className={lang === 'ar' ? 'active' : ''}
                onClick={() => setLang('ar')}
              >
                عر
              </button>
            </div>

            <button
              type="button"
              className={`nav-icon-btn nav-wishlist-btn ${wishlistSlugs.length > 0 ? 'has-items' : ''}`}
              aria-label="Saved Wishlist"
              onClick={() => setIsWishlistOpen(true)}
              style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 0, position: 'relative' }}
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true">
                <path
                  d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1a5.5 5.5 0 0 0-7.8 7.8l1 1L12 21.3l7.8-7.8 1-1a5.5 5.5 0 0 0 0-7.9z"
                />
              </svg>
              {wishlistSlugs && wishlistSlugs.length > 0 && (
                <span className="cart-count" aria-label={`${wishlistSlugs.length} items in wishlist`}>
                  {wishlistSlugs.length}
                </span>
              )}
            </button>

            <button
              type="button"
              className={`nav-icon-btn nav-cart-btn ${cartCount > 0 ? 'has-items' : ''}`}
              aria-label="Shopping bag"
              onClick={() => setIsCartOpen(true)}
              style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 0, position: 'relative' }}
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true">
                <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
                <line x1="3" y1="6" x2="21" y2="6" />
                <path d="M16 10a4 4 0 0 1-8 0" />
              </svg>
              <span className="cart-count" id="cartCountBadge" aria-label={`${cartCount} items`}>
                {cartCount}
              </span>
            </button>
          </div>
        </div>
      </header>
    </>
  );
}
