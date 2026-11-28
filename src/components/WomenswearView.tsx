"use client";

import { useState, useMemo } from "react";
import { useSearchParams } from "next/navigation";
import { ChevronDown, SlidersHorizontal, X } from "lucide-react";
import {
  COLLECTION_HERO_META,
  Product,
} from "@/data/catalog";
import { useStore } from "./StoreContext";
import SiteHeader from "./SiteHeader";
import CollectionHero from "./CollectionHero";
import ProductCard from "./ProductCard";
import FaqSection from "./FaqSection";
import Footer from "./Footer";
import ArabesquePattern from "./ArabesquePattern";

type SortKey =
  | "created-descending"
  | "manual"
  | "best-selling"
  | "title-ascending"
  | "title-descending"
  | "price-ascending"
  | "price-descending";

const PRICE_RANGES = [
  { id: "under-1000", label: "Under 1,000 AED", min: 0, max: 999 },
  { id: "1000-1300", label: "1,000 – 1,300 AED", min: 1000, max: 1300 },
  { id: "above-1300", label: "Above 1,300 AED", min: 1301, max: 99999 },
];

export default function WomenswearView() {
  const searchParams = useSearchParams();
  const collectionParam = searchParams.get("collection") || "ALL";
  return <WomenswearContent key={collectionParam} collectionParam={collectionParam} />;
}

