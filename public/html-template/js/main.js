/**
 * LUJAIN — Bespoke Modest Atelier | Dubai, UAE
 * Client Controller & Localization Engine
 */

'use strict';

// ─── SCROLL PROGRESS ─────────────────────────────────────
const scrollBar = document.getElementById('scrollProgress');
if (scrollBar) {
  window.addEventListener('scroll', () => {
    const totalHeight = document.body.scrollHeight - window.innerHeight;
    const progress = totalHeight > 0 ? (window.scrollY / totalHeight) : 0;
    scrollBar.style.transform = `scaleX(${progress})`;
  }, { passive: true });
}

// ─── NAV SCROLL BLUR ──────────────────────────────────────
const nav = document.querySelector('.nav');
if (nav) {
  window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 20);
  }, { passive: true });
}

// ─── TOAST NOTIFICATIONS ──────────────────────────────────
let _toastTimer;
function showToast(text) {
  const toast = document.getElementById('toastMsg');
  if (!toast) return;
  toast.innerHTML = text;
  toast.classList.add('show');
  clearTimeout(_toastTimer);
  _toastTimer = setTimeout(() => toast.classList.remove('show'), 2600);
}

// ─── MOBILE DRAWER MENU ───────────────────────────────────
const mobileDrawer = document.getElementById('mobileDrawer');
const hamburgerBtn = document.getElementById('hamburgerBtn');

function openMenu() {
  mobileDrawer?.classList.add('active');
  hamburgerBtn?.classList.add('open');
  // document.body.style.overflow = 'hidden'; (allow background scrolling)
}

function closeMenu() {
  mobileDrawer?.classList.remove('active');
  hamburgerBtn?.classList.remove('open');
  document.body.style.overflow = '';
}

function toggleMenu() {
  mobileDrawer?.classList.contains('active') ? closeMenu() : openMenu();
}

mobileDrawer?.addEventListener('click', (e) => {
  if (e.target === mobileDrawer) closeMenu();
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeMenu();
});

// ─── CART & WISHLIST ──────────────────────────────────────
let cartCount = 0;

const PRODUCT_MAP = {
  'Midnight Bloom Bisht': { slug: 'midnight-bloom-obsidian-bisht', title: 'Midnight Bloom Hand-Beaded Bisht', priceAed: 1550, image: '/images/catalog/midnight-bloom-primary.jpg' },
  'Ivory Noor Jalabiya': { slug: 'ivory-noor-crepe-jalabiya', title: 'Ivory Noor Crystal & Pearl Jalabiya', priceAed: 1350, image: '/images/catalog/ivory-noor-primary.jpg' },
  'Zumurrud Emerald Kaftan': { slug: 'zumurrud-emerald-cape-kaftan', title: 'Zumurrud Emerald Draped Cape Kaftan', priceAed: 1480, image: '/images/catalog/green-cape-primary.jpg' },
  'Alya Powder Blue Jalabiya': { slug: 'alya-powder-blue-organza-jalabiya', title: 'Alya Floral Sheer Organza Jalabiya', priceAed: 1250, image: '/images/catalog/blue-jalabiya-primary.jpg' },
  'Noor Champagne Kaftan': { slug: 'noor-champagne-draped-evening-set', title: 'Noor Champagne Liquid Silk Kaftan', priceAed: 1420, image: '/images/catalog/noor-champagne-primary.jpg' },
  'Maha Pistachio Jalabiya': { slug: 'maha-pistachio-tulle-cape-jalabiya', title: 'Maha Pistachio Pearl & Gold Cape Jalabiya', priceAed: 1190, image: '/images/catalog/lime-jalabiya-primary.jpg' },
  'Salma Celadon Co-ord': { slug: 'salma-celadon-crepe-coord-set', title: 'Salma Celadon Scalloped Brocade Co-ord', priceAed: 1150, image: '/images/catalog/olive-coord-primary.jpg' },
  'Layla Mauve Bisht': { slug: 'layla-dusty-mauve-crystal-bisht', title: 'Layla Twin-Crystal Dusty Mauve Bisht', priceAed: 1390, image: '/images/catalog/purple-bisht-primary.jpg' }
};

