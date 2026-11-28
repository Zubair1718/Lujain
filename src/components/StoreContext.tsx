"use client";

import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  useSyncExternalStore,
  useCallback,
} from "react";
import { CurrencyCode, Product, PRODUCTS as STATIC_PRODUCTS } from "@/data/catalog";

export type Language = "en" | "ar";

export interface CartItem {
  id: string;
  slug: string;
  title: string;
  size: string;
  priceAed: number;
  image: string;
  quantity: number;
}

interface PersistedState {
  currency: CurrencyCode;
  cartItems: CartItem[];
  wishlistSlugs: string[];
}

const STORAGE_KEY = "lujain_store_v2";
const DEFAULT_PERSISTED: PersistedState = {
  currency: "AED",
  cartItems: [],
  wishlistSlugs: [],
};

let cachedRaw: string | null = null;
let cachedParsed: PersistedState = DEFAULT_PERSISTED;
const listeners = new Set<() => void>();

function emitChange() {
  for (const listener of listeners) listener();
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  const onStorage = (e: StorageEvent) => {
    if (e.key === STORAGE_KEY) listener();
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}

function getSnapshot(): PersistedState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw === cachedRaw) return cachedParsed;
    cachedRaw = raw;
    if (!raw) {
      cachedParsed = DEFAULT_PERSISTED;
      return cachedParsed;
    }
    const parsed = JSON.parse(raw) as Partial<PersistedState>;
    cachedParsed = {
      currency: parsed.currency ?? "AED",
      cartItems: Array.isArray(parsed.cartItems) ? parsed.cartItems : [],
      wishlistSlugs: Array.isArray(parsed.wishlistSlugs)
        ? parsed.wishlistSlugs
        : [],
    };
    return cachedParsed;
  } catch {
    return DEFAULT_PERSISTED;
  }
}

function getServerSnapshot(): PersistedState {
  return DEFAULT_PERSISTED;
}

function writePersisted(next: PersistedState) {
  const raw = JSON.stringify(next);
  cachedRaw = raw;
  cachedParsed = next;
  try {
    window.localStorage.setItem(STORAGE_KEY, raw);
  } catch {
    // ignore quota errors
  }
  emitChange();
}

interface StoreContextValue {
  currency: CurrencyCode;
  setCurrency: (c: CurrencyCode) => void;
  cartItems: CartItem[];
  cartCount: number;
  isCartOpen: boolean;
  setIsCartOpen: (open: boolean) => void;
  addToCart: (product: Product, size: string, openDrawer?: boolean) => void;
  updateQuantity: (id: string, delta: number) => void;
  removeFromCart: (id: string) => void;
  clearCart: () => void;
  wishlistSlugs: string[];
  toggleWishlist: (slug: string) => void;
  isWishlistOpen: boolean;
  setIsWishlistOpen: (open: boolean) => void;
  isSearchOpen: boolean;
  setIsSearchOpen: (open: boolean) => void;
  lang: Language;
  setLang: (lang: Language) => void;
  products: Product[];
  refreshProducts: () => Promise<void>;
}

