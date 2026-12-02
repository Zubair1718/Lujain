import type { Metadata, Viewport } from "next";
import { Jost, Cormorant_Garamond, El_Messiri, Amiri, Tajawal } from "next/font/google";
import "./globals.css";
import { StoreProvider } from "@/components/StoreContext";
import CartDrawer from "@/components/CartDrawer";
import WishlistDrawer from "@/components/WishlistDrawer";
import FloatingWidgets from "@/components/FloatingWidgets";

const jost = Jost({
  variable: "--font-jost",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

const elMessiri = El_Messiri({
  variable: "--font-el-messiri",
  subsets: ["latin", "arabic"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const amiri = Amiri({
  variable: "--font-amiri",
  subsets: ["arabic", "latin"],
  weight: ["400", "700"],
  display: "swap",
});

const tajawal = Tajawal({
  variable: "--font-tajawal",
  subsets: ["arabic", "latin"],
  weight: ["300", "400", "500", "700"],
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#FFFFFF",
};

export const metadata: Metadata = {
  metadataBase: new URL("https://lujaindubai.com"),
  title: "Luxury Womenswear & Gulf Couture | LUJAIN DUBAI",
  description:
    "Explore Lujain Dubai's handcrafted Gulf womenswear — bespoke Jalabiyas, Moroccan Kaftans, and Silk Cape Sets tailored in the UAE. Ready to wear and made to measure.",
  keywords: [
    "Lujain Dubai",
    "Luxury Womenswear UAE",
    "Handcrafted Jalabiya",
    "Moroccan Kaftans Dubai",
    "Emirati Couture",
    "Bespoke Kaftan UAE",
  ],
  openGraph: {
    title: "Luxury Womenswear & Gulf Couture | LUJAIN DUBAI",
    description:
      "Handcrafted Jalabiyas, Moroccan Kaftans, and Silk Cape Sets tailored in the UAE.",
    url: "https://lujaindubai.com",
    siteName: "Lujain Dubai",
    images: [
      {
        url: "/images/catalog/midnight-bloom-primary.jpg",
        width: 1080,
        height: 1350,
        alt: "Lujain Dubai Couture Collection",
      },
    ],
    locale: "en_AE",
    type: "website",
  },
  icons: {
    icon: [
      { url: "/favicon-32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon-16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon.svg", type: "image/svg+xml" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180" }],
  },
  manifest: "/site.webmanifest",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      data-scroll-behavior="smooth"
      className={`${jost.variable} ${cormorant.variable} ${elMessiri.variable} ${amiri.variable} ${tajawal.variable} h-full antialiased`}
    >
      <body
        suppressHydrationWarning
        className="min-h-full bg-white text-black font-sans selection:bg-black selection:text-white"
      >
        <StoreProvider>
          {children}
          <CartDrawer />
          <WishlistDrawer />
          <FloatingWidgets />
        </StoreProvider>
      </body>
    </html>
  );
}