function syncStoreCart(itemName) {
  try {
    const raw = localStorage.getItem('lujain_store_v2');
    const store = raw ? JSON.parse(raw) : { currency: 'AED', cartItems: [], wishlistSlugs: [] };
    const p = PRODUCT_MAP[itemName] || { slug: 'midnight-bloom-obsidian-bisht', title: itemName, priceAed: 1200, image: '/images/catalog/midnight-bloom-primary.jpg' };
    const id = `${p.slug}-Standard`;
    const existing = store.cartItems.find(i => i.id === id);
    if (existing) {
      existing.quantity += 1;
    } else {
      store.cartItems.push({ id, slug: p.slug, title: p.title, size: 'Standard', priceAed: p.priceAed, image: p.image, quantity: 1 });
    }
    localStorage.setItem('lujain_store_v2', JSON.stringify(store));
  } catch (e) {}
}

// Initialize badge count from store on load
try {
  const raw = localStorage.getItem('lujain_store_v2');
  if (raw) {
    const parsed = JSON.parse(raw);
    const count = (parsed.cartItems || []).reduce((acc, i) => acc + (i.quantity || 1), 0);
    if (count > 0) {
      cartCount = count;
      const badge = document.getElementById('cartCountBadge');
      if (badge) badge.textContent = cartCount;
    }
    const wCount = (parsed.wishlistSlugs || []).length;
    const wBadge = document.getElementById('wishlistCountBadge');
    if (wBadge && wCount > 0) {
      wBadge.textContent = wCount;
      wBadge.style.display = 'flex';
    }
  }
} catch(e) {}

function handleHomepageWishlistClick() {
  try {
    const raw = localStorage.getItem('lujain_store_v2');
    const store = raw ? JSON.parse(raw) : { wishlistSlugs: [] };
    const count = (store.wishlistSlugs || []).length;
    if (count > 0) {
      showToast(window.currentLang === 'ar' ? `لديك ${count} قطع في قائمة الرغبات` : `You have ${count} item${count > 1 ? 's' : ''} in your Wishlist`);
    } else {
      showToast(window.currentLang === 'ar' ? 'قائمة الرغبات فارغة حالياً' : 'Your Wishlist is currently empty');
    }
  } catch (e) {
    showToast(window.currentLang === 'ar' ? 'تمت مزامنة قائمة الرغبات' : 'Wishlist synchronized');
  }
}

function addToCart(itemName) {
  syncStoreCart(itemName);
  const badge = document.getElementById('cartCountBadge');
  if (badge) {
    badge.style.transform = 'scale(1.4)';
    setTimeout(() => { badge.style.transform = 'scale(1)'; }, 220);
  }
  openCartDrawer();
}

function toggleWishlist(btn) {
  btn.classList.toggle('active');
  const isSaved = btn.classList.contains('active');
  btn.style.transform = 'scale(1.2)';
  setTimeout(() => { btn.style.transform = ''; }, 200);
  showToast(
    isSaved
      ? (window.currentLang === 'ar' ? 'تم الحفظ في قائمة الرغبات' : 'Saved to Wishlist')
      : (window.currentLang === 'ar' ? 'تم الحذف من قائمة الرغبات' : 'Removed from Wishlist')
  );
}