const StoreContext = createContext<StoreContextValue | null>(null);

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const persisted = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot
  );

  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [products, setProducts] = useState<Product[]>(STATIC_PRODUCTS);

  const refreshProducts = useCallback(async () => {
    try {
      const res = await fetch("/api/products", { cache: "no-store" });
      if (!res.ok) return;
      const json = await res.json();
      if (Array.isArray(json.products) && json.products.length > 0) {
        setProducts(json.products);
      }
    } catch {
      // keep static fallback on transient network error
    }
  }, []);

  useEffect(() => {
    refreshProducts();
  }, [refreshProducts]);

  const setCurrency = useCallback((c: CurrencyCode) => {
    const curr = getSnapshot();
    writePersisted({ ...curr, currency: c });
  }, []);

  const addToCart = useCallback(
    (product: Product, size: string, openDrawer = true) => {
      const curr = getSnapshot();
      const existing = curr.cartItems.find(
        (i) => i.slug === product.slug && i.size === size
      );
      const nextItems = existing
        ? curr.cartItems.map((i) =>
            i.id === existing.id ? { ...i, quantity: i.quantity + 1 } : i
          )
        : [
            ...curr.cartItems,
            {
              id: `${product.slug}__${size}`,
              slug: product.slug,
              title: product.title,
              size,
              priceAed: product.priceAed,
              image: product.images[0],
              quantity: 1,
            },
          ];
      writePersisted({ ...curr, cartItems: nextItems });
      if (openDrawer) setIsCartOpen(true);
    },
    []
  );

  const updateQuantity = useCallback((id: string, delta: number) => {
    const curr = getSnapshot();
    const nextItems = curr.cartItems
      .map((item) => {
        if (item.id === id) {
          const nextQty = item.quantity + delta;
          return nextQty > 0 ? { ...item, quantity: nextQty } : null;
        }
        return item;
      })
      .filter(Boolean) as CartItem[];
    writePersisted({ ...curr, cartItems: nextItems });
  }, []);

  const removeFromCart = useCallback((id: string) => {
    const curr = getSnapshot();
    writePersisted({
      ...curr,
      cartItems: curr.cartItems.filter((item) => item.id !== id),
    });
  }, []);

  const clearCart = useCallback(() => {
    const curr = getSnapshot();
    writePersisted({ ...curr, cartItems: [] });
  }, []);

  const toggleWishlist = useCallback((slug: string) => {
    const curr = getSnapshot();
    const exists = curr.wishlistSlugs.includes(slug);
    const nextWishlist = exists
      ? curr.wishlistSlugs.filter((s) => s !== slug)
      : [...curr.wishlistSlugs, slug];
    writePersisted({ ...curr, wishlistSlugs: nextWishlist });
  }, []);

  const [lang, setLangState] = useState<Language>("en");

  // Hydration-safe language initialization: runs strictly after client mount
  useEffect(() => {
    try {
      const saved = (localStorage.getItem("lujain_lang") as Language) || null;
      if (saved === "ar" || saved === "en") {
        setLangState(saved);
        document.documentElement.setAttribute("dir", saved === "ar" ? "rtl" : "ltr");
        document.documentElement.setAttribute("lang", saved);
      }
    } catch {}

    const onStorage = (e: StorageEvent) => {
      if (e.key === "lujain_lang" && (e.newValue === "ar" || e.newValue === "en")) {
        setLangState(e.newValue);
        document.documentElement.setAttribute("dir", e.newValue === "ar" ? "rtl" : "ltr");
        document.documentElement.setAttribute("lang", e.newValue);
      }
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  const setLang = useCallback((l: Language) => {
    setLangState(l);
    try {
      localStorage.setItem("lujain_lang", l);
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        parsed.lang = l;
        localStorage.setItem(STORAGE_KEY, JSON.stringify(parsed));
      }
    } catch {}
    if (typeof document !== "undefined") {
      document.documentElement.setAttribute("dir", l === "ar" ? "rtl" : "ltr");
      document.documentElement.setAttribute("lang", l);
    }
  }, []);

  const cartCount = persisted.cartItems.reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  return (
    <StoreContext.Provider
      value={{
        currency: persisted.currency,
        setCurrency,
        cartItems: persisted.cartItems,
        cartCount,
        isCartOpen,
        setIsCartOpen,
        addToCart,
        updateQuantity,
        removeFromCart,
        clearCart,
        wishlistSlugs: persisted.wishlistSlugs,
        toggleWishlist,
        isWishlistOpen,
        setIsWishlistOpen,
        isSearchOpen,
        setIsSearchOpen,
        lang,
        setLang,
        products,
        refreshProducts,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) {
    throw new Error("useStore must be used inside StoreProvider");
  }
  return ctx;
}
