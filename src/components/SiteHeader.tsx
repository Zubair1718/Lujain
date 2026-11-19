"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import {
  Search,
  Heart,
  User,
  ShoppingBag,
  Menu,
  X,
  ChevronRight,
} from "lucide-react";
import {
  ANNOUNCEMENTS,
  PRODUCTS,
  formatPrice,
  buildWhatsAppUrl,
} from "@/data/catalog";
import { useStore } from "./StoreContext";

function InstagramSvg({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 32 32" fill="currentColor">
      <path d="M16 3.094c4.206 0 4.7.019 6.363.094 1.538.069 2.369.325 2.925.544.738.287 1.262.625 1.813 1.175s.894 1.075 1.175 1.813c.212.556.475 1.387.544 2.925.075 1.662.094 2.156.094 6.363s-.019 4.7-.094 6.363c-.069 1.538-.325 2.369-.544 2.925-.288.738-.625 1.262-1.175 1.813s-1.075.894-1.813 1.175c-.556.212-1.387.475-2.925.544-1.663.075-2.156.094-6.363.094s-4.7-.019-6.363-.094c-1.537-.069-2.369-.325-2.925-.544-.737-.288-1.263-.625-1.813-1.175s-.894-1.075-1.175-1.813c-.212-.556-.475-1.387-.544-2.925-.075-1.663-.094-2.156-.094-6.363s.019-4.7.094-6.363c.069-1.537.325-2.369.544-2.925.287-.737.625-1.263 1.175-1.813s1.075-.894 1.813-1.175c.556-.212 1.388-.475 2.925-.544 1.662-.081 2.156-.094 6.363-.094zm0-2.838c-4.275 0-4.813.019-6.494.094-1.675.075-2.819.344-3.819.731-1.037.4-1.913.944-2.788 1.819S1.486 4.656 1.08 5.688c-.387 1-.656 2.144-.731 3.825-.075 1.675-.094 2.213-.094 6.488s.019 4.813.094 6.494c.075 1.675.344 2.819.731 3.825.4 1.038.944 1.913 1.819 2.788s1.756 1.413 2.788 1.819c1 .387 2.144.656 3.825.731s2.213.094 6.494.094 4.813-.019 6.494-.094c1.675-.075 2.819-.344 3.825-.731 1.038-.4 1.913-.944 2.788-1.819s1.413-1.756 1.819-2.788c.387-1 .656-2.144.731-3.825s.094-2.212.094-6.494-.019-4.813-.094-6.494c-.075-1.675-.344-2.819-.731-3.825-.4-1.038-.944-1.913-1.819-2.788s-1.756-1.413-2.788-1.819c-1-.387-2.144-.656-3.825-.731C20.812.275 20.275.256 16 .256z" />
      <path d="M16 7.912a8.088 8.088 0 0 0 0 16.175c4.463 0 8.087-3.625 8.087-8.088s-3.625-8.088-8.088-8.088zm0 13.338a5.25 5.25 0 1 1 0-10.5 5.25 5.25 0 1 1 0 10.5zM26.294 7.594a1.887 1.887 0 1 1-3.774.002 1.887 1.887 0 0 1 3.774-.003z" />
    </svg>
  );
}

function FacebookSvg({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 32 32" fill="currentColor">
      <path d="M18.56 31.36V17.28h4.48l.64-5.12h-5.12v-3.2c0-1.28.64-2.56 2.56-2.56h2.56V1.28H19.2c-3.84 0-7.04 2.56-7.04 7.04v3.84H7.68v5.12h4.48v14.08h6.4z" />
    </svg>
  );
}

interface NavItem {
  label: string;
  collectionKey: string;
  accentRed?: boolean;
  hasMegaMenu?: boolean;
}

const NAV_ITEMS: NavItem[] = [
  { label: "SALE", collectionKey: "SALE", accentRed: true },
  { label: "NEW ARRIVALS", collectionKey: "New Arrivals" },
  { label: "WOMENSWEAR", collectionKey: "ALL", hasMegaMenu: true },
  { label: "JALABIYAS", collectionKey: "Jalabiyas", accentRed: true },
  { label: "COUTURE", collectionKey: "Couture" },
  { label: "KAFTANS", collectionKey: "Kaftans" },
  { label: "WEDDING EDIT", collectionKey: "Wedding Edit" },
  { label: "LUJAIN CLASSICS", collectionKey: "Lujain Classics" },
  { label: "72 HOURS DISPATCH", collectionKey: "72 Hours Dispatch" },
];

