'use client';

import React, { useEffect, useRef } from 'react';
import { useStore, Language } from './StoreContext';
import { Product } from '@/data/catalog';

const PRODUCT_MAP: Record<
  string,
  { slug: string; title: string; priceAed: number; image: string }
> = {
  'Midnight Bloom Bisht': {
    slug: 'midnight-bloom-obsidian-bisht',
    title: 'Midnight Bloom Hand-Beaded Bisht',
    priceAed: 1550,
    image: '/images/catalog/midnight-bloom-primary.jpg',
  },
  'Ivory Noor Jalabiya': {
    slug: 'ivory-noor-crepe-jalabiya',
    title: 'Ivory Noor Crystal & Pearl Jalabiya',
    priceAed: 1350,
    image: '/images/catalog/ivory-noor-primary.jpg',
  },
  'Zumurrud Emerald Kaftan': {
    slug: 'zumurrud-emerald-cape-kaftan',
    title: 'Zumurrud Emerald Draped Cape Kaftan',
    priceAed: 1480,
    image: '/images/catalog/green-cape-primary.jpg',
  },
  'Alya Powder Blue Jalabiya': {
    slug: 'alya-powder-blue-organza-jalabiya',
    title: 'Alya Floral Sheer Organza Jalabiya',
    priceAed: 1250,
    image: '/images/catalog/blue-jalabiya-primary.jpg',
  },
  'Noor Champagne Kaftan': {
    slug: 'noor-champagne-draped-evening-set',
    title: 'Noor Champagne Liquid Silk Kaftan',
    priceAed: 1420,
    image: '/images/catalog/noor-champagne-primary.jpg',
  },
  'Maha Pistachio Jalabiya': {
    slug: 'maha-pistachio-tulle-cape-jalabiya',
    title: 'Maha Pistachio Pearl & Gold Cape Jalabiya',
    priceAed: 1190,
    image: '/images/catalog/lime-jalabiya-primary.jpg',
  },
  'Salma Celadon Co-ord': {
    slug: 'salma-celadon-crepe-coord-set',
    title: 'Salma Celadon Scalloped Brocade Co-ord',
    priceAed: 1150,
    image: '/images/catalog/olive-coord-primary.jpg',
  },
  'Layla Mauve Bisht': {
    slug: 'layla-dusty-mauve-crystal-bisht',
    title: 'Layla Twin-Crystal Dusty Mauve Bisht',
    priceAed: 1390,
    image: '/images/catalog/purple-bisht-primary.jpg',
  },
};

const HERO_SLIDES_DATA = [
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
    link_secondary: '#bespoke-atelier',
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
    link_secondary: '#bespoke-atelier',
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
    link_secondary: '#bespoke-atelier',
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
    link_secondary: 'https://wa.me/97142900000',
  },
];

