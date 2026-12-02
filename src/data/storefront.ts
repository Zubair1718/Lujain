import { GarmentItem, HeroSlide } from '@/types/storefront';

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 1,
    eyebrow: {
      en: "HAUTE COUTURE BESPOKE ATELIER · DUBAI",
      ar: "دار الخياطة الراقية والتفصيل الخاص · دبي"
    },
    title: {
      en: "THE RADIANCE OF MOLTEN SILVER",
      ar: "سَنَا اللُّجَيْنِ وَأَنَاقَةُ الحَرِير"
    },
    image: "/images/catalog/midnight-bloom-primary.jpg",
    ctaPrimary: {
      label: { en: "EXPLORE BESPOKE", ar: "طلب تفصيل خاص" },
      href: "/bespoke"
    },
    ctaSecondary: {
      label: { en: "SEASON CAPSULE", ar: "مجموعة الموسم" },
      href: "/collections/ready-to-wear"
    }
  },
  {
    id: 2,
    eyebrow: {
      en: "READY TO WEAR · 48H GCC DISPATCH",
      ar: "أزياء جاهزة · شحن سريع خلال 48 ساعة"
    },
    title: {
      en: "TIMELESS GULF MODESTY REIMAGINED",
      ar: "أَصَالَةُ الهُوِيَّةِ الخَلِيجِيَّةِ بِرُؤْيَةٍ مُعَاصِرَة"
    },
    image: "/images/catalog/mustard-kaftan-primary.jpg",
    ctaPrimary: {
      label: { en: "SHOP READY TO WEAR", ar: "تسوق المجموعة الجاهزة" },
      href: "/collections/ready-to-wear"
    },
    ctaSecondary: {
      label: { en: "BOOK ATELIER APPOINTMENT", ar: "حجز موعد في الأتيليه" },
      href: "/concierge"
    }
  },
  {
    id: 3,
    eyebrow: {
      en: "THE WEDDING & CEREMONIAL EDIT",
      ar: "مجموعة الأعراس والمناسبات الكبرى"
    },
    title: {
      en: "HEIRLOOM ZARDOZI & DRAPED CAPES",
      ar: "شَكُّ الزَّرْدُوزِي التُّرَاثِي وَالبُشُوتُ المَلَكِيَّة"
    },
    image: "/images/catalog/green-cape-primary.jpg",
    ctaPrimary: {
      label: { en: "VIEW CEREMONIAL BISHTS", ar: "استعراض البشوت الملكية" },
      href: "/collections/bishts"
    },
    ctaSecondary: {
      label: { en: "WHATSAPP STYLING CONCIERGE", ar: "المساعد الشخصي عبر واتساب" },
      href: "https://wa.me/971501234567"
    }
  }
];

