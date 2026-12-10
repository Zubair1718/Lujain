export type CurrencyCode = "AED" | "USD" | "SAR" | "QAR" | "GBP" | "PKR";

export interface CurrencyConfig {
  code: CurrencyCode;
  label: string;
  symbol: string;
  rateFromAed: number;
  flag: string;
}

export const CURRENCIES: CurrencyConfig[] = [
  { code: "AED", label: "AED", symbol: "AED ", rateFromAed: 1, flag: "🇦🇪" },
  { code: "SAR", label: "SAR", symbol: "SAR ", rateFromAed: 1.02, flag: "🇸🇦" },
  { code: "QAR", label: "QAR", symbol: "QAR ", rateFromAed: 0.99, flag: "🇶🇦" },
  { code: "USD", label: "USD", symbol: "$", rateFromAed: 0.2723, flag: "🇺🇸" },
  { code: "GBP", label: "GBP", symbol: "£", rateFromAed: 0.215, flag: "🇬🇧" },
  { code: "PKR", label: "PKR", symbol: "Rs.", rateFromAed: 75.8, flag: "🇵🇰" },
];

export function formatPrice(priceAed: number, currency: CurrencyCode): string {
  const cfg = CURRENCIES.find((c) => c.code === currency) ?? CURRENCIES[0];
  const converted = priceAed * cfg.rateFromAed;
  const formatted =
    currency === "USD" || currency === "GBP"
      ? converted.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })
      : Math.round(converted).toLocaleString("en-US");
  return `${cfg.symbol}${formatted}`;
}

export type GarmentCategory =
  | "Jalabiyas"
  | "Moroccan Kaftans"
  | "Cape Sets"
  | "Evening Gown"
  | "Dresses"
  | "Kaftans";

export type GarmentEdit =
  | "New Arrivals"
  | "Couture"
  | "Wedding Edit"
  | "Pastel Edit"
  | "Lujain Classics"
  | "72 Hours Dispatch"
  | "Sale";

export interface Product {
  slug: string;
  title: string;
  subtitle: string;
  category: GarmentCategory;
  edits: GarmentEdit[];
  color: string;
  colorGroup: "Blue" | "Green" | "Lime" | "Yellow" | "Olive" | "Purple";
  priceAed: number;
  compareAtAed?: number;
  saleBadge?: string;
  sizes: string[];
  images: string[];
  fabric: string;
  embroidery: string;
  silhouette: string;
  dispatch: string;
  description: string;
  bestsellerRank: number;
  createdOrder: number;
}

