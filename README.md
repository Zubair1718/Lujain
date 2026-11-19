# LOJAIN — Bespoke Modest Atelier 🇦🇪

> **لُجَيْن** — *Liquid Silver* · Dubai Design District (d3)

A luxury modest fashion storefront for LOJAIN, a bespoke couture atelier based in Dubai, UAE. Handcrafted abayas, liquid silk kaftans, festive bishts, and tailored co-ords — all made-to-measure.

---

## ✨ Features

- **Cinematic Hero Slideshow** — Élan-style auto-play with progress indicators, touch swipe, and keyboard-accessible arrows
- **4-Column Category Grid** — Hover-reveal animations and smooth image scale transitions
- **8-Product Grid** — Hover image swap, quick size drawer, wishlist toggle, cart count badge
- **Brand Story Editorial** — Dark full-bleed banner with silver gradient title and atelier stats
- **Bespoke Process Steps** — 4-step connected timeline
- **Full EN ↔ AR Localization** — Complete RTL support with one-click language toggle (Almarai font for Arabic)
- **Scroll-driven progress bar** — 2px top indicator
- **Toast notification system** — Accessible `aria-live` announcements
- **Mobile-first responsive** — Drawer nav, collapsed grid on mobile
- **Semantic HTML + ARIA** — Screen-reader friendly, focus-visible states

---

## 📂 Project Structure

```
lojain/
├── index.html              # Main HTML entry point
├── css/
│   └── style.css           # All styles (design tokens, components, responsive)
├── js/
│   └── main.js             # Slideshow, localization, cart, toast, animations
├── assets/
│   ├── images/             # Place your brand/product images here
│   └── fonts/              # Custom font files (if self-hosting)
└── README.md
```

---

## 🚀 Getting Started

No build tools or dependencies — it's pure HTML, CSS, and vanilla JS.

**To run locally:**
```bash
# Option 1: Open directly in browser
open index.html

# Option 2: Use VS Code Live Server extension
# Right-click index.html → "Open with Live Server"

# Option 3: Python simple server
python -m http.server 3000
# Then visit http://localhost:3000
```

---

## 🌐 Language Support

| Language | Code | Font        | Direction |
|----------|------|-------------|-----------|
| English  | `en` | Plus Jakarta Sans | LTR |
| Arabic   | `ar` | Almarai     | RTL       |

Toggle via the **EN / عر** button in the navigation.

---

## 🎨 Design Tokens

| Token              | Value         | Usage                     |
|--------------------|---------------|---------------------------|
| `--obsidian`       | `#0A0B0E`     | Primary dark, text        |
| `--bg-base`        | `#ECEEF2`     | Page background           |
| `--bg-surface`     | `#F4F5F8`     | Section backgrounds       |
| `--silver-soft`    | `#D5DAE3`     | Borders, muted text       |
| `--silver-gradient`| Multi-stop    | Metallic display text     |
| `--font-display`   | Italiana      | Brand, section titles     |
| `--font-serif`     | Cormorant Garamond | Hero headlines       |
| `--font-ui`        | Plus Jakarta Sans | Body, UI elements     |

---

## 📸 Images

Currently using [Unsplash](https://unsplash.com) placeholder images. To swap with real brand photos:

1. Add your images to `assets/images/`
2. Update `src` attributes in `index.html`
3. Recommended format: **WebP** (or JPEG as fallback), minimum **800px wide** for product cards, **2000px wide** for hero slides

---

## 📋 Roadmap / To-Do

- [ ] Add real brand photography
- [ ] Connect WhatsApp booking link (`+971...`)
- [ ] Implement actual cart/wishlist persistence (localStorage)
- [ ] Add product detail pages
- [ ] Connect newsletter to Mailchimp / Klaviyo
- [ ] Add `sitemap.xml` and `robots.txt`
- [ ] Deploy to Vercel / Netlify / GitHub Pages

---

## 🔧 Tech Stack

- **HTML5** — Semantic, accessible markup
- **CSS3** — Custom properties, Grid, Flexbox, `backdrop-filter`, scroll-driven
- **Vanilla JavaScript (ES2020)** — No frameworks, no dependencies
- **Google Fonts** — Italiana, Cormorant Garamond, Plus Jakarta Sans, Almarai

---

## 📄 License

© 2026 LOJAIN Luxury Apparel LLC. All rights reserved.

---

*Made with ♥ in Dubai*