function WomenswearContent({ collectionParam }: { collectionParam: string }) {
  const { products } = useStore();
  const [noteExpanded, setNoteExpanded] = useState(false);
  const [sortBy, setSortBy] = useState<SortKey>("created-descending");
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);

  // Filter group collapse states (all closed initially on desktop just like Shaira's clean sidebar, or user can expand any!)
  const [openGroups, setOpenGroups] = useState<Record<string, boolean>>({
    category: false,
    color: false,
    price: false,
    size: false,
  });

  // Active filter selections
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [selectedColors, setSelectedColors] = useState<string[]>([]);
  const [selectedPriceIds, setSelectedPriceIds] = useState<string[]>([]);
  const [selectedSizes, setSelectedSizes] = useState<string[]>([]);

  const toggleGroup = (key: string) => {
    setOpenGroups((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const toggleItem = (
    value: string,
    list: string[],
    setter: React.Dispatch<React.SetStateAction<string[]>>
  ) => {
    setter(
      list.includes(value)
        ? list.filter((item) => item !== value)
        : [...list, value]
    );
  };

  const allCategories = useMemo(
    () => Array.from(new Set(products.map((p) => p.category))),
    [products]
  );
  const allColors = useMemo(
    () => Array.from(new Set(products.map((p) => p.color))),
    [products]
  );
  const allSizes = ["S", "M", "L", "XL", "BESPOKE"];

  const filteredProducts = useMemo(() => {
    let items: Product[] = [...products];

    // Top-level collection filter from nav
    if (collectionParam && collectionParam !== "ALL") {
      if (collectionParam === "SALE") {
        items = items.filter((p) => Boolean(p.compareAtAed));
      } else {
        items = items.filter(
          (p) =>
            p.category === collectionParam ||
            p.edits.includes(collectionParam as Product["edits"][number])
        );
      }
    }

    // Sidebar Category filter
    if (selectedCategories.length > 0) {
      items = items.filter((p) => selectedCategories.includes(p.category));
    }

    // Sidebar Color filter
    if (selectedColors.length > 0) {
      items = items.filter((p) => selectedColors.includes(p.color));
    }

    // Sidebar Price filter
    if (selectedPriceIds.length > 0) {
      items = items.filter((p) =>
        selectedPriceIds.some((id) => {
          const range = PRICE_RANGES.find((r) => r.id === id);
          if (!range) return false;
          return p.priceAed >= range.min && p.priceAed <= range.max;
        })
      );
    }

    // Sidebar Size filter
    if (selectedSizes.length > 0) {
      items = items.filter((p) =>
        selectedSizes.some((sz) => p.sizes.includes(sz))
      );
    }

    // Sorting
    items.sort((a, b) => {
      switch (sortBy) {
        case "price-ascending":
          return a.priceAed - b.priceAed;
        case "price-descending":
          return b.priceAed - a.priceAed;
        case "title-ascending":
          return a.title.localeCompare(b.title);
        case "title-descending":
          return b.title.localeCompare(a.title);
        case "best-selling":
          return a.bestsellerRank - b.bestsellerRank;
        case "manual":
          return a.bestsellerRank - b.bestsellerRank;
        case "created-descending":
        default:
          return b.createdOrder - a.createdOrder;
      }
    });

    return items;
  }, [
    collectionParam,
    selectedCategories,
    selectedColors,
    selectedPriceIds,
    selectedSizes,
    sortBy,
  ]);

  const activeFilterCount =
    selectedCategories.length +
    selectedColors.length +
    selectedPriceIds.length +
    selectedSizes.length;

  const clearAllFilters = () => {
    setSelectedCategories([]);
    setSelectedColors([]);
    setSelectedPriceIds([]);
    setSelectedSizes([]);
  };

  const heroMeta =
    COLLECTION_HERO_META[collectionParam] ?? COLLECTION_HERO_META.ALL;

  const renderFilterGroups = () => (
    <div className="divide-y divide-[#e8e8e1]">
      {/* CATEGORY */}
      <div className="py-3">
        <button
          type="button"
          onClick={() => toggleGroup("category")}
          aria-expanded={openGroups.category}
          className="w-full flex items-center justify-between py-2 text-[12px] uppercase tracking-[0.2em] font-medium text-black cursor-pointer"
        >
          <span>CATEGORY</span>
          <ChevronDown
            className={`w-3.5 h-3.5 text-black transition-transform duration-200 ${
              openGroups.category ? "rotate-180" : ""
            }`}
          />
        </button>
        {openGroups.category && (
          <ul className="pt-2 pb-2 space-y-2 text-[13px] text-[#333]">
            {allCategories.map((cat) => {
              const checked = selectedCategories.includes(cat);
              return (
                <li key={cat}>
                  <label className="flex items-center gap-2.5 cursor-pointer hover:text-black">
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() =>
                        toggleItem(cat, selectedCategories, setSelectedCategories)
                      }
                      className="w-3.5 h-3.5 accent-black rounded-none cursor-pointer"
                    />
                    <span>{cat}</span>
                  </label>
                </li>
              );
            })}
          </ul>
        )}
      </div>

      {/* COLOR */}
      <div className="py-3">
        <button
          type="button"
          onClick={() => toggleGroup("color")}
          aria-expanded={openGroups.color}
          className="w-full flex items-center justify-between py-2 text-[12px] uppercase tracking-[0.2em] font-medium text-black cursor-pointer"
        >
          <span>COLOR</span>
          <ChevronDown
            className={`w-3.5 h-3.5 text-black transition-transform duration-200 ${
              openGroups.color ? "rotate-180" : ""
            }`}
          />
        </button>
        {openGroups.color && (
          <ul className="pt-2 pb-2 space-y-2 text-[13px] text-[#333]">
            {allColors.map((col) => {
              const checked = selectedColors.includes(col);
              return (
                <li key={col}>
                  <label className="flex items-center gap-2.5 cursor-pointer hover:text-black">
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() =>
                        toggleItem(col, selectedColors, setSelectedColors)
                      }
                      className="w-3.5 h-3.5 accent-black rounded-none cursor-pointer"
                    />
                    <span>{col}</span>
                  </label>
                </li>
              );
            })}
          </ul>
        )}
      </div>

      {/* PRICE */}
      <div className="py-3">
        <button
          type="button"
          onClick={() => toggleGroup("price")}
          aria-expanded={openGroups.price}
          className="w-full flex items-center justify-between py-2 text-[12px] uppercase tracking-[0.2em] font-medium text-black cursor-pointer"
        >
          <span>PRICE</span>
          <ChevronDown
            className={`w-3.5 h-3.5 text-black transition-transform duration-200 ${
              openGroups.price ? "rotate-180" : ""
            }`}
          />
        </button>
        {openGroups.price && (
          <ul className="pt-2 pb-2 space-y-2 text-[13px] text-[#333]">
            {PRICE_RANGES.map((range) => {
              const checked = selectedPriceIds.includes(range.id);
              return (
                <li key={range.id}>
                  <label className="flex items-center gap-2.5 cursor-pointer hover:text-black">
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() =>
                        toggleItem(range.id, selectedPriceIds, setSelectedPriceIds)
                      }
                      className="w-3.5 h-3.5 accent-black rounded-none cursor-pointer"
                    />
                    <span>{range.label}</span>
                  </label>
                </li>
              );
            })}
          </ul>
        )}
      </div>

      {/* SIZE */}
      <div className="py-3">
        <button
          type="button"
          onClick={() => toggleGroup("size")}
          aria-expanded={openGroups.size}
          className="w-full flex items-center justify-between py-2 text-[12px] uppercase tracking-[0.2em] font-medium text-black cursor-pointer"
        >
          <span>SIZE</span>
          <ChevronDown
            className={`w-3.5 h-3.5 text-black transition-transform duration-200 ${
              openGroups.size ? "rotate-180" : ""
            }`}
          />
        </button>
        {openGroups.size && (
          <ul className="pt-2 pb-2 space-y-2 text-[13px] text-[#333]">
            {allSizes.map((sz) => {
              const checked = selectedSizes.includes(sz);
              return (
                <li key={sz}>
                  <label className="flex items-center gap-2.5 cursor-pointer hover:text-black">
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() =>
                        toggleItem(sz, selectedSizes, setSelectedSizes)
                      }
                      className="w-3.5 h-3.5 accent-black rounded-none cursor-pointer"
                    />
                    <span>{sz}</span>
                  </label>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-white text-black flex flex-col">
      <SiteHeader activeCollection={collectionParam} />

      <main className="relative flex-1 overflow-x-clip">
        {/* Collection Hero Banner */}
        <CollectionHero title={heroMeta.title} />

        {/* Subtle Arabesque Corner Ornaments matching Shaira's .body_bg */}
        <div className="relative">
          <ArabesquePattern className="hidden md:block absolute -left-24 top-0 w-[260px] h-[260px] text-black" />
          <ArabesquePattern className="hidden md:block absolute -right-24 top-[420px] w-[260px] h-[260px] text-black" />

          {/* Centered Section Header + Expandable Note (+ / −) */}
          <div className="relative z-10 max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 pt-8 pb-6 text-center">
            <h2 className="text-[22px] sm:text-[26px] font-medium uppercase tracking-[0.12em] text-black mb-3">
              {heroMeta.title}
            </h2>

            <div
              onClick={() => setNoteExpanded((prev) => !prev)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  setNoteExpanded((prev) => !prev);
                }
              }}
              aria-expanded={noteExpanded}
              className="relative max-w-[700px] mx-auto cursor-pointer select-none"
            >
              <p
                className={`text-[14px] sm:text-[15px] text-[#222] leading-[1.6] ${
                  noteExpanded ? "pb-6" : "line-clamp-1 pr-6"
                }`}
              >
                {heroMeta.note}
              </p>
              <span
                aria-hidden="true"
                className={`text-[18px] leading-none text-black ${
                  noteExpanded
                    ? "block text-center -mt-3"
                    : "absolute right-0 bottom-0.5"
                }`}
              >
                {noteExpanded ? "−" : "+"}
              </span>
            </div>
          </div>

          {/* Main Collection Grid Area: Left Sidebar + Right Product Grid */}
          <div className="relative z-10 max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 pt-4 pb-10">
            <div className="flex flex-col md:flex-row gap-8 lg:gap-10 items-start">
              {/* Left Sidebar Filters (Desktop) */}
              <aside
                aria-label="Collection filters"
                className="hidden md:block w-[210px] lg:w-[235px] shrink-0 pt-2"
              >
                {activeFilterCount > 0 && (
                  <div className="mb-4 pb-3 border-b border-[#e8e8e1]">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-[11px] uppercase tracking-[0.16em] text-[#555]">
                        Active ({activeFilterCount})
                      </span>
                      <button
                        type="button"
                        onClick={clearAllFilters}
                        className="text-[11px] underline text-black hover:opacity-65 cursor-pointer"
                      >
                        Clear all
                      </button>
                    </div>
                  </div>
                )}
                {renderFilterGroups()}
              </aside>

              {/* Right Column: Toolbar + 4-Column Product Grid */}
              <div className="flex-1 w-full">
                {/* Top Toolbar: Product Count + Mobile Filter Button + Sort Dropdown */}
                <div className="flex items-center justify-between gap-4 pb-6">
                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() => setMobileFilterOpen(true)}
                      className="md:hidden inline-flex items-center gap-2 border border-[#e8e8e1] px-3.5 py-2 text-[13px] text-black cursor-pointer"
                    >
                      <SlidersHorizontal className="w-3.5 h-3.5" />
                      <span>
                        Filter
                        {activeFilterCount > 0 ? ` (${activeFilterCount})` : ""}
                      </span>
                    </button>

                    <span className="text-[14px] sm:text-[15px] text-black">
                      {filteredProducts.length}{" "}
                      {filteredProducts.length === 1 ? "product" : "products"}
                    </span>
                  </div>

                  <div className="relative">
                    <select
                      value={sortBy}
                      onChange={(e) => setSortBy(e.target.value as SortKey)}
                      aria-label="Sort products"
                      className="appearance-none bg-white border border-[#e8e8e1] text-black text-[13px] sm:text-[14px] pl-3.5 pr-9 py-2.5 min-w-[190px] sm:min-w-[225px] rounded-none focus:outline-none focus:border-black cursor-pointer"
                    >
                      <option value="created-descending">Date, new to old</option>
                      <option value="manual">Featured</option>
                      <option value="best-selling">Best selling</option>
                      <option value="title-ascending">
                        Alphabetically, A-Z
                      </option>
                      <option value="title-descending">
                        Alphabetically, Z-A
                      </option>
                      <option value="price-ascending">
                        Price, low to high
                      </option>
                      <option value="price-descending">
                        Price, high to low
                      </option>
                    </select>
                    <ChevronDown className="w-4 h-4 text-black pointer-events-none absolute right-3 top-1/2 -translate-y-1/2" />
                  </div>
                </div>

                {/* Product Grid */}
                {filteredProducts.length === 0 ? (
                  <div className="py-20 text-center border border-[#e8e8e1]">
                    <p className="text-[15px] text-[#444] mb-4">
                      No pieces match your selected filters.
                    </p>
                    <button
                      type="button"
                      onClick={clearAllFilters}
                      className="px-6 py-2.5 bg-black text-white text-[11px] uppercase tracking-[0.2em] font-semibold cursor-pointer"
                    >
                      RESET FILTERS
                    </button>
                  </div>
                ) : (
                  <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-x-[17px] gap-y-9">
                    {filteredProducts.map((product) => (
                      <ProductCard key={product.slug} product={product} />
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* FAQs Accordion */}
          <FaqSection />
        </div>
      </main>

      <Footer />

      {/* Mobile Filter Drawer */}
      {mobileFilterOpen && (
        <div className="fixed inset-0 z-50 md:hidden flex">
          <div
            className="fixed inset-0 bg-black/45"
            onClick={() => setMobileFilterOpen(false)}
          />
          <div className="relative z-10 w-[85%] max-w-[330px] bg-white h-full flex flex-col justify-between overflow-y-auto">
            <div>
              <div className="flex items-center justify-between px-6 py-4 border-b border-[#e8e8e1]">
                <span className="text-[18px] uppercase tracking-[0.12em] font-medium">
                  Filter
                </span>
                <button
                  type="button"
                  onClick={() => setMobileFilterOpen(false)}
                  className="p-1 cursor-pointer"
                  aria-label="Close filter drawer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="px-6 py-2">{renderFilterGroups()}</div>
            </div>
            <div className="p-6 border-t border-[#e8e8e1] flex gap-3">
              <button
                type="button"
                onClick={clearAllFilters}
                className="flex-1 py-3 border border-black text-[11px] uppercase tracking-[0.18em] font-semibold cursor-pointer"
              >
                CLEAR
              </button>
              <button
                type="button"
                onClick={() => setMobileFilterOpen(false)}
                className="flex-1 py-3 bg-black text-white text-[11px] uppercase tracking-[0.18em] font-semibold cursor-pointer"
              >
                APPLY ({filteredProducts.length})
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