export const WHATSAPP_NUMBER = "971544739261";

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export const PRODUCTS: Product[] = [
  {
    slug: "midnight-bloom-obsidian-bisht",
    title: "MIDNIGHT BLOOM HAND-BEADED BISHT",
    subtitle: "Structured Japanese Crepe With Sterling Silver Crystal Placket",
    category: "Cape Sets",
    edits: ["New Arrivals", "Couture", "Lujain Classics"],
    color: "Obsidian Black",
    colorGroup: "Purple",
    priceAed: 1550,
    sizes: ["S", "M", "L", "XL", "BESPOKE"],
    images: [
      "/images/catalog/midnight-bloom-primary.jpg",
      "/images/catalog/midnight-bloom-hover.jpg",
      "/images/catalog/midnight-bloom-cuffs.jpg",
    ],
    fabric: "Structured Japanese Crepe with Silk Organza Facing",
    embroidery: "Hand-Embroidered Silver Crystal Bugle Beads & Metallic Needlework",
    silhouette: "Dramatic Draped Bisht With Engineered Side Venting",
    dispatch: "48 to 72 Hours Dispatch (Ready Wear) · 10 Days (Bespoke)",
    description:
      "Individually hand-set silver crystal bugle beads trace the placket of this midnight-obsidian silhouette, engineered for effortless drape and fluid Gulf ceremonial movement.",
    bestsellerRank: 1,
    createdOrder: 10,
  },
  {
    slug: "ivory-noor-crepe-jalabiya",
    title: "IVORY NOOR BEADED CREPE JALABIYA",
    subtitle: "Heavy Crepe Jalabiya With Silver Crystal Bodice & Scalloped Trim",
    category: "Jalabiyas",
    edits: ["Wedding Edit", "Couture", "Lujain Classics"],
    color: "Ivory Bone",
    colorGroup: "Yellow",
    priceAed: 1390,
    sizes: ["S", "M", "L", "XL", "BESPOKE"],
    images: [
      "/images/catalog/ivory-noor-primary.jpg",
      "/images/catalog/ivory-noor-hover.jpg",
    ],
    fabric: "Heavy Crepe Silk & Lightweight Chiffon Lining",
    embroidery: "Hand-Strung Pearls, Silver Diamanté & Delicate Scalloped Collar Work",
    silhouette: "Tailored Regal Column Jalabiya With Split Hem",
    dispatch: "48 to 72 Hours Dispatch (Ready Wear) · 10 Days (Bespoke)",
    description:
      "Sculpted from luminous bone-ivory crepe, the Ivory Noor Jalabiya pairs ceremonial restraint with silver crystal embellishment cascading from neckline to cuff.",
    bestsellerRank: 2,
    createdOrder: 9,
  },
  {
    slug: "zumurrud-emerald-cape-kaftan",
    title: "ZUMURRUD EMERALD CAPE KAFTAN - FOREST GREEN",
    subtitle: "Emerald Silk Kaftan With Antique Gold Botanical Embroidery & Sheer Cape",
    category: "Cape Sets",
    edits: ["Couture", "Lujain Classics", "Wedding Edit"],
    color: "Forest Emerald",
    colorGroup: "Green",
    priceAed: 1480,
    sizes: ["S", "M", "L", "XL", "BESPOKE"],
    images: [
      "/images/catalog/green-cape-primary.jpg",
      "/images/catalog/green-cape-hover.jpg",
      "/images/catalog/green-embroidery.jpg",
    ],
    fabric: "Pure Emerald Satin Silk & Silk Organza Cape",
    embroidery: "Antique Gold Zardozi, Faceted Crystals & Floral Vine Borders",
    silhouette: "Two-Piece Draped Cape Over Embroidered Column Kaftan",
    dispatch: "Made to Measure · 7 to 10 Days Atelier Craft",
    description:
      "Regal forest-emerald silk anchored by an ornate cathedral-shaped bodice panel of antique gold threads and crystal leaves, finished with a flowing organza cape edged in scalloped botanical embroidery.",
    bestsellerRank: 3,
    createdOrder: 8,
  },
  {
    slug: "alya-powder-blue-organza-jalabiya",
    title: "ALYA FLORAL ORGANZA JALABIYA - POWDER BLUE",
    subtitle: "Hand-Embroidered Sheer Organza Jalabiya With Silver Crystal Placket",
    category: "Jalabiyas",
    edits: ["New Arrivals", "Pastel Edit", "Sale", "Lujain Classics"],
    color: "Powder Blue",
    colorGroup: "Blue",
    priceAed: 1250,
    compareAtAed: 1560,
    saleBadge: "Save 20% Off",
    sizes: ["S", "M", "L", "XL", "BESPOKE"],
    images: [
      "/images/catalog/blue-jalabiya-primary.jpg",
      "/images/catalog/blue-jalabiya-hover.jpg",
    ],
    fabric: "Printed Silk Organza & Crepe Slip",
    embroidery: "Hand-Beaded Silver Bugle Beads, Pastel Sequins & Crystal Trim",
    silhouette: "Belted Flowing A-Line Jalabiya With Bell Sleeves",
    dispatch: "48 to 72 Hours Dispatch (Ready Wear) · 10 Days (Bespoke)",
    description:
      "Tailored from translucent powder-blue floral organza layered over soft crepe silk, the Alya Jalabiya showcases dense silver and blush-toned beadwork framing the neckline, waist belt, and scalloped cuffs.",
    bestsellerRank: 4,
    createdOrder: 7,
  },
  {
    slug: "noor-champagne-draped-evening-set",
    title: "NOOR CHAMPAGNE DRAPED EVENING SET",
    subtitle: "Champagne Liquid Silk With Sculpted Metallic Crystal Cuffs",
    category: "Evening Gown",
    edits: ["Wedding Edit", "Couture", "New Arrivals"],
    color: "Champagne Gold",
    colorGroup: "Yellow",
    priceAed: 1680,
    sizes: ["S", "M", "L", "XL", "BESPOKE"],
    images: [
      "/images/catalog/noor-champagne-primary.jpg",
      "/images/catalog/noor-champagne-hover.jpg",
    ],
    fabric: "Liquid Silk Twill & Metallic Threaded Chiffon",
    embroidery: "Micro-Crystal Beaded Collar and Asymmetric Shoulder Drape",
    silhouette: "Floor-Length Draped Evening Ensemble",
    dispatch: "Made to Measure · 10 Days Atelier Craft",
    description:
      "A radiant champagne creation designed for gala evenings and formal receptions, flowing with liquid drape and accentuated by shimmering handcrafted cuff embroidery.",
    bestsellerRank: 5,
    createdOrder: 6,
  },
  {
    slug: "maha-pistachio-tulle-cape-jalabiya",
    title: "MAHA PEARL & GOLD CAPE JALABIYA - PISTACHIO",
    subtitle: "Pastel Pistachio Silk Jalabiya With Heirloom Gold & Pearl Tulle Cape",
    category: "Jalabiyas",
    edits: ["New Arrivals", "Wedding Edit", "Pastel Edit", "Sale"],
    color: "Pistachio Lime",
    colorGroup: "Lime",
    priceAed: 1190,
    compareAtAed: 1490,
    saleBadge: "Save 20% Off",
    sizes: ["S", "M", "L", "XL", "BESPOKE"],
    images: [
      "/images/catalog/lime-jalabiya-primary.jpg",
      "/images/catalog/lime-jalabiya-hover.jpg",
    ],
    fabric: "Pistachio Crepe Silk & Embroidered French Tulle",
    embroidery: "Hand-Sewn Gold Dabka, Seed Pearls & Trailing Vine Sequins",
    silhouette: "Full-Length Flowing Cape Jalabiya With Heavily Encrusted Cuffs",
    dispatch: "48 to 72 Hours Dispatch (Ready Wear) · 10 Days (Bespoke)",
    description:
      "Luminous pastel pistachio silk framed by a sheer tulle cape cascading with delicate gold-leaf vines. The bodice and elongated cuffs are richly encrusted with pearls and champagne crystals.",
    bestsellerRank: 6,
    createdOrder: 5,
  },
  {
    slug: "salma-celadon-crepe-coord-set",
    title: "SALMA CELADON SCALLOPED CO-ORD SET",
    subtitle: "Two-Piece Celadon Crepe Ensemble With Micro-Pearl Scalloped Trim",
    category: "Kaftans",
    edits: ["Pastel Edit", "72 Hours Dispatch", "Lujain Classics"],
    color: "Celadon Olive",
    colorGroup: "Olive",
    priceAed: 1150,
    sizes: ["S", "M", "L", "XL", "BESPOKE"],
    images: [
      "/images/catalog/olive-coord-primary.jpg",
      "/images/catalog/olive-coord-hover.jpg",
    ],
    fabric: "Floral Jacquard Organza & Celadon Crepe Silk",
    embroidery: "Hand-Finished Pearl Scalloped Placket & Flared Bell Cuffs",
    silhouette: "Fluid Open-Front Ensemble With Flared Emirati Sleeves",
    dispatch: "Ready to Ship · 72 Hours Dispatch",
    description:
      "Soft celadon-olive brocade organza woven with muted gold motifs and lined in pure crepe silk. Signature scalloped edges traced in miniature pearls lend architectural softness to the sleeves and hem.",
    bestsellerRank: 7,
    createdOrder: 4,
  },
  {
    slug: "layla-dusty-mauve-crystal-bisht",
    title: "LAYLA TWIN-CRYSTAL CAPE BISHT - DUSTY MAUVE",
    subtitle: "Dusty Mauve Satin Silk With Twin-Tone Gold & Silver Crystal Work",
    category: "Moroccan Kaftans",
    edits: ["Wedding Edit", "Couture", "Sale", "New Arrivals"],
    color: "Dusty Mauve",
    colorGroup: "Purple",
    priceAed: 1390,
    compareAtAed: 1880,
    saleBadge: "Save 26% Off",
    sizes: ["S", "M", "L", "XL", "BESPOKE"],
    images: [
      "/images/catalog/purple-bisht-primary.jpg",
      "/images/catalog/purple-bisht-hover.jpg",
    ],
    fabric: "Dusty Mauve Satin Silk & Illusion Tulle",
    embroidery: "Twin-Tone Gold & Silver Mirror Crystals, Bugle Beads & Sequins",
    silhouette: "Belted Ceremonial Kaftan With Draped Sheer Side Panels",
    dispatch: "48 to 72 Hours Dispatch (Ready Wear) · 10 Days (Bespoke)",
    description:
      "Designed for evening majlis gatherings and celebrations, the Layla Bisht marries dusty-mauve silk with sculptural gold and silver crystal scrollwork along the bodice, belt, and vertical drape.",
    bestsellerRank: 8,
    createdOrder: 3,
  },
  {
    slug: "sorbet-blossom-silk-set",
    title: "SORBET BLOSSOM SILK EVENING SET",
    subtitle: "Pastel Blush Silk With Tiered Scalloped Sleeve Architecture",
    category: "Dresses",
    edits: ["Pastel Edit", "New Arrivals", "72 Hours Dispatch"],
    color: "Blush Sorbet",
    colorGroup: "Purple",
    priceAed: 1220,
    sizes: ["S", "M", "L", "XL", "BESPOKE"],
    images: [
      "/images/catalog/sorbet-set-primary.jpg",
      "/images/catalog/sorbet-set-hover.jpg",
    ],
    fabric: "Soft Chiffon Crepe & Silk Habotai Slip",
    embroidery: "Tonal French Knot Embroidery and Seed Pearl Cuff Accents",
    silhouette: "Tiered A-Line Kaftan With Gentle Train",
    dispatch: "Ready to Ship · 72 Hours Dispatch",
    description:
      "Soft sorbet-pink silhouette floating over an inner silk slip. Delicately tiered bell sleeves and pastel needlework offer an airy, contemporary interpretation of classic Gulf eveningwear.",
    bestsellerRank: 9,
    createdOrder: 2,
  },
  {
    slug: "shams-saffron-gold-organza-kaftan",
    title: "SHAMS BOTANICAL ORGANZA KAFTAN - SAFFRON GOLD",
    subtitle: "Saffron Silk Kaftan With Silver-Gold Trellis Leaf Organza Overlay",
    category: "Moroccan Kaftans",
    edits: ["Couture", "72 Hours Dispatch", "New Arrivals"],
    color: "Saffron Gold",
    colorGroup: "Yellow",
    priceAed: 980,
    sizes: ["S", "M", "L", "XL", "BESPOKE"],
    images: [
      "/images/catalog/mustard-kaftan-primary.jpg",
      "/images/catalog/mustard-kaftan-hover.jpg",
    ],
    fabric: "Saffron Silk Inner & Crisp Silk Organza Overlay",
    embroidery: "Silver & Gold Leaf Trellis Embroidery With Scalloped Hem",
    silhouette: "Floor-Sweeping Open-Front Organza Kaftan",
    dispatch: "Ready to Ship · 72 Hours Dispatch",
    description:
      "Rich saffron-mustard silk illuminated by a sheer architectural organza layer. Hand-embroidered silver and champagne leaf garlands interlock down the front placket for effortless ceremonial poise.",
    bestsellerRank: 10,
    createdOrder: 1,
  },
];