// ─── HERO SLIDESHOW CONTROLLER ────────────────────────────
const heroSlidesData = [
  {
    eyebrow_en: 'Bespoke Atelier · Dubai d3',
    eyebrow_ar: 'دار التفصيل الخاص · حي دبي للتصميم',
    title_en: 'Liquid Silver',
    title_ar: 'الفضة السائلة',
    cta_primary_en: 'Ready to Wear',
    cta_primary_ar: 'التصاميم الجاهزة',
    cta_secondary_en: 'Bespoke Order',
    cta_secondary_ar: 'طلب تفصيل خاص',
    link_primary: '#ready-to-wear',
    link_secondary: '#bespoke-atelier'
  },
  {
    eyebrow_en: '100% Pure Mulberry Silk',
    eyebrow_ar: 'حرير التوت الطبيعي النقي',
    title_en: 'Fluid Kaftans',
    title_ar: 'قفاطين الحرير الانسيابي',
    cta_primary_en: 'Explore Capsule',
    cta_primary_ar: 'استكشفي التشكيلة',
    cta_secondary_en: 'Custom Inseam',
    cta_secondary_ar: 'تعديل المقاس',
    link_primary: '#ready-to-wear',
    link_secondary: '#bespoke-atelier'
  },
  {
    eyebrow_en: 'Festive Occasion Needlework',
    eyebrow_ar: 'حياكة المناسبات والأعياد',
    title_en: 'Sterling Bishts',
    title_ar: 'بشوت زري الفضة',
    cta_primary_en: 'View Occasions',
    cta_primary_ar: 'قطع المناسبات',
    cta_secondary_en: 'Book Fitting',
    cta_secondary_ar: 'حجز جلسة قياس',
    link_primary: '#ready-to-wear',
    link_secondary: '#bespoke-atelier'
  },
  {
    eyebrow_en: 'Private Salon · d3 Dubai',
    eyebrow_ar: 'صالون لُوجَين الخاص · دبي',
    title_en: 'The Custom Atelier',
    title_ar: 'دار لُوجَين للتفصيل',
    cta_primary_en: 'Meet the Artisans',
    cta_primary_ar: 'تعرّفي على الدار',
    cta_secondary_en: 'WhatsApp Stylist',
    cta_secondary_ar: 'استشارة واتساب',
    link_primary: '#the-atelier',
    link_secondary: 'https://wa.me/97142900000'
  }
];

let currentSlide = 0;
const SLIDE_DURATION = 5500;
let slideStartTime = Date.now();
let slideInterval;

function startSlideProgress() {
  clearInterval(slideInterval);
  slideStartTime = Date.now();

  slideInterval = setInterval(() => {
    const elapsed = Date.now() - slideStartTime;
    const pct = Math.min((elapsed / SLIDE_DURATION) * 100, 100);

    const activeFill = document.getElementById(`fill${currentSlide}`);
    if (activeFill) activeFill.style.width = `${pct}%`;

    if (elapsed >= SLIDE_DURATION) {
      goToSlide((currentSlide + 1) % heroSlidesData.length);
    }
  }, 50);
}

function goToSlide(index) {
  if (index === currentSlide) return;

  heroSlidesData.forEach((_, i) => {
    const fill = document.getElementById(`fill${i}`);
    if (fill) fill.style.width = '0%';
  });

  currentSlide = index;

  document.querySelectorAll('.hero-slide').forEach((slide, idx) => {
    slide.classList.toggle('active', idx === currentSlide);
  });

  document.querySelectorAll('.hero-indicator-item').forEach((item, idx) => {
    item.classList.toggle('active', idx === currentSlide);
  });

  _updateHeroText();
  startSlideProgress();
}

