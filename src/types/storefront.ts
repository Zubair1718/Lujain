export interface GarmentItem {
  id: string;
  slug: string;
  title: { en: string; ar: string };
  category: 'abayas' | 'silks' | 'coords' | 'bishts';
  type: 'bespoke' | 'ready-to-wear';
  priceAED: number;
  fabric: { en: string; ar: string };
  images: {
    primary: string;
    hover: string;
  };
  details: { en: string[]; ar: string[] };
}

export interface HeroSlide {
  id: number;
  eyebrow: { en: string; ar: string };
  title: { en: string; ar: string };
  image: string;
  ctaPrimary: { label: { en: string; ar: string }; href: string };
  ctaSecondary: { label: { en: string; ar: string }; href: string };
}