export default function SiteHeader({
  activeCollection = "ALL",
}: {
  activeCollection?: string;
}) {
  const router = useRouter();
  const {
    currency,
    cartCount,
    setIsCartOpen,
    wishlistSlugs,
    setIsWishlistOpen,
    isSearchOpen,
    setIsSearchOpen,
  } = useStore();

  const [announcementIndex, setAnnouncementIndex] = useState(0);
  const [megaMenuOpen, setMegaMenuOpen] = useState(false);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const id = setInterval(() => {
      setAnnouncementIndex((prev) => (prev + 1) % ANNOUNCEMENTS.length);
    }, 4500);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const searchResults = searchQuery.trim()
    ? PRODUCTS.filter(
        (p) =>
          p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          p.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
          p.color.toLowerCase().includes(searchQuery.toLowerCase()) ||
          p.fabric.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : [];

  const goToCollection = (key: string) => {
    setMegaMenuOpen(false);
    setMobileNavOpen(false);
    if (key === "ALL") {
      router.push("/");
    } else {
      router.push(`/?collection=${encodeURIComponent(key)}`);
    }
  };

  return (
    <>
      {/* Top Announcement Bar */}
      <div className="bg-black text-white text-[11px] sm:text-[12px] tracking-[0.2em] uppercase py-2.5 px-4 text-center border-b border-[#e8e8e1]/15">
        <p className="truncate font-medium transition-opacity duration-300">
          {ANNOUNCEMENTS[announcementIndex]}
        </p>
      </div>

      {/* Main Sticky Header */}
      <header
        className={`sticky top-0 z-40 bg-white border-b border-[#e8e8e1] transition-shadow duration-200 ${
          scrolled ? "shadow-[0_2px_12px_rgba(0,0,0,0.06)]" : ""
        }`}
        onMouseLeave={() => setMegaMenuOpen(false)}
      >
        <div className="max-w-[1440px] mx-auto px-4 sm:px-7 lg:px-10">
          {/* Row 1: Left Icons | Centered Brand Wordmark | Right Utility Icons */}
          <div className="flex items-center justify-between h-14 sm:h-16">
            {/* Left: Desktop Social + Search | Mobile Hamburger */}
            <div className="flex items-center gap-3.5 w-[130px] sm:w-[220px]">
              <button
                type="button"
                onClick={() => setMobileNavOpen(true)}
                className="lg:hidden p-1.5 text-black cursor-pointer"
                aria-label="Open menu"
              >
                <Menu className="w-5 h-5 stroke-[1.6]" />
              </button>

              <a
                href="https://instagram.com/lujaindubai"
                target="_blank"
                rel="noopener noreferrer"
                className="hidden sm:inline-flex text-black hover:opacity-65 transition-opacity"
                aria-label="Lujain Dubai on Instagram"
              >
                <InstagramSvg className="w-[15px] h-[15px]" />
              </a>
              <a
                href={buildWhatsAppUrl(
                  "Hello Lujain Dubai, I would like to inquire about your collection."
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="hidden sm:inline-flex text-black hover:opacity-65 transition-opacity"
                aria-label="Lujain Dubai on Facebook / Concierge"
              >
                <FacebookSvg className="w-[15px] h-[15px]" />
              </a>

              <button
                type="button"
                onClick={() => setIsSearchOpen(!isSearchOpen)}
                className="hidden lg:inline-flex p-1 text-black hover:opacity-65 transition-opacity cursor-pointer"
                aria-label="Search store"
              >
                <Search className="w-[19px] h-[19px] stroke-[1.5]" />
              </button>
            </div>

            {/* Center: Brand Wordmark matching Shaira spacing */}
            <Link
              href="/"
              className="flex items-center justify-center gap-2.5 group"
              aria-label="Lujain Dubai Home"
            >
              <span className="relative w-5 h-5 hidden sm:block opacity-90 group-hover:opacity-100 transition-opacity">
                <Image
                  src="/brand/01_Logomark_Master/lujain-symbol-black.svg"
                  alt=""
                  fill
                  className="object-contain"
                />
              </span>
              <span className="text-[22px] sm:text-[26px] font-normal tracking-[0.42em] text-black uppercase pl-[0.42em] leading-none">
                LUJAIN
              </span>
            </Link>

            {/* Right: Wishlist, Bespoke Inquiry, Mobile Search, Cart */}
            <div className="flex items-center justify-end gap-3.5 sm:gap-4 w-[130px] sm:w-[220px]">
              <button
                type="button"
                onClick={() => setIsSearchOpen(!isSearchOpen)}
                className="lg:hidden p-1 text-black hover:opacity-65 transition-opacity cursor-pointer"
                aria-label="Search store"
              >
                <Search className="w-[19px] h-[19px] stroke-[1.5]" />
              </button>

              <button
                type="button"
                onClick={() => setIsWishlistOpen(true)}
                className="relative p-1 text-black hover:opacity-65 transition-opacity cursor-pointer"
                aria-label="Wishlist"
              >
                <Heart className="w-[19px] h-[19px] stroke-[1.5]" />
                {wishlistSlugs.length > 0 && (
                  <span className="absolute -top-0.5 -right-1 w-4 h-4 bg-black text-white text-[9px] font-medium flex items-center justify-center rounded-full">
                    {wishlistSlugs.length}
                  </span>
                )}
              </button>

              <a
                href={buildWhatsAppUrl(
                  "Hello Lujain Dubai, I would like a private styling / bespoke sizing consultation."
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="hidden sm:inline-flex p-1 text-black hover:opacity-65 transition-opacity"
                aria-label="Client Concierge"
                title="Client Concierge via WhatsApp"
              >
                <User className="w-[19px] h-[19px] stroke-[1.5]" />
              </a>

              <button
                type="button"
                onClick={() => setIsCartOpen(true)}
                className="relative p-1 text-black hover:opacity-65 transition-opacity cursor-pointer"
                aria-label="Shopping Bag"
              >
                <ShoppingBag className="w-[19px] h-[19px] stroke-[1.5]" />
                {cartCount > 0 && (
                  <span className="absolute -top-0.5 -right-1 w-4 h-4 bg-black text-white text-[9px] font-medium flex items-center justify-center rounded-full">
                    {cartCount}
                  </span>
                )}
              </button>
            </div>
          </div>

          {/* Row 2: Centered Primary Navigation */}
          <nav
            aria-label="Primary"
            className="hidden lg:flex items-center justify-center gap-6 xl:gap-7 pb-3.5 pt-0.5"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeCollection === item.collectionKey;
              return (
                <div
                  key={item.label}
                  className="relative"
                  onMouseEnter={() => {
                    if (item.hasMegaMenu) setMegaMenuOpen(true);
                    else setMegaMenuOpen(false);
                  }}
                >
                  <button
                    type="button"
                    onClick={() => goToCollection(item.collectionKey)}
                    className={`text-[11.5px] uppercase tracking-[0.2em] font-medium py-1 transition-colors cursor-pointer relative ${
                      item.accentRed
                        ? "text-[#C41E3A] hover:text-[#901228]"
                        : "text-black hover:opacity-65"
                    }`}
                  >
                    {item.label}
                    {isActive && (
                      <span className="absolute left-0 right-0 bottom-0 h-[1.5px] bg-current" />
                    )}
                  </button>
                </div>
              );
            })}
          </nav>
        </div>

        {/* Mega Menu Dropdown (on WOMENSWEAR hover) */}
        {megaMenuOpen && (
          <div
            className="hidden lg:block absolute left-0 right-0 top-full bg-white border-t border-b border-[#e8e8e1] shadow-md z-50"
            onMouseEnter={() => setMegaMenuOpen(true)}
            onMouseLeave={() => setMegaMenuOpen(false)}
          >
            <div className="max-w-[1000px] mx-auto px-8 py-8 grid grid-cols-3 gap-10">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-black mb-3 pb-2 border-b border-[#e8e8e1]">
                  Categories
                </p>
                <ul className="space-y-2 text-[13px] text-[#333]">
                  {[
                    "Moroccan Kaftans",
                    "Jalabiyas",
                    "Cape Sets",
                    "Kaftans",
                    "Evening Gown",
                    "Dresses",
                  ].map((cat) => (
                    <li key={cat}>
                      <button
                        type="button"
                        onClick={() => goToCollection(cat)}
                        className="hover:text-black hover:underline underline-offset-4 cursor-pointer"
                      >
                        {cat}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-black mb-3 pb-2 border-b border-[#e8e8e1]">
                  Edits
                </p>
                <ul className="space-y-2 text-[13px] text-[#333]">
                  {[
                    "Couture",
                    "Pastel Edit",
                    "Wedding Edit",
                    "Lujain Classics",
                    "New Arrivals",
                    "72 Hours Dispatch",
                  ].map((edit) => (
                    <li key={edit}>
                      <button
                        type="button"
                        onClick={() => goToCollection(edit)}
                        className="hover:text-black hover:underline underline-offset-4 cursor-pointer"
                      >
                        {edit}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-black mb-3 pb-2 border-b border-[#e8e8e1]">
                  Occasions
                </p>
                <ul className="space-y-2 text-[13px] text-[#333]">
                  {[
                    { label: "Eid & Ramadan", key: "Jalabiyas" },
                    { label: "Bridal & Nikah", key: "Wedding Edit" },
                    { label: "Evening Majlis", key: "Couture" },
                    { label: "Celebration Sale", key: "SALE" },
                    { label: "All Womenswear", key: "ALL" },
                  ].map((occ) => (
                    <li key={occ.label}>
                      <button
                        type="button"
                        onClick={() => goToCollection(occ.key)}
                        className="hover:text-black hover:underline underline-offset-4 cursor-pointer"
                      >
                        {occ.label}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        )}

        {/* Slide-down Predictive Search Bar */}
        {isSearchOpen && (
          <div className="absolute left-0 right-0 top-full bg-white border-t border-b border-[#e8e8e1] shadow-lg z-50">
            <div className="max-w-[1100px] mx-auto px-4 sm:px-8 py-5">
              <div className="flex items-center gap-3 border-b border-black pb-2">
                <Search className="w-5 h-5 text-black shrink-0" />
                <input
                  type="search"
                  autoFocus
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search Jalabiyas, Kaftans, Emerald, Pastel..."
                  className="w-full text-[15px] text-black placeholder:text-[#777] focus:outline-none bg-transparent"
                />
                <button
                  type="button"
                  onClick={() => {
                    setIsSearchOpen(false);
                    setSearchQuery("");
                  }}
                  className="p-1 text-black hover:opacity-60 cursor-pointer"
                  aria-label="Close search"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {searchQuery.trim() && (
                <div className="pt-5">
                  {searchResults.length === 0 ? (
                    <p className="text-[13px] text-[#666] py-4 text-center">
                      No couture pieces found matching &ldquo;{searchQuery}&rdquo;.
                    </p>
                  ) : (
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 max-h-[380px] overflow-y-auto">
                      {searchResults.map((p) => (
                        <Link
                          key={p.slug}
                          href={`/products/${p.slug}`}
                          onClick={() => {
                            setIsSearchOpen(false);
                            setSearchQuery("");
                          }}
                          className="group block text-center"
                        >
                          <div className="relative aspect-[2/3] bg-[#f7f7f7] overflow-hidden mb-2">
                            <Image
                              src={p.images[0]}
                              alt={p.title}
                              fill
                              sizes="(max-width: 640px) 45vw, 220px"
                              className="object-cover object-top group-hover:scale-105 transition-transform duration-300"
                            />
                          </div>
                          <p className="text-[11px] uppercase tracking-[0.14em] text-black line-clamp-2">
                            {p.title}
                          </p>
                          <p className="text-[12px] text-[#333] mt-0.5">
                            {formatPrice(p.priceAed, currency)}
                          </p>
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        )}
      </header>

      {/* Mobile Navigation Drawer */}
      {mobileNavOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-black/45"
            onClick={() => setMobileNavOpen(false)}
          />
          <div className="relative z-10 w-[84%] max-w-[340px] bg-white h-full flex flex-col justify-between overflow-y-auto">
            <div>
              <div className="flex items-center justify-between px-6 py-4 border-b border-[#e8e8e1]">
                <span className="text-[14px] uppercase tracking-[0.28em] font-medium">
                  LUJAIN DUBAI
                </span>
                <button
                  type="button"
                  onClick={() => setMobileNavOpen(false)}
                  className="p-1 cursor-pointer"
                  aria-label="Close navigation"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <ul className="divide-y divide-[#e8e8e1] px-6 py-2">
                {NAV_ITEMS.map((item) => (
                  <li key={item.label}>
                    <button
                      type="button"
                      onClick={() => goToCollection(item.collectionKey)}
                      className={`w-full flex items-center justify-between py-4 text-[13px] uppercase tracking-[0.18em] cursor-pointer ${
                        item.accentRed ? "text-[#C41E3A] font-medium" : "text-black"
                      }`}
                    >
                      <span>{item.label}</span>
                      <ChevronRight className="w-4 h-4 opacity-50" />
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-6 border-t border-[#e8e8e1] space-y-3 text-[12px] text-[#555]">
              <p className="uppercase tracking-[0.16em] text-black font-medium">
                Ajman & Dubai Atelier
              </p>
              <a
                href={buildWhatsAppUrl("Hello Lujain Dubai, I would like styling assistance.")}
                target="_blank"
                rel="noopener noreferrer"
                className="block w-full py-3 bg-black text-white text-center uppercase tracking-[0.2em] text-[11px] font-semibold"
              >
                WhatsApp Concierge
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