function _updateHeroText() {
  const data = heroSlidesData[currentSlide];
  const lang = window.currentLang || 'en';

  const eyebrowEl = document.getElementById('heroEyebrow');
  const headlineEl = document.getElementById('heroHeadline');
  const ctaPrimaryEl = document.getElementById('heroCtaPrimary');
  const ctaSecondaryEl = document.getElementById('heroCtaSecondary');

  if (!headlineEl) return;

  headlineEl.style.opacity = '0';
  headlineEl.style.transform = 'translateY(6px)';
  if (eyebrowEl) eyebrowEl.style.opacity = '0';
  if (ctaPrimaryEl) ctaPrimaryEl.style.opacity = '0';
  if (ctaSecondaryEl) ctaSecondaryEl.style.opacity = '0';

  setTimeout(() => {
    if (eyebrowEl) {
      eyebrowEl.textContent = lang === 'ar' ? data.eyebrow_ar : data.eyebrow_en;
      eyebrowEl.style.opacity = '1';
    }
    headlineEl.textContent = lang === 'ar' ? data.title_ar : data.title_en;
    headlineEl.style.opacity = '1';
    headlineEl.style.transform = 'translateY(0)';

    if (ctaPrimaryEl) {
      ctaPrimaryEl.textContent = lang === 'ar' ? data.cta_primary_ar : data.cta_primary_en;
      ctaPrimaryEl.href = data.link_primary;
      ctaPrimaryEl.style.opacity = '1';
    }
    if (ctaSecondaryEl) {
      ctaSecondaryEl.textContent = lang === 'ar' ? data.cta_secondary_ar : data.cta_secondary_en;
      ctaSecondaryEl.href = data.link_secondary;
      ctaSecondaryEl.style.opacity = '1';
    }
  }, 180);
}

function nextSlide() { goToSlide((currentSlide + 1) % heroSlidesData.length); }
function prevSlide() { goToSlide((currentSlide - 1 + heroSlidesData.length) % heroSlidesData.length); }
function jumpToSlide(index) { goToSlide(index); }

const heroElem = document.getElementById('heroExperience');
if (heroElem) {
  let touchStartX = 0;
  heroElem.addEventListener('touchstart', e => { touchStartX = e.changedTouches[0].screenX; }, { passive: true });
  heroElem.addEventListener('touchend', e => {
    const diff = touchStartX - e.changedTouches[0].screenX;
    if (Math.abs(diff) > 40) {
      (diff > 0) ? nextSlide() : prevSlide();
    }
  }, { passive: true });

  heroElem.addEventListener('mouseenter', () => clearInterval(slideInterval));
  heroElem.addEventListener('mouseleave', () => startSlideProgress());
}

// ─── BILINGUAL LOCALIZATION DICTIONARY ────────────────────
window.currentLang = 'en';

