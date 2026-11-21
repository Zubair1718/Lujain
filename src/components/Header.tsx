'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useStore } from './StoreContext';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { cartCount } = useStore();

  return (
    <>
      {/* Mobile Drawer */}
      <div
        className={`mobile-drawer ${isMenuOpen ? 'open' : ''}`}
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
          zIndex: 9999,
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
                alt="LOJAIN"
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
                    textTransform: 'uppercase',
                  }}
                >
                  All Collections
                </Link>
              </li>
              <li style={{ paddingLeft: '12px' }}>
                <Link
                  href="/collections?cat=Jalabiyas"
                  onClick={() => setIsMenuOpen(false)}
                  style={{ color: '#6E7687', fontSize: '13px', textDecoration: 'none' }}
                >
                  — Bespoke Jalabiyas
                </Link>
              </li>
              <li style={{ paddingLeft: '12px' }}>
                <Link
                  href="/collections?cat=Moroccan+Kaftans"
                  onClick={() => setIsMenuOpen(false)}
                  style={{ color: '#6E7687', fontSize: '13px', textDecoration: 'none' }}
                >
                  — Moroccan Kaftans
                </Link>
              </li>
              <li style={{ paddingLeft: '12px' }}>
                <Link
                  href="/collections?cat=Cape+Sets"
                  onClick={() => setIsMenuOpen(false)}
                  style={{ color: '#6E7687', fontSize: '13px', textDecoration: 'none' }}
                >
                  — Silk Cape Sets
                </Link>
              </li>
              <li style={{ paddingTop: '8px', borderTop: '1px solid #F0F2F5' }}>
                <Link
                  href="/#bespoke-atelier"
                  onClick={() => setIsMenuOpen(false)}
                  style={{
                    color: '#0E1015',
                    fontSize: '15px',
                    fontWeight: 500,
                    textDecoration: 'none',
                    letterSpacing: '0.05em',
                    textTransform: 'uppercase',
                  }}
                >
                  Bespoke Atelier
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
                    letterSpacing: '0.05em',
                    textTransform: 'uppercase',
                  }}
                >
                  Ready to Wear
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
                    letterSpacing: '0.05em',
                    textTransform: 'uppercase',
                  }}
                >
                  Contact &amp; Salon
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
            <p>Dubai Design District (d3), UAE</p>
            <p style={{ marginTop: '6px' }}>Concierge: +971 4 290 0000</p>
          </div>
        </div>
      </div>

      {/* Announcement Bar */}
      <aside className="announcement-bar" data-i18n="announcement">
        ✧ Bespoke Couture &amp; Ready-to-Wear · Complimentary UAE Delivery over <strong>AED 250</strong> · Split in 4 with <strong>Tabby</strong>
      </aside>

      {/* Navigation Header */}
      <header className="nav" role="banner">
        <div className="nav-container">
          {/* Left: Mobile button + Desktop Menu */}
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

            <nav className="nav-menu" aria-label="Primary navigation">
              {/* Collections with Dropdown */}
              <div className="nav-item has-dropdown">
                <Link href="/collections" data-i18n="nav_collections">
                  Collections
                  <svg className="dropdown-chevron" width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="m6 9 6 6 6-6" />
                  </svg>
                </Link>
                <div className="dropdown-menu">
                  <Link href="/collections" className="dropdown-link">
                    All Creations
                  </Link>
                  <div className="dropdown-divider"></div>
                  <Link href="/collections?cat=Jalabiyas" className="dropdown-link">
                    Bespoke Jalabiyas
                  </Link>
                  <Link href="/collections?cat=Moroccan+Kaftans" className="dropdown-link">
                    Moroccan Kaftans
                  </Link>
                  <Link href="/collections?cat=Cape+Sets" className="dropdown-link">
                    Silk Cape Sets
                  </Link>
                  <Link href="/collections?cat=Evening+Gown" className="dropdown-link">
                    Evening Gowns
                  </Link>
                </div>
              </div>

              <Link href="/#bespoke-atelier" data-i18n="nav_bespoke">
                Bespoke Atelier
              </Link>
              <Link href="/collections" data-i18n="nav_rtw">
                Ready to Wear
              </Link>
              <Link href="/contact" data-i18n="nav_contact">
                Contact &amp; Salon
              </Link>
            </nav>
          </div>

          {/* Center: Official Brand Logo SVG */}
          <Link href="/" className="nav-brand" aria-label="LOJAIN Atelier Home">
            <img
              src="/brand/lujain-horizontal-black.svg"
              alt="LOJAIN DUBAI"
              className="brand-svg-logo"
            />
            <span className="brand-sub" data-i18n="brand_sub">
              Liquid Silver · <span className="arabic-inline">لُجَيْن</span>
            </span>
          </Link>

          {/* Right: Search, Wishlist, Cart */}
          <div className="nav-right">
            <Link href="/collections" className="nav-icon-btn" aria-label="Search collection">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true">
                <circle cx="11" cy="11" r="8" />
                <path d="m21 21-4.3-4.3" />
              </svg>
            </Link>

            <Link href="/cart" className="nav-icon-btn" aria-label="Shopping bag">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true">
                <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
                <line x1="3" y1="6" x2="21" y2="6" />
                <path d="M16 10a4 4 0 0 1-8 0" />
              </svg>
              <span className="cart-count" id="cartCountBadge" aria-label={`${cartCount} items`}>
                {cartCount}
              </span>
            </Link>
          </div>
        </div>
      </header>
    </>
  );
}
