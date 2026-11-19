/**
 * LOJAIN — Bespoke Modest Atelier
 * Main JavaScript Module
 */

'use strict';

// ─── SCROLL PROGRESS BAR ─────────────────────────────────
const scrollBar = document.getElementById('scrollProgress');
if (scrollBar) {
  window.addEventListener('scroll', () => {
    const totalHeight = document.body.scrollHeight - window.innerHeight;
    const progress = totalHeight > 0 ? window.scrollY / totalHeight : 0;
    scrollBar.style.transform = `scaleX(${progress})`;
  }, { passive: true });
}

// ─── NAV SCROLL SHADOW ────────────────────────────────────
const nav = document.querySelector('.nav');
if (nav) {
  window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 10);
  }, { passive: true });
}

// ─── TOAST SYSTEM ─────────────────────────────────────────
let _toastTimeout;

function showToast(text) {
  const toast = document.getElementById('toastMsg');
  if (!toast) return;
  toast.textContent = text;
  toast.classList.add('show');
  clearTimeout(_toastTimeout);
  _toastTimeout = setTimeout(() => toast.classList.remove('show'), 2800);
}

// ─── MOBILE DRAWER ────────────────────────────────────────
const mobileDrawer = document.getElementById('mobileDrawer');
const hamburgerBtn = document.getElementById('hamburgerBtn');

function openMenu() {
  mobileDrawer?.classList.add('active');
  hamburgerBtn?.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeMenu() {
  mobileDrawer?.classList.remove('active');
  hamburgerBtn?.classList.remove('open');
  document.body.style.overflow = '';
}

function toggleMenu() {
  mobileDrawer?.classList.contains('active') ? closeMenu() : openMenu();
}

// Close drawer on backdrop click
mobileDrawer?.addEventListener('click', (e) => {
  if (e.target === mobileDrawer) closeMenu();
});

// Close drawer on ESC
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeMenu();
});

// ─── CART & WISHLIST ──────────────────────────────────────
let cartCount = 0;

function addToCart(itemName) {
  cartCount++;
  const badge = document.getElementById('cartCountBadge');
  if (badge) {
    badge.textContent = cartCount;
    badge.style.transform = 'scale(1.5)';
    setTimeout(() => { badge.style.transform = 'scale(1)'; }, 240);
  }
  showToast(
    window.currentLang === 'ar'
      ? `تمت إضافة "${itemName}" إلى حقيبتكِ`
      : `${itemName} added to your bag`
  );
}

function toggleWishlist(btn) {
  btn.classList.toggle('active');
  const isSaved = btn.classList.contains('active');
  btn.style.transform = 'scale(1.25)';
  setTimeout(() => { btn.style.transform = ''; }, 220);
  showToast(
    isSaved
      ? (window.currentLang === 'ar' ? 'تم الحفظ في قائمة الرغبات ♥' : 'Saved to your Wishlist ♥')
      : (window.currentLang === 'ar' ? 'تم الحذف من قائمة الرغبات' : 'Removed from Wishlist')
  );
}

function selectSize(btn) {
  btn.closest('.size-drawer-buttons')?.querySelectorAll('.size-pill')
    .forEach(b => b.classList.remove('selected'));
  btn.classList.add('selected');
  showToast(
    window.currentLang === 'ar'
      ? `تم اختيار القياس: ${btn.textContent}`
      : `Custom length "${btn.textContent}" selected`
  );
}

function filterProducts(btn) {
  document.querySelectorAll('.filter-pill').forEach(p => p.classList.remove('active'));
  btn.classList.add('active');
}

// ─── HERO SLIDESHOW ───────────────────────────────────────
const heroSlidesData = [
  {
    eyebrow_en: 'Bespoke Couture · 2026',
    eyebrow_ar: 'تصاميم التفصيل الفاخرة · ٢٠٢٦',
    title_en: 'Liquid Silver',
    title_ar: 'الفضة السائلة',
    cta_en: 'Start Custom Order',
    cta_ar: 'ابدئي طلب التفصيل',
    link: '#new-in'
  },
  {
    eyebrow_en: 'Mulberry Silks · Dubai',
    eyebrow_ar: 'حرير التوت الطبيعي · دبي',
    title_en: 'Fluid Kaftans',
    title_ar: 'قفاطين الحرير السائل',
    cta_en: 'Explore Collection',
    cta_ar: 'استكشفي التشكيلة',
    link: '#new-in'
  },
  {
    eyebrow_en: 'Festive Occasion',
    eyebrow_ar: 'تشكيلة المناسبات الراقية',
    title_en: 'Sterling Bishts',
    title_ar: 'بشوت زري الفضة',
    cta_en: 'Start Custom Order',
    cta_ar: 'ابدئي طلب التفصيل',
    link: '#new-in'
  },
  {
    eyebrow_en: 'Handcrafted to Measure',
    eyebrow_ar: 'حِرفة يدوية حسب مقاسكِ',
    title_en: 'The Custom Atelier',
    title_ar: 'دار لُجَيْن للتفصيل',
    cta_en: 'Book Private Fitting',
    cta_ar: 'احجزي تفصيلكِ الخاص',
    link: '#about'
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

    if (elapsed >= SLIDE_DURATION) goToSlide((currentSlide + 1) % heroSlidesData.length);
  }, 50);
}

