// HeroSection component  to  renders the hero slideshow
'use client';
import React, { useEffect } from 'react';

export default function HeroSection() {
  // Add visible class to fade‑up elements after mount
  useEffect(() => {
    document.querySelectorAll('.fade-up').forEach((el) => el.classList.add('visible'));
  }, []);

  return (
    <section
      className="hero-cinematic-slideshow max-w-screen-lg mx-auto p-4 h-[80vh] flex items-center justify-center"
      id="heroExperience"
      aria-label="Atelier hero exhibition"
    >
      <div className="hero-slides-wrapper" id="heroSlidesWrapper">
        {/* Slide 0 */}
        <div className="hero-slide active" data-slide-index="0" aria-hidden="false">
          <img
            src="/images/catalog/midnight-bloom-primary.jpg"
            alt="Bespoke Midnight Bloom Bisht, Made to Measure Dubai Atelier"
            className="hero-slide-bg"
            loading="eager"
            fetchPriority="high"
          />
          <div className="hero-slide-gradient" aria-hidden="true" />
        </div>
        {/* Slide 1 */}
        <div className="hero-slide" data-slide-index="1" aria-hidden="true">
          <img
            src="/images/catalog/noor-champagne-primary.jpg"
            alt="Noor Champagne Mulberry Silk Kaftan, Fluid Collection"
            className="hero-slide-bg"
            loading="lazy"
          />
          <div className="hero-slide-gradient" aria-hidden="true" />
        </div>
        {/* Slide 2 */}
        <div className="hero-slide" data-slide-index="2" aria-hidden="true">
          <img
            src="/images/catalog/green-cape-primary.jpg"
            alt="Zumurrud Emerald Ceremonial Cape with Antique Zardozi"
            className="hero-slide-bg"
            loading="lazy"
          />
          <div className="hero-slide-gradient" aria-hidden="true" />
        </div>
        {/* Slide 3 */}
        <div className="hero-slide" data-slide-index="3" aria-hidden="true">
          <img
            src="/images/catalog/mustard-kaftan-primary.jpg"
            alt="Shams Saffron Botanical Organza Kaftan, Dubai d3 Ready to Wear"
            className="hero-slide-bg"
            loading="lazy"
          />
          <div className="hero-slide-gradient" aria-hidden="true" />
        </div>
      </div>

      {/* Hero content */}
      <div className="hero-container">
        <div className="hero-content-box">
          <span className="hero-eyebrow" id="heroEyebrow">Bespoke Atelier · Dubai d3</span>
          <h1 className="hero-headline" id="heroHeadline">Liquid Silver</h1>
          <div className="hero-action-row">
            <a href="#ready-to-wear" className="btn-solid-light" id="heroCtaPrimary">
              Ready to Wear
            </a>
            <a href="#bespoke-atelier" className="btn-outline-light" id="heroCtaSecondary">
              Bespoke Order
            </a>
          </div>
        </div>
      </div>

      {/* Bottom navigation */}
      <div className="hero-bottom-bar">
        <div className="hero-indicators" id="heroIndicators" role="tablist" aria-label="Exhibition controls">
          <button
            className="hero-indicator-item active"
            onClick={() => {
              // placeholder  to  real implementation resides in original JS
            }}
            role="tab"
            aria-selected="true"
            aria-label="Slide 1: Midnight Bloom"
          >
            <span className="num">01</span>
            <span className="label">Bespoke</span>
            <span className="line" aria-hidden="true">
              <span className="fill" id="fill0" />
            </span>
          </button>
          {/* Additional indicators would follow the same pattern */}
        </div>
        <div className="hero-arrows">
          <button className="hero-arrow-btn" aria-label="Previous slide">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true">
              <path d="m15 18-6-6 6-6" />
            </svg>
          </button>
          <button className="hero-arrow-btn" aria-label="Next slide">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true">
              <path d="m9 18 6-6-6-6" />
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
}