const translations = {
  en: {
    announcement: '✧ Bespoke Couture & Ready-to-Wear · Complimentary UAE Delivery over <strong>AED 250</strong> · Split in 4 with <strong>Tabby</strong>',
    nav_bespoke: 'Bespoke Atelier',
    nav_rtw: 'Ready to Wear',
    nav_silhouettes: 'Silhouettes',
    nav_story: 'The Atelier',
    brand_sub: 'Liquid Silver · <span class="arabic-inline">لُوجَين</span>',
    drawer_address: 'Dubai Design District (d3), UAE',

    pillar_bespoke_tag: 'Private Atelier',
    pillar_bespoke_title: 'Made to Measure',
    pillar_bespoke_desc: 'Bespoke tailoring cut to your exact proportions. Select your silhouette, custom length, sleeve drape, and sterling silver embroidery.',
    pillar_bespoke_btn: 'Commission a Design',

    pillar_rtw_tag: 'Immediate Dispatch',
    pillar_rtw_title: 'Ready to Wear',
    pillar_rtw_desc: 'Limited seasonal capsule releases crafted with our signature fluid Japanese crepes and mulberry silks, available for immediate delivery across the UAE.',
    pillar_rtw_btn: 'Shop Ready Pieces',

    cat_subtitle: 'Curated Silhouettes',
    cat_title: 'Explore Signature Cuts',
    cat_1_title: 'Fluid Abayas',
    cat_1_meta: 'Japanese Crepe & Silver Thread',
    cat_2_title: 'Molten Silks',
    cat_2_meta: 'Pure Mulberry Kaftans',
    cat_3_title: 'Tailored Co-ords',
    cat_3_meta: 'Structured Linen Ensembles',
    cat_4_title: 'Occasion Bishts',
    cat_4_meta: 'Hand-Needled Zari Piping',

    prod_subtitle: 'The Curated Capsule',
    prod_title: 'Recent Atelier Releases',
    prod_view_all: 'Explore Full Collection',

    atelier_eyebrow: 'The Essence of Lujain · لُوجَين',
    atelier_title: 'Woven in <span class="silver-word">Molten Silver</span>',
    atelier_desc: 'Derived from the classical Arabic word for radiant, fluid silver, Lujain was established in Dubai Design District (d3) to reimagine modern modesty. We engineer garments that hold their architecture while floating with effortless grace.',
    atelier_btn_whatsapp: 'WhatsApp VIP Concierge',
    atelier_btn_location: 'Visit d3 Atelier',

    f_desc: 'Dubai Design District (d3), UAE. Bespoke modest couture engineered with fluid silver textures and meticulous tailoring.',
    f_col1: 'Collections',
    f_col2: 'Client Services',
    f_col3: 'The Atelier',
    f_l1: 'Bespoke Abayas',
    f_l2: 'Liquid Silk Kaftans',
    f_l3: 'Tailored Co-ords',
    f_l4: 'Occasion Bishts',
    f_l5: 'Swiss Voile Sheilas',
    f_l6: 'Custom Sizing Consultation',
    f_l7: 'UAE Delivery & Fitting',
    f_l8: 'Doorstep Alterations',
    f_l9: 'Order Status Concierge',
    f_l10: 'Private Salon Bookings',
    f_l11: 'The Origin of Lujain',
    f_l12: 'Fabric & Craftsmanship',
    f_l13: 'Dubai Flagship Salon',
    f_l14: 'Privacy Policy',
    f_l15: 'Terms & Conditions',
    f_copy: '© 2026 LUJAIN Luxury Apparel LLC — Registered in Dubai, UAE 🇦🇪',
    f_vat: 'Prices in AED (د.إ) inclusive of UAE VAT'
  },

  ar: {
    announcement: '✧ خياطة وتفصيل راقٍ وتصاميم جاهزة · توصيل مجاني داخل الإمارات للطلبات فوق <strong>250 درهم</strong> · قسّميها على 4 دفعات مع <strong>تابي</strong>',
    nav_bespoke: 'دار التفصيل',
    nav_rtw: 'التصاميم الجاهزة',
    nav_silhouettes: 'القصّات',
    nav_story: 'الدار وقصتها',
    brand_sub: 'الفضة السائلة · <span class="arabic-inline">لُوجَين</span>',
    drawer_address: 'حي دبي للتصميم (d3)، الإمارات العربية المتحدة',

    pillar_bespoke_tag: 'دار الحِرفة الخاصة',
    pillar_bespoke_title: 'تفصيل حسب مقاسكِ',
    pillar_bespoke_desc: 'خياطة خاصة تُقص بحسب مقاسكِ الدقيق. اختاري طول القطعة، انسياب الأكمام، وتطريزات الفضة الإسترلينية بما يناسب ذوقكِ.',
    pillar_bespoke_btn: 'طلب تصميم خاص',

    pillar_rtw_tag: 'توصيل فوري بالإمارات',
    pillar_rtw_title: 'التصاميم الجاهزة',
    pillar_rtw_desc: 'إصدارات كبسولية محدودة جاهزة للارتداء، مصنوعة من أقمشة الكريب الياباني الفاخر وحرير التوت الطبيعي للتسليم الفوري.',
    pillar_rtw_btn: 'تصفحي القطع الجاهزة',

    cat_subtitle: 'قصّات مميزة',
    cat_title: 'استكشفي تصاميم الدار',
    cat_1_title: 'عبايات انسيابية',
    cat_1_meta: 'كريب ياباني وتطريز فضة',
    cat_2_title: 'حرير سائل',
    cat_2_meta: 'قفاطين حرير التوت الطبيعي',
    cat_3_title: 'أطقم راقية',
    cat_3_meta: 'أطقم كتان مفصّلة',
    cat_4_title: 'بشوت سهرة',
    cat_4_meta: 'تطريز زري فضي يدوي',

    prod_subtitle: 'المجموعة المختارة',
    prod_title: 'أحدث إصدارات الدار',
    prod_view_all: 'مشاهدة التشكيلة الكاملة',

    atelier_eyebrow: 'أصل التسمية · لُوجَين',
    atelier_title: 'منسوجة من <span class="silver-word">الفضة السائلة</span>',
    atelier_desc: 'مستوحاة من كلمة «لُوجَين» في لغة الضاد والتي تعني الفضة النقية اللامعة. تأسست الدار في حي دبي للتصميم (d3) لتقدم مفهوماً راقياً للأناقة المحتشمة، حيث تجتمع أصالة الحِرفة مع خفة الأقمشة الفضية.',
    atelier_btn_whatsapp: 'محادثة خاصة عبر واتساب',
    atelier_btn_location: 'زيارة صالون d3 دبي',

    f_desc: 'حي دبي للتصميم (d3)، الإمارات. أزياء راقية ومحتشمة تُصنع بأقمشة فضية انسيابية وحياكة فائقة الدقة.',
    f_col1: 'التشكيلات',
    f_col2: 'خدمة العملاء',
    f_col3: 'دار لُوجَين',
    f_l1: 'عبايات تفصيل خاص',
    f_l2: 'قفاطين الحرير السائل',
    f_l3: 'أطقم وتنانير أنيقة',
    f_l4: 'بشوت المناسبات والأعياد',
    f_l5: 'شيلات شاش سويسري',
    f_l6: 'دليل أخذ المقاسات بدقة',
    f_l7: 'مواعيد التوصيل والقياس',
    f_l8: 'خدمة التعديل المنزلي',
    f_l9: 'متابعة حالة طلبكِ',
    f_l10: 'حجز موعد بالصالون الخاص',
    f_l11: 'قصة معنى اسم لُوجَين',
    f_l12: 'الأقمشة وجودة الحِرفة',
    f_l13: 'صالون دبي الرئيسي',
    f_l14: 'سياسة الخصوصية',
    f_l15: 'الشروط والأحكام',
    f_copy: '© 2026 شركة لُوجَين للأزياء الفاخرة ذ.م.م — مسجلة في دبي، الإمارات 🇦🇪',
    f_vat: 'جميع الأسعار بالدرهم الإماراتي (د.إ) شاملة ضريبة القيمة المضافة'
  }
};