function goToSlide(index) {
  if (index === currentSlide) return;

  // Reset fills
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
  const ctaEl = document.getElementById('heroCta');

  if (!headlineEl) return;

  headlineEl.style.opacity = '0';
  headlineEl.style.transform = 'translateY(8px)';
  if (eyebrowEl) eyebrowEl.style.opacity = '0';
  if (ctaEl) ctaEl.style.opacity = '0';

  setTimeout(() => {
    if (eyebrowEl) {
      eyebrowEl.textContent = lang === 'ar' ? data.eyebrow_ar : data.eyebrow_en;
      eyebrowEl.style.opacity = '1';
    }
    headlineEl.textContent = lang === 'ar' ? data.title_ar : data.title_en;
    headlineEl.style.opacity = '1';
    headlineEl.style.transform = 'translateY(0)';
    if (ctaEl) {
      ctaEl.textContent = lang === 'ar' ? data.cta_ar : data.cta_en;
      ctaEl.href = data.link;
      ctaEl.style.opacity = '1';
    }
  }, 180);
}

function nextSlide() { goToSlide((currentSlide + 1) % heroSlidesData.length); }
function prevSlide() { goToSlide((currentSlide - 1 + heroSlidesData.length) % heroSlidesData.length); }
function jumpToSlide(index) { goToSlide(index); }

// Touch swipe support
const heroElem = document.getElementById('heroExperience');
if (heroElem) {
  let touchStartX = 0;
  heroElem.addEventListener('touchstart', e => { touchStartX = e.changedTouches[0].screenX; }, { passive: true });
  heroElem.addEventListener('touchend', e => {
    const diff = touchStartX - e.changedTouches[0].screenX;
    if (Math.abs(diff) > 45) {
      (diff > 0) ? nextSlide() : prevSlide();
    }
  }, { passive: true });
}

// Pause on hover
heroElem?.addEventListener('mouseenter', () => clearInterval(slideInterval));
heroElem?.addEventListener('mouseleave', () => startSlideProgress());

// ─── LOCALIZATION ─────────────────────────────────────────
window.currentLang = 'en';

