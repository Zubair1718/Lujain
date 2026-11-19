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

export const WHATSAPP_NUMBER = "971501234567";

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export const PRODUCTS: Product[] = [
  {
    slug: "alya-floral-organza-jalabiya-powder-blue",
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
      "/images/collection/blue-silhouette.jpeg",
      "/images/collection/blue-closeup.jpeg",
      "/images/collection/blue-embroidery.jpeg",
    ],
    fabric: "Printed Silk Organza & Crepe Slip",
    embroidery: "Hand-Beaded Silver Bugle Beads, Pastel Sequins & Crystal Trim",
    silhouette: "Belted Flowing A-Line Jalabiya With Bell Sleeves",
    dispatch: "48–72 Hours Dispatch (Ready Wear) · 10 Days (Bespoke)",
    description:
      "Tailored from translucent powder-blue floral organza layered over soft crepe silk, the Alya Jalabiya showcases dense silver and blush-toned beadwork framing the neckline, waist belt, and scalloped cuffs.",
    bestsellerRank: 1,
    createdOrder: 8,
  },
  {
    slug: "zumurrud-emerald-cape-kaftan-green",
    title: "ZUMURRUD EMERALD CAPE KAFTAN - FOREST GREEN",
    subtitle: "Emerald Silk Kaftan With Antique Gold Botanical Embroidery & Sheer Cape",
    category: "Cape Sets",
    edits: ["Couture", "Lujain Classics", "Wedding Edit"],
    color: "Emerald Green",
    colorGroup: "Green",
    priceAed: 1480,
    sizes: ["S", "M", "L", "XL", "BESPOKE"],
    images: [
      "/images/collection/green-closeup.jpeg",
      "/images/collection/green-embroidery.jpeg",
    ],
    fabric: "Pure Emerald Satin Silk & Silk Organza Cape",
    embroidery: "Antique Gold Zardozi, Faceted Crystals & Floral Vine Borders",
    silhouette: "Two-Piece Draped Cape Over Embroidered Column Kaftan",
    dispatch: "Made to Measure · 7–10 Days Atelier Craft",
    description:
      "Regal forest-emerald silk anchored by an ornate cathedral-shaped bodice panel of antique gold threads and crystal leaves, finished with a flowing organza cape edged in scalloped botanical embroidery.",
    bestsellerRank: 2,
    createdOrder: 7,
  },
  {
    slug: "maha-pearl-gold-cape-jalabiya-pistachio",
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
      "/images/collection/lime-silhouette.jpeg",
      "/images/collection/lime-bodice.jpeg",
      "/images/collection/lime-embroidery.jpeg",
    ],
    fabric: "Pistachio Crepe Silk & Embroidered French Tulle",
    embroidery: "Hand-Sewn Gold Dabka, Seed Pearls & Trailing Vine Sequins",
    silhouette: "Full-Length Flowing Cape Jalabiya With Heavily Encrusted Cuffs",
    dispatch: "48–72 Hours Dispatch (Ready Wear) · 10 Days (Bespoke)",
    description:
      "Luminous pastel pistachio silk framed by a sheer tulle cape cascading with delicate gold-leaf vines. The bodice and elongated cuffs are richly encrusted with pearls and champagne crystals.",
    bestsellerRank: 3,
    createdOrder: 6,
  },
  {
    slug: "shams-botanical-organza-kaftan-mustard",
    title: "SHAMS BOTANICAL ORGANZA KAFTAN - SAFFRON GOLD",
    subtitle: "Saffron Silk Kaftan With Silver-Gold Trellis Leaf Organza Overlay",
    category: "Moroccan Kaftans",
    edits: ["Couture", "72 Hours Dispatch", "New Arrivals"],
    color: "Mustard Gold",
    colorGroup: "Yellow",
    priceAed: 980,
    sizes: ["S", "M", "L", "XL", "BESPOKE"],
    images: ["/images/collection/mustard-silhouette.jpeg"],
    fabric: "Saffron Silk Inner & Crisp Silk Organza Overlay",
    embroidery: "Silver & Gold Leaf Trellis Embroidery With Scalloped Hem",
    silhouette: "Floor-Sweeping Open-Front Organza Kaftan",
    dispatch: "Ready to Ship · 72 Hours Dispatch",
    description:
      "Rich saffron-mustard silk illuminated by a sheer architectural organza layer. Hand-embroidered silver and champagne leaf garlands interlock down the front placket for effortless ceremonial poise.",
    bestsellerRank: 4,
    createdOrder: 5,
  },
  {
    slug: "salma-scalloped-brocade-kaftan-olive",
    title: "SALMA SCALLOPED BROCADE KAFTAN - CELADON OLIVE",
    subtitle: "Woven Floral Organza Over Celadon Silk With Pearl Scallop Trim",
    category: "Kaftans",
    edits: ["Pastel Edit", "72 Hours Dispatch", "Lujain Classics"],
    color: "Olive Pastel",
    colorGroup: "Olive",
    priceAed: 1150,
    sizes: ["S", "M", "L", "XL", "BESPOKE"],
    images: [
      "/images/collection/olive-pastel.jpeg",
      "/images/collection/olive-noora.jpeg",
    ],
    fabric: "Floral Jacquard Organza & Celadon Crepe Silk",
    embroidery: "Hand-Finished Pearl Scalloped Placket & Flared Bell Cuffs",
    silhouette: "Fluid Open-Front Kaftan With Flared Emirati Sleeves",
    dispatch: "Ready to Ship · 72 Hours Dispatch",
    description:
      "Soft celadon-olive brocade organza woven with muted gold motifs and lined in pure crepe silk. Signature scalloped edges traced in miniature pearls lend architectural softness to the sleeves and hem.",
    bestsellerRank: 5,
    createdOrder: 4,
  },
  {
    slug: "layla-twin-crystal-cape-kaftan-mauve",
    title: "LAYLA TWIN-CRYSTAL CAPE KAFTAN - DUSTY MAUVE",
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
      "/images/collection/purple-silhouette.jpeg",
      "/images/collection/purple-bodice.jpeg",
      "/images/collection/purple-embroidery.jpeg",
    ],
    fabric: "Dusty Mauve Satin Silk & Illusion Tulle",
    embroidery: "Twin-Tone Gold & Silver Mirror Crystals, Bugle Beads & Sequins",
    silhouette: "Belted Ceremonial Kaftan With Draped Sheer Side Panels",
    dispatch: "48–72 Hours Dispatch (Ready Wear) · 10 Days (Bespoke)",
    description:
      "Designed for evening majlis gatherings and Nikah celebrations, the Layla Kaftan marries dusty-mauve silk with sculptural gold and silver crystal scrollwork along the bodice, belt, and vertical drape.",
    bestsellerRank: 6,
    createdOrder: 3,
  },
  {
    slug: "noora-pearl-scallop-jalabiya-sage",
    title: "NOORA PEARL SCALLOP JALABIYA - SAGE",
    subtitle: "Sage Botanical Jacquard Jalabiya With Pearl-Edged Bell Sleeves",
    category: "Dresses",
    edits: ["Lujain Classics", "72 Hours Dispatch", "Pastel Edit"],
    color: "Olive Pastel",
    colorGroup: "Olive",
    priceAed: 890,
    sizes: ["S", "M", "L", "XL", "BESPOKE"],
    images: [
      "/images/collection/olive-noora.jpeg",
      "/images/collection/olive-pastel.jpeg",
    ],
    fabric: "Sage Jacquard Organza & Matte Silk Lining",
    embroidery: "Tone-on-Tone Threadwork With Freshwater-Tone Pearl Trim",
    silhouette: "Relaxed Ceremonial Jalabiya With Split Scallop Front",
    dispatch: "Ready to Ship · 72 Hours Dispatch",
    description:
      "An understated heritage silhouette cut from dappled sage organza. Hand-stitched pearl borders trace the sculpted front slit and sweeping bell sleeves for daytime receptions and Eid visits.",
    bestsellerRank: 7,
    createdOrder: 2,
  },
  {
    slug: "qamar-royal-bodice-couture-kaftan-pistachio",
    title: "QAMAR ROYAL BODICE COUTURE KAFTAN - PISTACHIO",
    subtitle: "Bridal-Grade Hand-Beaded Bodice Kaftan In Mint Silk & Gold Tulle",
    category: "Evening Gown",
    edits: ["Couture", "Wedding Edit", "Lujain Classics"],
    color: "Pistachio Lime",
    colorGroup: "Lime",
    priceAed: 1650,
    sizes: ["S", "M", "L", "XL", "BESPOKE"],
    images: [
      "/images/collection/lime-bodice.jpeg",
      "/images/collection/lime-embroidery.jpeg",
      "/images/collection/lime-silhouette.jpeg",
    ],
    fabric: "Heirloom Pistachio Silk & French Net Cape",
    embroidery: "Over 90 Hours of Hand-Applied Gold & Silver Crystal Beading",
    silhouette: "Majlis Evening Gown Silhouette With Draped Cape",
    dispatch: "Bespoke Couture · 10–14 Days Atelier Craft",
    description:
      "Our signature couture edition showcasing dense royal paisley and floral hand-embroidery across the chest and cuffs, paired with an airy translucent net overlay that moves with liquid grace.",
    bestsellerRank: 8,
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
    note: "Elevate your wardrobe with Lujain Dubai's curated Gulf couture — bespoke Jalabiyas, Moroccan Kaftans, and embroidered silk Cape Sets handcrafted in the UAE with pearl, crystal, and antique gold zardozi detailing. Available in standard ready-to-wear sizes (S–XL) or tailored to your exact measurements via our Ajman & Dubai atelier.",
  },
  SALE: {
    title: "THE CELEBRATION EDIT · SALE",
    note: "Discover limited-edition seasonal markdowns across our hand-beaded Jalabiyas and Moroccan Kaftans. Each piece retains Lujain Dubai's signature silk linings and artisanal crystal needlework with 48–72 hour UAE dispatch.",
  },
  "New Arrivals": {
    title: "NEW ARRIVALS",
    note: "Introducing the newest silhouettes from Lujain Dubai — sheer printed organzas, twin-crystal mauve capes, and pearl-encrusted pistachio silks crafted for intimate receptions and festive evenings.",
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
    note: "Our most-requested signature silhouettes — timeless Gulf ceremonial designs perfected across seasons for effortless wearability and enduring poise.",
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