export const ANNOUNCEMENTS = [
  "THE CELEBRATION EDIT : COMPLIMENTARY UAE DELIVERY",
  "USE CODE: \"COUTURE 500\" TO AVAIL FLAT AED 500 OFF BESPOKE PIECES",
  "HANDCRAFTED IN THE UAE · READY TO SHIP & MADE TO MEASURE VIA WHATSAPP",
];

export const COLLECTION_HERO_META: Record<
  string,
  { title: string; note: string }
> = {
  ALL: {
    title: "WOMENSWEAR",
    note: "Elevate your wardrobe with Lujain Dubai's curated Gulf couture, bespoke Jalabiyas, Moroccan Kaftans, and embroidered silk Cape Sets handcrafted in the UAE with pearl, crystal, and antique gold zardozi detailing. Available in standard ready-to-wear sizes (S to XL) or tailored to your exact measurements via our Ajman & Dubai atelier.",
  },
  SALE: {
    title: "THE CELEBRATION EDIT · SALE",
    note: "Discover limited-edition seasonal markdowns across our hand-beaded Jalabiyas and Moroccan Kaftans. Each piece retains Lujain Dubai's signature silk linings and artisanal crystal needlework with 48 to 72 hour UAE dispatch.",
  },
  "New Arrivals": {
    title: "NEW ARRIVALS",
    note: "Introducing the newest silhouettes from Lujain Dubai, sheer printed organzas, twin-crystal mauve capes, and pearl-encrusted pistachio silks crafted for intimate receptions and festive evenings.",
  },
  Jalabiyas: {
    title: "JALABIYAS",
    note: "Traditional Emirati grace reimagined with architectural bell sleeves, breathable crepe-silk linings, and heirloom pearl and crystal embroidery along the neckline and cuffs.",
  },
  "Moroccan Kaftans": {
    title: "MOROCCAN KAFTANS",
    note: "Regal two-piece and belted kaftans adorned with antique gold and silver handwork, sculpted to flatter every stature for Eid, weddings, and evening majlis gatherings.",
  },
  Couture: {
    title: "COUTURE",
    note: "Heirloom bespoke garments crafted over 70 to 90 atelier hours per piece. Request custom neckline, sleeve length, or color adjustments directly with our stylists on WhatsApp.",
  },
  "Wedding Edit": {
    title: "WEDDING EDIT",
    note: "Luminous silk gowns, tulle-caped jalabiyas, and hand-crystalized kaftans tailored for brides, mothers of the bride, and cherished wedding guests across the GCC.",
  },
  "Pastel Edit": {
    title: "PASTEL EDIT",
    note: "Soft celadon olive, powder blue, pistachio mint, and dusty mauve palettes crafted from airy French organza and matte crepe silk.",
  },
  "Lujain Classics": {
    title: "LUJAIN CLASSICS",
    note: "Our most-requested signature silhouettes, timeless Gulf ceremonial designs perfected across seasons for effortless wearability and enduring poise.",
  },
  "72 Hours Dispatch": {
    title: "72 HOURS DISPATCH",
    note: "Curated ready-to-wear sizes held in our UAE studio for priority dispatch within 48 to 72 hours across Dubai, Abu Dhabi, Ajman, and GCC destinations.",
  },
  "Cape Sets": {
    title: "CAPE SETS",
    note: "Fluid sheer organza and net capes paired with richly embroidered inner silk dresses for dramatic movement and modest luxury coverage.",
  },
  Kaftans: {
    title: "KAFTANS",
    note: "Fluid open-front and belted kaftans cut from jacquard organza and saffron silk, balancing lightweight drape with luminous handwork.",
  },
};