const TRANSLATIONS: Record<Language, Record<string, string>> = {
  en: {
    announcement:
      'Bespoke Couture & Ready-to-Wear · Complimentary UAE Delivery over <strong>AED 250</strong> · Split in 4 with <strong>Tabby</strong>',
    nav_collections: 'Collections',
    nav_bespoke: 'Bespoke Atelier',
    nav_rtw: 'Ready to Wear',
    nav_contact: 'Contact',
    nav_silhouettes: 'Silhouettes',
    nav_story: 'The Atelier',
    brand_sub: 'Liquid Silver · <span class="arabic-inline">لُوجَين</span>',
    drawer_all: 'All Collections',
    drawer_jalabiyas: '— Jalabiyas',
    drawer_kaftans: '— Moroccan Kaftans',
    drawer_capes: '— Cape Sets',
    drawer_address: 'Dubai Design District (d3), UAE',
    drawer_concierge: 'Concierge: +971 4 290 0000',
    dd_all: 'All Creations',
    dd_jalabiyas: 'Bespoke Jalabiyas',
    dd_kaftans: 'Moroccan Kaftans',
    dd_capes: 'Silk Cape Sets',
    dd_gowns: 'Evening Gowns',
    hero_eyebrow_0: 'Bespoke Atelier · Dubai d3',
    hero_title_0: 'Liquid Silver',
    hero_cta1_0: 'Ready to Wear',
    hero_cta2_0: 'Bespoke Order',
    hero_ind_0: 'Bespoke',
    hero_ind_1: 'Silks',
    hero_ind_2: 'Ceremonial',
    hero_ind_3: 'Capsule',
    badge_bespoke: 'Bespoke Order',
    badge_rtw: 'Ready to Wear',
    p1_tag: 'Japanese Crepe & Crystal Placket',
    p1_name: 'Midnight Bloom Hand-Beaded Bisht',
    p1_price: 'AED 1,550',
    p2_tag: 'Heavy Matte Silk Crepe',
    p2_name: 'Ivory Noor Crystal & Pearl Jalabiya',
    p2_price: 'AED 1,350',
    p3_tag: 'Pure Mulberry Satin & French Organza',
    p3_name: 'Zumurrud Emerald Draped Cape Kaftan',
    p3_price: 'AED 1,480',
    p4_tag: 'Printed French Organza & Silk Slip',
    p4_name: 'Alya Floral Sheer Organza Jalabiya',
    p4_price: 'AED 1,250',
    p5_tag: 'Liquid Silk Crepe & Micro-Pleats',
    p5_name: 'Noor Champagne Liquid Silk Kaftan',
    p5_price: 'AED 1,420',
    p6_tag: 'Pistachio Twill Silk & Fresh Pearls',
    p6_name: 'Maha Pistachio Pearl & Gold Cape Jalabiya',
    p6_price: 'AED 1,190',
    p7_tag: 'Botanical Silk Brocade & Matte Crepe',
    p7_name: 'Salma Celadon Scalloped Brocade Co-ord',
    p7_price: 'AED 1,150',
    p8_tag: 'Heavy Crepe Silk & Organza Cuffs',
    p8_name: 'Layla Twin-Crystal Dusty Mauve Bisht',
    p8_price: 'AED 1,390',
    pillar_bespoke_tag: 'Private Atelier',
    pillar_bespoke_title: 'Made to Measure',
    pillar_bespoke_desc:
      'Bespoke tailoring cut to your exact proportions. Select your silhouette, custom length, sleeve drape, and sterling silver embroidery.',
    pillar_bespoke_btn: 'Commission a Design',
    pillar_rtw_tag: 'Immediate Dispatch',
    pillar_rtw_title: 'Ready to Wear',
    pillar_rtw_desc:
      'Limited seasonal capsule releases crafted with our signature fluid Japanese crepes and mulberry silks, available for immediate delivery across the UAE.',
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
    atelier_desc:
      'Named after the classical Arabic word for pure, radiant silver, Lujain was born in Dubai Design District to craft modest couture that holds its architecture while moving like liquid silk.',
    atelier_btn_origin: 'Discover Our Origin →',
    atelier_btn_location: 'Visit d3 Atelier',
    f_desc:
      'Dubai Design District (d3), UAE. Bespoke modest couture engineered with fluid silver textures and meticulous tailoring.',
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
    f_l12: 'Frequently Asked Questions',
    f_l13: 'Dubai Flagship Salon',
    f_l14: 'Privacy Policy',
    f_l15: 'Terms & Conditions',
    f_copy: '© 2026 LUJAIN Luxury Apparel LLC — Registered in Dubai, UAE 🇦🇪',
    f_vat: 'Prices in AED (د.إ) inclusive of UAE VAT',
  },
  ar: {
    announcement:
      'خياطة وتفصيل راقٍ وتصاميم جاهزة · توصيل مجاني داخل الإمارات للطلبات فوق <strong>250 درهم</strong> · قسّميها على 4 دفعات مع <strong>تابي</strong>',
    nav_collections: 'التشكيلات',
    nav_bespoke: 'دار التفصيل',
    nav_rtw: 'التصاميم الجاهزة',
    nav_contact: 'التواصل',
    nav_silhouettes: 'القصّات',
    nav_story: 'الدار وقصتها',
    brand_sub: 'الفضة السائلة · <span class="arabic-inline">لُوجَين</span>',
    drawer_all: 'جميع التشكيلات',
    drawer_jalabiyas: '— جلابيات',
    drawer_kaftans: '— قفاطين مغربية',
    drawer_capes: '— أطقم كيب',
    drawer_address: 'حي دبي للتصميم (d3)، الإمارات العربية المتحدة',
    drawer_concierge: 'الكونسيرج: 0000 290 4 971+',
    dd_all: 'جميع التصاميم',
    dd_jalabiyas: 'جلابيات مفصلة',
    dd_kaftans: 'قفاطين مغربية',
    dd_capes: 'أطقم كيب حرير',
    dd_gowns: 'فساتين سهرة',
    hero_eyebrow_0: 'دار التفصيل الخاص · حي دبي للتصميم',
    hero_title_0: 'الفضة السائلة',
    hero_cta1_0: 'التصاميم الجاهزة',
    hero_cta2_0: 'طلب تفصيل خاص',
    hero_ind_0: 'تفصيل',
    hero_ind_1: 'حرير',
    hero_ind_2: 'مناسبات',
    hero_ind_3: 'كبسولة',
    badge_bespoke: 'تفصيل خاص',
    badge_rtw: 'جاهز للارتداء',
    p1_tag: 'كريب ياباني وياقة كريستال',
    p1_name: 'بشت ميدنايت بلوم المطرز يدوياً',
    p1_price: '1,550 د.إ',
    p2_tag: 'كريب حرير مطفي فاخر',
    p2_name: 'جلابية نور العاجية بالكريستال واللؤلؤ',
    p2_price: '1,350 د.إ',
    p3_tag: 'ساتان التوت وأورجانزا فرنسية',
    p3_name: 'قفطان زمرد بكيب منسدل',
    p3_price: '1,480 د.إ',
    p4_tag: 'أورجانزا فرنسية مطبعة وبطانة حرير',
    p4_name: 'جلابية علياء من الأورجانزا المشجرة',
    p4_price: '1,250 د.إ',
    p5_tag: 'كريب حرير سائل وطيّات دقيقة',
    p5_name: 'قفطان نور شامبانيا من الحرير السائل',
    p5_price: '1,420 د.إ',
    p6_tag: 'حرير تويل فستقي ولؤلؤ طبيعي',
    p6_name: 'جلابية مها الفستقية باللؤلؤ والذهب',
    p6_price: '1,190 د.إ',
    p7_tag: 'بروكار حرير نباتي وكريب مطفي',
    p7_name: 'طقم سلمى سيلادون من البروكار المطرّز',
    p7_price: '1,150 د.إ',
    p8_tag: 'كريب حرير ثقيل وأكمام أورجانزا',
    p8_name: 'بشت ليلى الموف بالكريستال المزدوج',
    p8_price: '1,390 د.إ',
    pillar_bespoke_tag: 'دار الحِرفة الخاصة',
    pillar_bespoke_title: 'تفصيل حسب مقاسكِ',
    pillar_bespoke_desc:
      'خياطة خاصة تُقص بحسب مقاسكِ الدقيق. اختاري طول القطعة، انسياب الأكمام، وتطريزات الفضة الإسترلينية بما يناسب ذوقكِ.',
    pillar_bespoke_btn: 'طلب تصميم خاص',
    pillar_rtw_tag: 'توصيل فوري بالإمارات',
    pillar_rtw_title: 'التصاميم الجاهزة',
    pillar_rtw_desc:
      'إصدارات كبسولية محدودة جاهزة للارتداء، مصنوعة من أقمشة الكريب الياباني الفاخر وحرير التوت الطبيعي للتسليم الفوري.',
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
    atelier_desc:
      'مستوحاة من كلمة «لُوجَين» التي تعني الفضة النقية اللامعة، تأسست الدار في حي دبي للتصميم لتبتكر أزياء محتشمة تجمع بين البنية المتقنة وانسياب الحرير.',
    atelier_btn_origin: 'اكتشفي قصة الدار ←',
    atelier_btn_location: 'زيارة صالون d3 دبي',
    f_desc:
      'حي دبي للتصميم (d3)، الإمارات. أزياء راقية ومحتشمة تُصنع بأقمشة فضية انسيابية وحياكة فائقة الدقة.',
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
    f_l12: 'الأسئلة الشائعة',
    f_l13: 'صالون دبي الرئيسي',
    f_l14: 'سياسة الخصوصية',
    f_l15: 'الشروط والأحكام',
    f_copy: '© 2026 شركة لُوجَين للأزياء الفاخرة ذ.م.م — مسجلة في دبي، الإمارات 🇦🇪',
    f_vat: 'جميع الأسعار بالدرهم الإماراتي (د.إ) شاملة ضريبة القيمة المضافة',
  },
};