function switchLanguage(lang, btn) {
  window.currentLang = lang;
  try {
    localStorage.setItem('lujain_lang', lang);
    const raw = localStorage.getItem('lujain_store_v2');
    if (raw) {
      const parsed = JSON.parse(raw);
      parsed.lang = lang;
      localStorage.setItem('lujain_store_v2', JSON.stringify(parsed));
    }
  } catch(e) {}

  document.querySelectorAll('.lang-toggle button').forEach(b => b.classList.remove('active'));
  btn?.classList.add('active');

  const root = document.documentElement;
  root.setAttribute('dir', lang === 'ar' ? 'rtl' : 'ltr');
  root.setAttribute('lang', lang);

  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (translations[lang]?.[key] !== undefined) {
      el.innerHTML = translations[lang][key];
    }
  });

  _updateHeroText();

  showToast(lang === 'ar' ? 'تم التحويل إلى اللغة العربية 🇦🇪' : 'Switched to English');
}

// Auto-init language from localStorage on load
try {
  const savedLang = localStorage.getItem('lujain_lang');
  if (savedLang === 'ar') {
    window.currentLang = 'ar';
    const root = document.documentElement;
    root.setAttribute('dir', 'rtl');
    root.setAttribute('lang', 'ar');
    document.querySelectorAll('.lang-toggle button').forEach(b => {
      b.classList.toggle('active', b.textContent.includes('عر'));
    });
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      if (translations['ar']?.[key] !== undefined) {
        el.innerHTML = translations['ar'][key];
      }
    });
  }
} catch(e) {}

// ─── INTERSECTION OBSERVER FADE-IN ───────────────────────
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.fade-up').forEach(el => observer.observe(el));

// Initialize slideshow
startSlideProgress();