const translations = {
  en: {
    announcement: '✧ Made-to-Measure Couture & Custom Tailoring · Free Delivery across UAE over <strong>AED 250</strong> · Pay in 4 with <strong>Tabby</strong>',
    nav_new: 'New Arrivals',
    nav_collections: 'Collections',
    nav_process: 'Our Process',
    nav_atelier: 'The Atelier',
    brand_sub: 'Liquid Silver · <span class="arabic-inline">لُجَيْن</span>',
    drawer_address: 'Dubai Design District (d3), UAE',

    hero_eyebrow_0: 'Bespoke Couture · 2026',
    hero_title_0: 'Liquid Silver',
    hero_btn_0: 'Start Custom Order',

    hero_tab_0: 'Abayas',
    hero_tab_1: 'Silks',
    hero_tab_2: 'Bishts',
    hero_tab_3: 'Atelier',

    cat_subtitle: 'Tailored Collections',
    cat_title: 'Explore Custom Silhouettes',
    cat_1_title: 'Bespoke Abayas',
    cat_1_meta: 'Custom Length & Cut',
    cat_2_title: 'Liquid Silks',
    cat_2_meta: 'Mulberry Silk Drape',
    cat_3_title: 'Tailored Co-ords',
    cat_3_meta: 'Personalized Inseam',
    cat_4_title: 'Festive Bishts',
    cat_4_meta: 'Zari Hand Needlework',

    prod_subtitle: 'Handcrafted Made-to-Measure',
    prod_title: 'New Custom Arrivals',
    filter_all: 'All',
    filter_abayas: 'Abayas',
    filter_silks: 'Silks',
    filter_coords: 'Co-ords',
    filter_bisht: 'Bishts',
    size_label: 'Select Custom Length',

    story_eyebrow: 'The Origin · لُجَيْن',
    story_title: 'Woven in <span class="silver-word">Molten Silver</span>',
    story_desc: 'Derived from the classical Arabic word for luminous, pure silver, Lojain was founded to offer Emirati women a modern sanctuary of modesty. Each design embodies lightness, movement, and a discreet metallic sheen inspired by Dubai\'s skyline at dusk.',
    story_btn: 'Explore Custom Capsule',
    story_btn2: 'Book a Fitting',
    story_stat1: '500+',
    story_stat1_label: 'Pieces Crafted',
    story_stat2: '8+',
    story_stat2_label: 'Years in Dubai',
    story_stat3: '100%',
    story_stat3_label: 'Custom Made',

    process_subtitle: 'The Bespoke Journey',
    process_title: 'From Vision to Garment',
    step1_title: 'Consultation',
    step1_desc: 'Share your vision, occasion, and style preferences with our master atelier team.',
    step2_title: 'Custom Measurements',
    step2_desc: 'Precise measurements taken at our Dubai d3 salon or via our at-home concierge.',
    step3_title: 'Handcrafting',
    step3_desc: 'Your garment is handcrafted by our artisans using the finest fabrics and silver threads.',
    step4_title: 'Delivery',
    step4_desc: 'White-glove delivery to your door within the agreed timeline, with complimentary alterations.',

    footer_desc: 'Conceived in Dubai Design District (d3). High-fashion modest wear engineered with fluid silver textures and meticulous tailoring.',
    footer_col1: 'Collections',
    footer_col2: 'Client Concierge',
    footer_col3: 'The Atelier',
    f1: 'Bespoke Abayas',
    f2: 'Liquid Silk Kaftans',
    f3: 'Tailored Co-ords',
    f4: 'Swiss Chiffon Sheilas',
    f5: 'Eid Occasion',
    f6: 'Custom Sizing Guide',
    f7: 'UAE Shipping Timeline',
    f8: 'Doorstep Returns',
    f9: 'Track Custom Order',
    f10: 'WhatsApp VIP Concierge',
    f11: 'The Meaning of Lojain',
    f12: 'Bespoke Process',
    f13: 'Dubai Flagship Salon',
    f14: 'Privacy Policy',
    f15: 'Terms & Conditions',
    footer_copy: '© 2026 LOJAIN Luxury Apparel LLC — Dubai, UAE 🇦🇪',
    footer_vat: 'Prices in AED (د.إ) incl. VAT'
  },

  ar: {
    announcement: '✧ خياطة وتفصيل حسب الطلب والمقاس الشخصي · توصيل مجاني في الإمارات للطلبات فوق <strong>250 درهم</strong> · قسّميها على 4 دفعات مع <strong>تابي</strong>',
    nav_new: 'وصل حديثاً',
    nav_collections: 'التشكيلات',
    nav_process: 'مراحل التفصيل',
    nav_atelier: 'دار التصميم',
    brand_sub: 'الفضة السائلة · <span class="arabic-inline">لُجَيْن</span>',
    drawer_address: 'حي دبي للتصميم (d3)، الإمارات',

    hero_eyebrow_0: 'تصاميم التفصيل الفاخرة · ٢٠٢٦',
    hero_title_0: 'الفضة السائلة',
    hero_btn_0: 'ابدئي طلب التفصيل',

    hero_tab_0: 'عبايات',
    hero_tab_1: 'حرير',
    hero_tab_2: 'بشوت',
    hero_tab_3: 'الدار',

    cat_subtitle: 'تشكيلات حسب المقاس',
    cat_title: 'استكشفي التصاميم القابلة للتفصيل',
    cat_1_title: 'عبايات حسب الطلب',
    cat_1_meta: 'طول وقصّة مخصصة',
    cat_2_title: 'حرير سائل',
    cat_2_meta: 'حرير التوت الطبيعي',
    cat_3_title: 'أطقم أنيقة مخصصة',
    cat_3_meta: 'حياكة بطول الساق المطلوب',
    cat_4_title: 'بشوت للمناسبات',
    cat_4_meta: 'تطريز زري فضي يدوي',

    prod_subtitle: 'حِرفة يدوية حسب مقاسكِ',
    prod_title: 'أحدث القطع للتفصيل',
    filter_all: 'الكل',
    filter_abayas: 'عبايات',
    filter_silks: 'حرير',
    filter_coords: 'أطقم',
    filter_bisht: 'بشوت',
    size_label: 'اختاري الطول المفضل',

    story_eyebrow: 'معنى لُجَيْن · The Origin',
    story_title: 'منسوجة من <span class="silver-word">الفضة السائلة</span>',
    story_desc: 'مستوحاة من كلمة «لُجَيْن» التي تعني الفضة النقية المتلألئة. تأسست الدار لتقدم للمرأة الإماراتية مفهوماً معاصراً للأناقة المحتشمة، حيث تجتمع خفة الأقمشة مع لمعة الفضة الهادئة في سماء دبي.',
    story_btn: 'استكشفي تشكيلة التفصيل',
    story_btn2: 'احجزي جلسة التفصيل',
    story_stat1: '+500',
    story_stat1_label: 'قطعة مفصّلة',
    story_stat2: '+8',
    story_stat2_label: 'سنوات في دبي',
    story_stat3: '100%',
    story_stat3_label: 'تفصيل حسب الطلب',

    process_subtitle: 'رحلة التفصيل الفاخر',
    process_title: 'من الفكرة إلى اللباس',
    step1_title: 'الاستشارة',
    step1_desc: 'شاركيني رؤيتكِ ومناسبتكِ وتفضيلاتكِ مع فريق الدار.',
    step2_title: 'أخذ المقاسات',
    step2_desc: 'مقاسات دقيقة في صالوننا بحي دبي للتصميم أو عبر خدمة التوصيل المنزلي.',
    step3_title: 'الحياكة اليدوية',
    step3_desc: 'تُصنع قطعتكِ على يد حِرفيّينا بأرقى الأقمشة وخيوط الفضة.',
    step4_title: 'التسليم',
    step4_desc: 'توصيل فاخر لبابكِ في الموعد المحدد، مع تعديلات مجانية.',

    footer_desc: 'انطلقت الدار من حي دبي للتصميم (d3). أزياء راقية ومحتشمة تُصنع حسب مقاسكِ الدقيق بأقمشة فضية انسيابية.',
    footer_col1: 'التشكيلات',
    footer_col2: 'خدمة العملاء',
    footer_col3: 'دار لُجَيْن',
    f1: 'عبايات مطرزة بالفضة',
    f2: 'قفاطين حرير طبيعي',
    f3: 'أطقم وتنانير مخصصة',
    f4: 'شيلات شيفون سويسرية',
    f5: 'تشكيلة العيد والمناسبات',
    f6: 'دليل أخذ المقاسات بدقة',
    f7: 'مواعيد التوصيل في الإمارات',
    f8: 'طلب استرجاع أو تعديل مقاس',
    f9: 'تتبع طلبكِ المخصص',
    f10: 'خدمة كبار الشخصيات واتساب',
    f11: 'قصة معنى اسم لُجَيْن',
    f12: 'مراحل الحياكة والتفصيل',
    f13: 'صالون دبي الخاص',
    f14: 'سياسة الخصوصية',
    f15: 'الشروط والأحكام',
    footer_copy: '© 2026 شركة لُجَيْن للأزياء الفاخرة ذ.م.م. — دبي، الإمارات 🇦🇪',
    footer_vat: 'جميع الأسعار بالدرهم (د.إ) شاملة ضريبة القيمة المضافة'
  }
};