export default function HomeClient({ bodyHtml }: { bodyHtml: string }) {
  const {
    addToCart,
    toggleWishlist,
    setIsCartOpen,
    setIsWishlistOpen,
    cartCount,
    wishlistSlugs,
    lang,
    setLang,
    products,
  } = useStore();

  const storeRef = useRef({
    addToCart,
    toggleWishlist,
    setIsCartOpen,
    setIsWishlistOpen,
    setLang,
    products,
    lang,
  });

  useEffect(() => {
    storeRef.current = {
      addToCart,
      toggleWishlist,
      setIsCartOpen,
      setIsWishlistOpen,
      setLang,
      products,
      lang,
    };
  }, [addToCart, toggleWishlist, setIsCartOpen, setIsWishlistOpen, setLang, products, lang]);

  // Keep homepage header badges, mobile icon visibility & heart buttons synced with StoreContext
  useEffect(() => {
    const cartBadge = document.getElementById('cartCountBadge');
    if (cartBadge) {
      cartBadge.textContent = String(cartCount);
    }
    document.querySelectorAll('.nav-cart-btn').forEach((el) => {
      el.classList.toggle('has-items', cartCount > 0);
    });

    const wishlistBadge = document.getElementById('wishlistCountBadge');
    if (wishlistBadge) {
      wishlistBadge.textContent = String(wishlistSlugs.length);
      wishlistBadge.style.display = wishlistSlugs.length > 0 ? 'flex' : 'none';
    }
    document.querySelectorAll('.nav-wishlist-btn').forEach((el) => {
      el.classList.toggle('has-items', wishlistSlugs.length > 0);
    });

    document.querySelectorAll<HTMLButtonElement>('.wishlist-button').forEach((btn) => {
      const href = btn
        .closest('.product-card')
        ?.querySelector<HTMLAnchorElement>('a.product-frame')
        ?.getAttribute('href');
      const slug = href?.split('/products/')[1];
      if (slug) {
        btn.classList.toggle('active', wishlistSlugs.includes(slug));
      }
    });
  }, [cartCount, wishlistSlugs]);

  // Apply translations whenever lang changes from StoreContext
  useEffect(() => {
    (window as unknown as Record<string, unknown>).currentLang = lang;
    document.querySelectorAll('.lang-toggle button').forEach((b) => {
      const isArBtn = b.textContent?.includes('عر');
      b.classList.toggle('active', lang === 'ar' ? !!isArBtn : !isArBtn);
    });
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (key && TRANSLATIONS[lang]?.[key] !== undefined) {
        el.innerHTML = TRANSLATIONS[lang][key];
      }
    });
  }, [lang]);

  useEffect(() => {
    const win = window as unknown as Record<string, unknown>;
    let toastTimer: ReturnType<typeof setTimeout> | undefined;
    let slideInterval: ReturnType<typeof setInterval> | undefined;
    let heroTextTimer: ReturnType<typeof setTimeout> | undefined;
    let currentSlide = 0;
    const SLIDE_DURATION = 5500;
    let slideStartTime = Date.now();

    const showToast = (text: string) => {
      const toast = document.getElementById('toastMsg');
      if (!toast) return;
      toast.innerHTML = text;
      toast.classList.add('show');
      if (toastTimer) clearTimeout(toastTimer);
      toastTimer = setTimeout(() => toast.classList.remove('show'), 2600);
    };

    // Scroll progress & nav blur
    const scrollBar = document.getElementById('scrollProgress');
    const nav = document.querySelector('.nav');
    const onScroll = () => {
      if (scrollBar) {
        const totalHeight = document.body.scrollHeight - window.innerHeight;
        const progress = totalHeight > 0 ? window.scrollY / totalHeight : 0;
        scrollBar.style.transform = `scaleX(${progress})`;
      }
      if (nav) {
        nav.classList.toggle('scrolled', window.scrollY > 20);
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });

    // Mobile drawer
    const mobileDrawer = document.getElementById('mobileDrawer');
    const hamburgerBtn = document.getElementById('hamburgerBtn');

    const openMenu = () => {
      mobileDrawer?.classList.add('active');
      hamburgerBtn?.classList.add('open');
    };
    const closeMenu = () => {
      mobileDrawer?.classList.remove('active');
      hamburgerBtn?.classList.remove('open');
      document.body.style.overflow = '';
    };
    const toggleMenu = () => {
      if (mobileDrawer?.classList.contains('active')) {
        closeMenu();
      } else {
        openMenu();
      }
    };

    const onDrawerClick = (e: MouseEvent) => {
      if (e.target === mobileDrawer) closeMenu();
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeMenu();
    };
    mobileDrawer?.addEventListener('click', onDrawerClick);
    document.addEventListener('keydown', onKeyDown);

    // Cart & Wishlist integration with StoreContext
    const openCartDrawer = () => storeRef.current.setIsCartOpen(true);
    const closeCartDrawer = () => storeRef.current.setIsCartOpen(false);
    const handleHomepageWishlistClick = () => storeRef.current.setIsWishlistOpen(true);

    const handleAddToCart = (itemName: string) => {
      const mapped = PRODUCT_MAP[itemName];
      const matched = mapped
        ? storeRef.current.products.find((p) => p.slug === mapped.slug)
        : storeRef.current.products.find(
            (p) => p.title.toLowerCase() === itemName.toLowerCase()
          );

      const fallbackProduct: Product = matched ?? {
        slug: mapped?.slug ?? 'midnight-bloom-obsidian-bisht',
        title: mapped?.title ?? itemName,
        subtitle: '',
        category: 'Jalabiyas',
        edits: [],
        color: '',
        colorGroup: 'Purple',
        priceAed: mapped?.priceAed ?? 1200,
        sizes: ['Standard'],
        images: [mapped?.image ?? '/images/catalog/midnight-bloom-primary.jpg'],
        fabric: '',
        embroidery: '',
        silhouette: '',
        dispatch: '',
        description: '',
        bestsellerRank: 99,
        createdOrder: 99,
      };

      storeRef.current.addToCart(fallbackProduct, 'Standard', true);
      const badge = document.getElementById('cartCountBadge');
      if (badge) {
        badge.style.transform = 'scale(1.4)';
        setTimeout(() => {
          badge.style.transform = 'scale(1)';
        }, 220);
      }
    };

    const handleToggleWishlist = (btn: HTMLButtonElement) => {
      const href = btn
        .closest('.product-card')
        ?.querySelector<HTMLAnchorElement>('a.product-frame')
        ?.getAttribute('href');
      const slug = href?.split('/products/')[1];

      if (slug) {
        storeRef.current.toggleWishlist(slug);
      } else {
        btn.classList.toggle('active');
      }

      const willBeSaved = slug ? !btn.classList.contains('active') : btn.classList.contains('active');
      btn.style.transform = 'scale(1.2)';
      setTimeout(() => {
        btn.style.transform = '';
      }, 200);

      const currentLang = storeRef.current.lang;
      showToast(
        willBeSaved
          ? currentLang === 'ar'
            ? 'تم الحفظ في قائمة الرغبات'
            : 'Saved to Wishlist'
          : currentLang === 'ar'
            ? 'تم الحذف من قائمة الرغبات'
            : 'Removed from Wishlist'
      );
    };

    // Hero slideshow controller
    const updateHeroText = () => {
      const data = HERO_SLIDES_DATA[currentSlide];
      const currentLang = (win.currentLang as Language) || storeRef.current.lang || 'en';

      const eyebrowEl = document.getElementById('heroEyebrow');
      const headlineEl = document.getElementById('heroHeadline');
      const ctaPrimaryEl = document.getElementById('heroCtaPrimary') as HTMLAnchorElement | null;
      const ctaSecondaryEl = document.getElementById('heroCtaSecondary') as HTMLAnchorElement | null;

      if (!headlineEl) return;

      headlineEl.style.opacity = '0';
      headlineEl.style.transform = 'translateY(6px)';
      if (eyebrowEl) eyebrowEl.style.opacity = '0';
      if (ctaPrimaryEl) ctaPrimaryEl.style.opacity = '0';
      if (ctaSecondaryEl) ctaSecondaryEl.style.opacity = '0';

      if (heroTextTimer) clearTimeout(heroTextTimer);
      heroTextTimer = setTimeout(() => {
        if (eyebrowEl) {
          eyebrowEl.textContent = currentLang === 'ar' ? data.eyebrow_ar : data.eyebrow_en;
          eyebrowEl.style.opacity = '1';
        }
        headlineEl.textContent = currentLang === 'ar' ? data.title_ar : data.title_en;
        headlineEl.style.opacity = '1';
        headlineEl.style.transform = 'translateY(0)';

        if (ctaPrimaryEl) {
          ctaPrimaryEl.textContent =
            currentLang === 'ar' ? data.cta_primary_ar : data.cta_primary_en;
          ctaPrimaryEl.href = data.link_primary;
          ctaPrimaryEl.style.opacity = '1';
        }
        if (ctaSecondaryEl) {
          ctaSecondaryEl.textContent =
            currentLang === 'ar' ? data.cta_secondary_ar : data.cta_secondary_en;
          ctaSecondaryEl.href = data.link_secondary;
          ctaSecondaryEl.style.opacity = '1';
        }
      }, 180);
    };

    const startSlideProgress = () => {
      if (slideInterval) clearInterval(slideInterval);
      slideStartTime = Date.now();

      slideInterval = setInterval(() => {
        const elapsed = Date.now() - slideStartTime;
        const pct = Math.min((elapsed / SLIDE_DURATION) * 100, 100);

        const activeFill = document.getElementById(`fill${currentSlide}`);
        if (activeFill) activeFill.style.width = `${pct}%`;

        if (elapsed >= SLIDE_DURATION) {
          goToSlide((currentSlide + 1) % HERO_SLIDES_DATA.length);
        }
      }, 50);
    };

    const goToSlide = (index: number) => {
      if (index === currentSlide) return;

      HERO_SLIDES_DATA.forEach((_, i) => {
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

      updateHeroText();
      startSlideProgress();
    };

    const nextSlide = () => goToSlide((currentSlide + 1) % HERO_SLIDES_DATA.length);
    const prevSlide = () =>
      goToSlide((currentSlide - 1 + HERO_SLIDES_DATA.length) % HERO_SLIDES_DATA.length);
    const jumpToSlide = (index: number) => goToSlide(index);

    const heroElem = document.getElementById('heroExperience');
    let touchStartX = 0;
    const onHeroTouchStart = (e: TouchEvent) => {
      touchStartX = e.changedTouches[0].screenX;
    };
    const onHeroTouchEnd = (e: TouchEvent) => {
      const diff = touchStartX - e.changedTouches[0].screenX;
      if (Math.abs(diff) > 40) {
        if (diff > 0) nextSlide();
        else prevSlide();
      }
    };
    const onHeroMouseEnter = () => {
      if (slideInterval) clearInterval(slideInterval);
    };
    const onHeroMouseLeave = () => startSlideProgress();

    if (heroElem) {
      heroElem.addEventListener('touchstart', onHeroTouchStart, { passive: true });
      heroElem.addEventListener('touchend', onHeroTouchEnd, { passive: true });
      heroElem.addEventListener('mouseenter', onHeroMouseEnter);
      heroElem.addEventListener('mouseleave', onHeroMouseLeave);
    }

    // Language switcher
    const switchLanguage = (nextLang: Language, btn?: HTMLElement) => {
      win.currentLang = nextLang;
      storeRef.current.setLang(nextLang);

      document.querySelectorAll('.lang-toggle button').forEach((b) => b.classList.remove('active'));
      btn?.classList.add('active');

      document.querySelectorAll('[data-i18n]').forEach((el) => {
        const key = el.getAttribute('data-i18n');
        if (key && TRANSLATIONS[nextLang]?.[key] !== undefined) {
          el.innerHTML = TRANSLATIONS[nextLang][key];
        }
      });

      updateHeroText();
      showToast(nextLang === 'ar' ? 'تم التحويل إلى اللغة العربية 🇦🇪' : 'Switched to English');
    };

    // Expose globals for inline onclick attributes in static HTML
    win.showToast = showToast;
    win.openMenu = openMenu;
    win.closeMenu = closeMenu;
    win.toggleMenu = toggleMenu;
    win.openCartDrawer = openCartDrawer;
    win.closeCartDrawer = closeCartDrawer;
    win.handleHomepageWishlistClick = handleHomepageWishlistClick;
    win.addToCart = handleAddToCart;
    win.toggleWishlist = handleToggleWishlist;
    win.nextSlide = nextSlide;
    win.prevSlide = prevSlide;
    win.jumpToSlide = jumpToSlide;
    win.switchLanguage = switchLanguage;

    // Fade-up observer
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );
    document.querySelectorAll('.fade-up').forEach((el) => observer.observe(el));

    // Start hero slideshow & sync initial hero text if Arabic
    if (storeRef.current.lang === 'ar') {
      updateHeroText();
    }
    startSlideProgress();

    return () => {
      window.removeEventListener('scroll', onScroll);
      mobileDrawer?.removeEventListener('click', onDrawerClick);
      document.removeEventListener('keydown', onKeyDown);
      if (heroElem) {
        heroElem.removeEventListener('touchstart', onHeroTouchStart);
        heroElem.removeEventListener('touchend', onHeroTouchEnd);
        heroElem.removeEventListener('mouseenter', onHeroMouseEnter);
        heroElem.removeEventListener('mouseleave', onHeroMouseLeave);
      }
      if (slideInterval) clearInterval(slideInterval);
      if (toastTimer) clearTimeout(toastTimer);
      if (heroTextTimer) clearTimeout(heroTextTimer);
      observer.disconnect();
    };
  }, []);

  return (
    <>
      <style>{`
        .fade-up {
          opacity: 0;
          transform: translateY(24px);
          transition: opacity 0.7s cubic-bezier(0.16, 1, 0.3, 1), transform 0.7s cubic-bezier(0.16, 1, 0.3, 1);
        }
        .fade-up.visible {
          opacity: 1;
          transform: translateY(0);
        }
        .arabic-inline {
          font-family: var(--font-amiri), var(--font-tajawal), serif;
        }
        .stagger-1 { transition-delay: 0.08s; }
        .stagger-2 { transition-delay: 0.16s; }
        .stagger-3 { transition-delay: 0.24s; }
        .stagger-4 { transition-delay: 0.32s; }
        .footer-svg-logo { height: 30px; width: auto; display: inline-block; margin-bottom: 12px; }
      `}</style>
      <div suppressHydrationWarning dangerouslySetInnerHTML={{ __html: bodyHtml }} />
    </>
  );
}