export const GARMENTS: GarmentItem[] = [
  {
    id: "luj-001",
    slug: "midnight-bloom-obsidian-bisht",
    title: {
      en: "Midnight Bloom Hand-Beaded Bisht",
      ar: "بشت بلوم الليلي المشغول يدوياً"
    },
    category: "bishts",
    type: "bespoke",
    priceAED: 1550,
    fabric: {
      en: "Structured Japanese Crepe with Organza Facing",
      ar: "كريب ياباني فاخر مع بطانة أورجانزا حريرية"
    },
    images: {
      primary: "/images/catalog/midnight-bloom-primary.jpg",
      hover: "/images/catalog/midnight-bloom-hover.jpg"
    },
    details: {
      en: [
        "Individually hand-set silver crystal bugle beads and metallic thread placket",
        "Deep side slits engineered for dramatic fluidity and effortless stride",
        "Tailored to exact personal measurements in our Dubai atelier (7-10 days craft)"
      ],
      ar: [
        "تطريز يدوي متقن بكريستال وفصوص فضية مع خيوط معدنية لامعة",
        "فتحات جانبية مصممة بانسيابية تمنح خطواتك فخامة وحرية حركة",
        "تفصيل خاص حسب قياساتك الدقيقة في أتيليه دبي (7-10 أيام عمل)"
      ]
    }
  },
  {
    id: "luj-002",
    slug: "ivory-noor-crepe-jalabiya",
    title: {
      en: "Ivory Noor Crystal & Pearl Jalabiya",
      ar: "جلابية نور العاجية بكريستال واللؤلؤ"
    },
    category: "abayas",
    type: "ready-to-wear",
    priceAED: 1350,
    fabric: {
      en: "Premium Heavy Matte Silk Crepe",
      ar: "كريب حرير غير لامع فائق الجودة والنعومة"
    },
    images: {
      primary: "/images/catalog/ivory-noor-primary.jpg",
      hover: "/images/catalog/ivory-noor-hover.jpg"
    },
    details: {
      en: [
        "Architectural bell-sleeve cuffs detailed with hand-sewn pearl clusters",
        "Concealed front zip closure for clean modesty lines",
        "Immediate dispatch across UAE within 48 hours"
      ],
      ar: [
        "أكمام جرسية ملكية مطرزة بعناقيد اللؤلؤ الطبيعي وخيوط الحرير",
        "سحاب أمامي مخفي يضمن أناقة خطوط القصة واحتشامها",
        "شحن فوري داخل الإمارات خلال 48 ساعة"
      ]
    }
  },
  {
    id: "luj-003",
    slug: "zumurrud-emerald-cape-kaftan",
    title: {
      en: "Zumurrud Emerald Draped Cape Kaftan",
      ar: "قفطان زمرد بكاب منسدل وأوراق الذهب"
    },
    category: "bishts",
    type: "bespoke",
    priceAED: 1480,
    fabric: {
      en: "Pure Mulberry Satin Silk & French Silk Organza",
      ar: "حرير التوت الساتاني الخالص مع كاب أورجانزا فرنسي"
    },
    images: {
      primary: "/images/catalog/green-cape-primary.jpg",
      hover: "/images/catalog/green-cape-hover.jpg"
    },
    details: {
      en: [
        "Two-piece ensemble: inner column gown with detachable scalloped cape",
        "Heirloom antique gold zardozi botanical embroidery framing the neckline",
        "Handmade in the UAE with bespoke hem and sleeve customizations"
      ],
      ar: [
        "طقم من قطعتين: فستان داخلي مستقيم مع كاب علوي منسدل قابل للإزالة",
        "تطريز زردوزي ذهبي عتيق بنقوش نباتية مستوحاة من العمارة الإسلامية",
        "صُنع يدوياً في الإمارات مع إمكانية تعديل الطول والأكمام حسب الطلب"
      ]
    }
  },
  {
    id: "luj-004",
    slug: "alya-powder-blue-organza-jalabiya",
    title: {
      en: "Alya Floral Sheer Organza Jalabiya",
      ar: "جلابية علياء من الأورجانزا الزرقاء المشغولة"
    },
    category: "silks",
    type: "ready-to-wear",
    priceAED: 1250,
    fabric: {
      en: "Printed French Organza with Crepe de Chine Slip",
      ar: "أورجانزا فرنسية مطبوعة مع بطانة كريب دو شين ناعمة"
    },
    images: {
      primary: "/images/catalog/blue-jalabiya-primary.jpg",
      hover: "/images/catalog/blue-jalabiya-hover.jpg"
    },
    details: {
      en: [
        "Silver crystal and pastel beadwork placket on soft powder-blue palette",
        "Includes matching tonal silk crepe inner slip dress",
        "Designed for intimate afternoon receptions and Eid gatherings"
      ],
      ar: [
        "ياقة مطرزة بالخرز الباستيل الفاخر والقطع الكريستالية الفضية",
        "تتضمن فستان بطانة داخلي من كريب الحرير بلون متطابق تماماً",
        "مثالية للاستقبالات العائلية الراقية ومناسبات الأعياد"
      ]
    }
  },
  {
    id: "luj-005",
    slug: "noor-champagne-liquid-silk-kaftan",
    title: {
      en: "Noor Champagne Liquid Silk Kaftan",
      ar: "قفطان نور بلون الشامبانيا والحرير السائل"
    },
    category: "silks",
    type: "ready-to-wear",
    priceAED: 1420,
    fabric: {
      en: "Liquid Silk Crepe with Micro-Pleat Details",
      ar: "كريب الحرير السائل الفاخر مع كسرات دقيقة"
    },
    images: {
      primary: "/images/catalog/noor-champagne-primary.jpg",
      hover: "/images/catalog/noor-champagne-hover.jpg"
    },
    details: {
      en: [
        "Faceted Austrian crystal placement catching soft ambient lighting",
        "Weightless silhouette with dramatic fluid motion when walking",
        "Available in ready sizes 52, 54, 56, 58, 60"
      ],
      ar: [
        "ترصيع بكريستال نمساوي متعدد الأوجه يعكس الإضاءة بنعومة ملكية",
        "قصة انسيابية خفيفة الوزن تمنح حركة حريرية هادئة وفاتنة",
        "متوفر بالمقاسات الجاهزة: 52، 54، 56، 58، 60"
      ]
    }
  },
  {
    id: "luj-006",
    slug: "maha-pistachio-tulle-cape-jalabiya",
    title: {
      en: "Maha Pistachio Pearl & Gold Cape Jalabiya",
      ar: "جلابية مها الفستقية مع كاب التول المشغول"
    },
    category: "silks",
    type: "bespoke",
    priceAED: 1190,
    fabric: {
      en: "Pistachio Twill Silk with Beaded Illusion Tulle",
      ar: "حرير مبرد بلون الفستق مع تول وهمي مطرز"
    },
    images: {
      primary: "/images/catalog/lime-jalabiya-primary.jpg",
      hover: "/images/catalog/lime-jalabiya-hover.jpg"
    },
    details: {
      en: [
        "Delicate floral gold zari vines interwoven with freshwater pearl beads",
        "Draped cape collar framing the shoulders with royal modesty",
        "Made to Measure available via direct concierge consultation"
      ],
      ar: [
        "عروق زري ذهبية ناعمة متداخلة مع حبات اللؤلؤ الطبيعي",
        "كاب كتف منسدل يحدد قوام الكتفين بوقار واحتشام راقٍ",
        "متاح للتفصيل المخصص عبر استشارة مباشرة مع مصممي الأتيليه"
      ]
    }
  },
  {
    id: "luj-007",
    slug: "salma-scalloped-celadon-coord",
    title: {
      en: "Salma Celadon Scalloped Brocade Co-ord",
      ar: "طقم سلمى من البروكار والحرير الزيتوني"
    },
    category: "coords",
    type: "ready-to-wear",
    priceAED: 1150,
    fabric: {
      en: "Botanical Silk Brocade & Matte Japanese Crepe",
      ar: "بروكار حريري بنقوش نباتية وكريب ياباني غير لامع"
    },
    images: {
      primary: "/images/catalog/olive-coord-primary.jpg",
      hover: "/images/catalog/olive-coord-hover.jpg"
    },
    details: {
      en: [
        "Tailored scalloped hemline edged with pearl micro-piping",
        "Relaxed tailored wide-leg silhouette balancing structure and ease",
        "Breathable weave suited for warm GCC climates and evening majlis gatherings"
      ],
      ar: [
        "حواف صدفية متقنة محددة بجدائل اللؤلؤ الدقيقة",
        "قصة متوازنة وعصرية تجمع بين الهيكل المتقن والراحة الفائقة",
        "نسيج خفيف ومثالي لأجواء الخليج والمناسبات المسائية"
      ]
    }
  },
  {
    id: "luj-008",
    slug: "layla-twin-crystal-mauve-bisht",
    title: {
      en: "Layla Twin-Crystal Dusty Mauve Bisht",
      ar: "بشت ليلى بكريستال مزدوج باللون الموف المترب"
    },
    category: "bishts",
    type: "bespoke",
    priceAED: 1390,
    fabric: {
      en: "Heavy Crepe Silk in Dusty Mauve with Organza Cuffs",
      ar: "كريب الحرير الثقيل باللون الموف المترب مع أساور أورجانزا"
    },
    images: {
      primary: "/images/catalog/purple-bisht-primary.jpg",
      hover: "/images/catalog/purple-bisht-hover.jpg"
    },
    details: {
      en: [
        "Bicolor platinum silver and champagne gold crystal embellishments",
        "Elongated silhouette draping gracefully over abayas or evening gowns",
        "Hand-stitched in Ajman & Dubai with 10 days bespoke lead time"
      ],
      ar: [
        "شك كريستالي ثنائي اللون يجمع بين الفضة البلاتينية وذهب الشامبانيا",
        "قصة طولية ملكية تنسدل بنعومة فوق الفساتين والعبايات",
        "حياكة يدوية متقنة في أتيليه الإمارات خلال 10 أيام عمل"
      ]
    }
  },
  {
    id: "luj-009",
    slug: "sorbet-blossom-scalloped-set",
    title: {
      en: "Sorbet Blossom Embroidered Crepe Co-ord",
      ar: "طقم سوربيه بزهور الباستيل والحواف الصدفية"
    },
    category: "coords",
    type: "ready-to-wear",
    priceAED: 1280,
    fabric: {
      en: "Pure Silk Georgette & Crepe de Chine",
      ar: "جورجيت الحرير الطبيعي مع كريب دو شين فاخر"
    },
    images: {
      primary: "/images/catalog/sorbet-set-primary.jpg",
      hover: "/images/catalog/sorbet-set-hover.jpg"
    },
    details: {
      en: [
        "Hand-embroidered floral vignettes along sleeves and front collar",
        "Pastel sorbet peach tone crafted for afternoon tea and celebratory luncheons",
        "Ready to wear with complimentary express delivery across all UAE emirates"
      ],
      ar: [
        "نقوش زهرية مطرزة يدوياً على طول الأكمام والياقة الأمامية",
        "لون مشمشي هادئ (سوربيه) مخصص للمناسبات الراقية وحفلات الشاي",
        "جاهز للارتداء مع شحن سريع ومجاني لكافة إمارات الدولة"
      ]
    }
  },
  {
    id: "luj-010",
    slug: "shams-saffron-gold-organza-kaftan",
    title: {
      en: "Shams Saffron Botanical Organza Kaftan",
      ar: "قفطان شمس الزعفراني بالأورجانزا الذهبية"
    },
    category: "silks",
    type: "ready-to-wear",
    priceAED: 980,
    fabric: {
      en: "Raw Saffron Silk Inner Slip with Crisp Organza Outer",
      ar: "حرير الزعفران الخام مع طبقة أورجانزا نباتية مشغولة"
    },
    images: {
      primary: "/images/catalog/mustard-kaftan-primary.jpg",
      hover: "/images/catalog/mustard-kaftan-hover.jpg"
    },
    details: {
      en: [
        "Luminous gold botanical leaf motif overlay shimmering in natural daylight",
        "Fluid open-front kaftan cut with optional cinching waist sash",
        "Priority 48-hour dispatch from our UAE stock"
      ],
      ar: [
        "زخارف نباتية ذهبية شفافة تعكس بريق أشعة الشمس الطبيعية",
        "قفطان مفتوح من الأمام مع حزام خصر حريري قابل للتعديل",
        "شحن أولوي خلال 48 ساعة من مستودعاتنا في دولة الإمارات"
      ]
    }
  }
];

export const CONCIERGE = {
  brandName: { en: "LUJAIN ATELIER DUBAI", ar: "لُوجَين أتيليه دبي" },
  whatsappNumber: "+971501234567",
  whatsappUrl: "https://wa.me/971501234567",
  email: "concierge@lujaindubai.com",
  address: {
    en: "Building 7, Dubai Design District (d3), Dubai, UAE",
    ar: "المبنى 7، حي دبي للتصميم (d3)، دبي، الإمارات العربية المتحدة"
  }
};