function switchLanguage(lang, btn) {
  window.currentLang = lang;

  document.querySelectorAll('.lang-toggle button').forEach(b => b.classList.remove('active'));
  btn?.classList.add('active');

  const root = document.documentElement;
  root.setAttribute('dir', lang === 'ar' ? 'rtl' : 'ltr');
  root.setAttribute('lang', lang);

  // Update all i18n elements
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (translations[lang]?.[key] !== undefined) {
      el.innerHTML = translations[lang][key];
    }
  });

  // Update live hero text
  const data = heroSlidesData[currentSlide];
  const eyebrowEl = document.getElementById('heroEyebrow');
  const headlineEl = document.getElementById('heroHeadline');
  const ctaEl = document.getElementById('heroCta');

  if (eyebrowEl) eyebrowEl.textContent = lang === 'ar' ? data.eyebrow_ar : data.eyebrow_en;
  if (headlineEl) headlineEl.textContent = lang === 'ar' ? data.title_ar : data.title_en;
  if (ctaEl) ctaEl.textContent = lang === 'ar' ? data.cta_ar : data.cta_en;

  // Placeholder
  const nlInput = document.getElementById('nlInput');
  if (nlInput) nlInput.placeholder = lang === 'ar' ? 'أدخلي بريدكِ الإلكتروني' : 'Enter your email address';

  showToast(lang === 'ar' ? 'تم التحويل إلى العربية 🇦🇪' : 'Switched to English');
}

// ─── INTERSECTION OBSERVER (fade-in animations) ───────────
const observeOptions = { threshold: 0.12 };
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, observeOptions);

document.querySelectorAll('.fade-up').forEach(el => observer.observe(el));

// ─── INIT ─────────────────────────────────────────────────
startSlideProgress();