export const FAQS = [
  {
    q: "What categories of womenswear does Lujain Dubai offer?",
    a: "Lujain Dubai specializes in handcrafted Gulf ceremonial and evening wear, including Emirati Jalabiyas, Moroccan Kaftans, draped Silk Cape Sets, Pastel Organza Dresses, and one-of-a-kind Couture pieces tailored in the UAE.",
  },
  {
    q: "Is Lujain Dubai womenswear available for all body types and custom sizes?",
    a: "Yes. Every piece is offered in standard sizes S through XL as well as full Bespoke / Custom Measure. Select 'BESPOKE' on any product page or tap 'Enquire for Customization' to share your height, bust, waist, and sleeve preferences directly with our atelier on WhatsApp.",
  },
  {
    q: "Does Lujain Dubai ship across the UAE and internationally?",
    a: "We offer complimentary courier delivery across all UAE emirates (Dubai, Abu Dhabi, Sharjah, Ajman, RAK, Fujairah, UAQ) and express international shipping across Saudi Arabia, Qatar, Kuwait, Bahrain, Oman, Europe, and North America.",
  },
  {
    q: "What price range is Lujain Dubai's collection?",
    a: "Ready-to-wear Jalabiyas and seasonal kaftans start from AED 890, while heavily hand-beaded couture and bespoke bridal-grade cape sets range from AED 1,190 to AED 1,650+ depending on embroidery density.",
  },
  {
    q: "How can I order or request customization from Lujain Dubai?",
    a: "You can add any piece directly to your shopping bag and check out seamlessly via our concierge, or click 'Enquire for Customization' on any garment page to connect immediately with our Ajman & Dubai styling team on WhatsApp.",
  },
];
