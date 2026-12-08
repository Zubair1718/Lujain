"use client";

import { useState, useEffect, useCallback, useMemo } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Lock,
  LogOut,
  Package,
  ShoppingBag,
  Plus,
  RefreshCw,
  ExternalLink,
  Trash2,
  Eye,
  EyeOff,
  MessageCircle,
  LayoutDashboard,
  Users,
  TrendingUp,
  Menu,
  X,
  Search,
  AlertCircle,
  ChevronRight,
  Tag,
  Upload,
  Mail,
} from "lucide-react";
import { useStore } from "@/components/StoreContext";
import type { ProductDbRow } from "@/lib/products";

interface OrderItemRow {
  id: string;
  order_id: string;
  product_slug: string;
  product_title: string;
  quantity: number;
  size: string;
  price: number;
  currency: string;
}

interface OrderRow {
  id: string;
  order_number: string;
  first_name: string;
  last_name: string;
  email: string;
  phone: string;
  country: string;
  city: string;
  delivery_address: string;
  postal_code: string | null;
  payment_method: string;
  special_instructions: string | null;
  currency: string;
  subtotal: number;
  delivery_fee: number;
  total: number;
  status: string;
  created_at: string;
  items: OrderItemRow[];
}

type AdminTab = "overview" | "orders" | "products" | "customers" | "inquiries" | "promos";
type SalesPeriod = "daily" | "weekly" | "monthly" | "yearly";

interface InquiryRow {
  id: string;
  full_name: string;
  email: string;
  phone: string | null;
  inquiry_type: string | null;
  message: string;
  created_at: string;
}

interface PromoCodeRow {
  id: string;
  code: string;
  discountPercent: number;
  isActive: boolean;
  createdAt: string;
}

const ORDER_STATUSES = [
  "pending",
  "confirmed",
  "crafting",
  "shipped",
  "delivered",
  "cancelled",
] as const;

const CATEGORIES = [
  "Jalabiyas",
  "Moroccan Kaftans",
  "Cape Sets",
  "Evening Gown",
  "Dresses",
  "Kaftans",
] as const;

const EDITS = [
  "New Arrivals",
  "Couture",
  "Wedding Edit",
  "Pastel Edit",
  "Lujain Classics",
  "72 Hours Dispatch",
  "Sale",
] as const;

const STATUS_BADGE_STYLES: Record<string, string> = {
  pending: "bg-amber-50 text-amber-700 border-amber-200",
  confirmed: "bg-sky-50 text-sky-700 border-sky-200",
  crafting: "bg-purple-50 text-purple-700 border-purple-200",
  shipped: "bg-indigo-50 text-indigo-700 border-indigo-200",
  delivered: "bg-emerald-50 text-emerald-700 border-emerald-200",
  cancelled: "bg-rose-50 text-rose-700 border-rose-200",
};

const ADMIN_TAB_KEY = "lujain_admin_tab_active";
const INACTIVITY_TIMEOUT_MS = 20 * 60 * 1000; // 20 minutes
const SESSION_REFRESH_THROTTLE_MS = 2 * 60 * 1000; // 2 minutes

export default function AdminDashboardClient({
  initialAuthenticated,
}: {
  initialAuthenticated: boolean;
}) {
  const router = useRouter();
  const { refreshProducts } = useStore();
  const [authenticated, setAuthenticated] = useState(initialAuthenticated);
  const [password, setPassword] = useState("");
  const [authError, setAuthError] = useState("");
  const [authLoading, setAuthLoading] = useState(false);

  const [activeTab, setActiveTab] = useState<AdminTab>("overview");
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const [orders, setOrders] = useState<OrderRow[]>([]);
  const [productRows, setProductRows] = useState<ProductDbRow[]>([]);
  const [promoCodes, setPromoCodes] = useState<PromoCodeRow[]>([]);
  const [inquiries, setInquiries] = useState<InquiryRow[]>([]);
  const [inquirySearch, setInquirySearch] = useState("");
  const [inquiryTypeFilter, setInquiryTypeFilter] = useState<string>("all");
  const [newPromoCode, setNewPromoCode] = useState("");
  const [newPromoDiscount, setNewPromoDiscount] = useState("");
  const [savingPromo, setSavingPromo] = useState(false);
  const [loadingData, setLoadingData] = useState(false);
  const [statusMessage, setStatusMessage] = useState("");

  // Filters
  const [orderStatusFilter, setOrderStatusFilter] = useState<string>("all");
  const [orderSearch, setOrderSearch] = useState("");
  const [productSearch, setProductSearch] = useState("");
  const [salesPeriod, setSalesPeriod] = useState<SalesPeriod>("daily");
  const [hoveredPointIdx, setHoveredPointIdx] = useState<number | null>(null);

  // New Product Form State
  const [showAddForm, setShowAddForm] = useState(false);
  const [savingProduct, setSavingProduct] = useState(false);
  const [uploadingImages, setUploadingImages] = useState(false);
  const [discountModalRow, setDiscountModalRow] = useState<ProductDbRow | null>(null);
  const [discountInput, setDiscountInput] = useState("");
  const [savingDiscount, setSavingDiscount] = useState(false);
  const [formState, setFormState] = useState({
    title: "",
    subtitle: "",
    category: "Jalabiyas",
    collectionEdit: "New Arrivals",
    priceAed: "",
    discountPercent: "",
    color: "Obsidian Black",
    fabric: "Pure Silk & Chiffon",
    leadTime: "Made to Measure · 7 to 10 Days",
    primaryImage: "",
    hoverImage: "",
    extraImages: [] as string[],
    description: "",
  });

  const loadDashboardData = useCallback(async () => {
    setLoadingData(true);
    try {
      const [ordersRes, productsRes, promosRes, inquiriesRes] = await Promise.all([
        fetch("/api/admin/orders", { cache: "no-store" }),
        fetch("/api/products?all=1", { cache: "no-store" }),
        fetch("/api/promo-codes", { cache: "no-store" }),
        fetch("/api/admin/inquiries", { cache: "no-store" }),
      ]);

      if (ordersRes.status === 401 || productsRes.status === 401 || inquiriesRes.status === 401) {
        setAuthenticated(false);
        return;
      }

      if (ordersRes.ok) {
        const oJson = await ordersRes.json();
        setOrders(oJson.orders || []);
      }
      if (productsRes.ok) {
        const pJson = await productsRes.json();
        setProductRows(pJson.rows || []);
      }
      if (promosRes.ok) {
        const prJson = await promosRes.json();
        setPromoCodes(prJson.promoCodes || []);
      }
      if (inquiriesRes.ok) {
        const inqJson = await inquiriesRes.json();
        setInquiries(inqJson.inquiries || []);
      }
    } finally {
      setLoadingData(false);
    }
  }, []);

  useEffect(() => {
    if (authenticated) {
      loadDashboardData();
    }
  }, [authenticated, loadDashboardData]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError("");
    setAuthLoading(true);
    try {
      const res = await fetch("/api/admin/auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });
      const json = await res.json();
      if (!res.ok) {
        setAuthError(json.error || "Invalid password.");
        return;
      }
      setPassword("");
      try {
        sessionStorage.setItem(ADMIN_TAB_KEY, "1");
      } catch {}
      setAuthenticated(true);
    } catch {
      setAuthError("Unable to reach authentication service.");
    } finally {
      setAuthLoading(false);
    }
  };

  const handleLogout = useCallback(async (reason?: string) => {
    try {
      sessionStorage.removeItem(ADMIN_TAB_KEY);
    } catch {}
    await fetch("/api/admin/auth", { method: "DELETE" });
    setAuthenticated(false);
    setOrders([]);
    setProductRows([]);
    if (reason) {
      setAuthError(reason);
    }
  }, []);

  // Require fresh login if the admin tab/page was closed and reopened,
  // auto-logout on pagehide/route leave, and auto-logout after 20 minutes of inactivity.
  useEffect(() => {
    if (!authenticated) return;

    try {
      if (sessionStorage.getItem(ADMIN_TAB_KEY) !== "1") {
        handleLogout();
        return;
      }
    } catch {}

    let inactivityTimer: ReturnType<typeof setTimeout>;
    let lastRefreshAt = Date.now();

    const resetInactivity = () => {
      clearTimeout(inactivityTimer);
      inactivityTimer = setTimeout(() => {
        handleLogout("Session expired after 20 minutes of inactivity.");
      }, INACTIVITY_TIMEOUT_MS);

      const now = Date.now();
      if (now - lastRefreshAt >= SESSION_REFRESH_THROTTLE_MS) {
        lastRefreshAt = now;
        fetch("/api/admin/auth", { method: "PUT" }).catch(() => {});
      }
    };

    const onPageHide = () => {
      try {
        sessionStorage.removeItem(ADMIN_TAB_KEY);
      } catch {}
      fetch("/api/admin/auth", { method: "DELETE", keepalive: true }).catch(() => {});
    };

    const events: Array<keyof WindowEventMap> = [
      "mousemove",
      "keydown",
      "click",
      "scroll",
      "touchstart",
    ];
    events.forEach((ev) => window.addEventListener(ev, resetInactivity, { passive: true }));
    window.addEventListener("pagehide", onPageHide);
    resetInactivity();

    return () => {
      clearTimeout(inactivityTimer);
      events.forEach((ev) => window.removeEventListener(ev, resetInactivity));
      window.removeEventListener("pagehide", onPageHide);
      if (typeof window !== "undefined" && window.location.pathname !== "/admin") {
        try {
          sessionStorage.removeItem(ADMIN_TAB_KEY);
        } catch {}
        fetch("/api/admin/auth", { method: "DELETE", keepalive: true }).catch(() => {});
      }
    };
  }, [authenticated, handleLogout]);

  const handleOrderStatusChange = async (orderId: string, nextStatus: string) => {
    const confirmed = window.confirm(`Change order status to "${nextStatus}"?`);
    if (!confirmed) return;

    const res = await fetch("/api/admin/orders", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id: orderId, status: nextStatus }),
    });
    if (res.ok) {
      setOrders((prev) =>
        prev.map((o) => (o.id === orderId ? { ...o, status: nextStatus } : o))
      );
      setStatusMessage("Order status updated.");
      setTimeout(() => setStatusMessage(""), 3000);
    }
  };

  const handleCreateProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    setSavingProduct(true);
    setStatusMessage("");
    try {
      const res = await fetch("/api/products", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formState,
          priceAed: Number(formState.priceAed),
          discountPercent: formState.discountPercent ? Number(formState.discountPercent) : 0,
          images: [
            formState.primaryImage,
            formState.hoverImage,
            ...formState.extraImages,
          ]
            .map((s) => s.trim())
            .filter(Boolean),
        }),
      });
      const json = await res.json();
      if (!res.ok) {
        setStatusMessage(json.error || "Failed to add dress.");
        return;
      }
      setFormState({
        title: "",
        subtitle: "",
        category: "Jalabiyas",
        collectionEdit: "New Arrivals",
        priceAed: "",
        discountPercent: "",
        color: "Obsidian Black",
        fabric: "Pure Silk & Chiffon",
        leadTime: "Made to Measure · 7 to 10 Days",
        primaryImage: "",
        hoverImage: "",
        extraImages: [],
        description: "",
      });
      setShowAddForm(false);
      setStatusMessage("New dress added to catalog.");
      await Promise.all([loadDashboardData(), refreshProducts()]);
    } finally {
      setSavingProduct(false);
    }
  };

  const handleToggleActive = async (row: ProductDbRow) => {
    const res = await fetch("/api/products", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id: row.id, is_active: !row.is_active }),
    });
    if (res.ok) {
      setProductRows((prev) =>
        prev.map((r) => (r.id === row.id ? { ...r, is_active: !r.is_active } : r))
      );
      await refreshProducts();
    }
  };

  const handleDeleteProduct = async (row: ProductDbRow) => {
    if (!window.confirm(`Delete "${row.title}" from Supabase?`)) return;
    const res = await fetch(`/api/products?id=${encodeURIComponent(row.id)}`, {
      method: "DELETE",
    });
    if (res.ok) {
      setProductRows((prev) => prev.filter((r) => r.id !== row.id));
      setStatusMessage("Product removed.");
      await refreshProducts();
    }
  };

  const handleCreatePromo = async (e: React.FormEvent) => {
    e.preventDefault();
    setSavingPromo(true);
    setStatusMessage("");
    try {
      const res = await fetch("/api/promo-codes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          code: newPromoCode.trim().toUpperCase(),
          discountPercent: Number(newPromoDiscount),
        }),
      });
      const json = await res.json();
      if (!res.ok) {
        setStatusMessage(json.error || "Failed to create promo code.");
        return;
      }
      setPromoCodes(json.promoCodes || []);
      setNewPromoCode("");
      setNewPromoDiscount("");
      setStatusMessage(`Promo code "${json.promoCode?.code}" created.`);
    } finally {
      setSavingPromo(false);
    }
  };

  const handleTogglePromo = async (promo: PromoCodeRow) => {
    const res = await fetch("/api/promo-codes", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id: promo.id, isActive: !promo.isActive }),
    });
    if (res.ok) {
      const json = await res.json();
      setPromoCodes(json.promoCodes || []);
    }
  };

  const handleDeletePromo = async (promo: PromoCodeRow) => {
    if (!window.confirm(`Delete promo code "${promo.code}"?`)) return;
    const res = await fetch(`/api/promo-codes?id=${encodeURIComponent(promo.id)}`, {
      method: "DELETE",
    });
    if (res.ok) {
      const json = await res.json();
      setPromoCodes(json.promoCodes || []);
      setStatusMessage(`Promo code "${promo.code}" deleted.`);
    }
  };

  const handleApplyDiscount = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!discountModalRow) return;
    const pct = Number(discountInput);
    if (!Number.isFinite(pct) || pct <= 0 || pct >= 95) {
      setStatusMessage("Enter a valid discount between 1% and 94%.");
      return;
    }
    setSavingDiscount(true);
    try {
      const res = await fetch("/api/products", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: discountModalRow.id, discount_percent: pct }),
      });
      const json = await res.json();
      if (res.ok && json.row) {
        setProductRows((prev) =>
          prev.map((r) => (r.id === discountModalRow.id ? json.row : r))
        );
        setStatusMessage(`Applied ${Math.round(pct)}% discount to "${discountModalRow.title}".`);
        setDiscountModalRow(null);
        setDiscountInput("");
        await refreshProducts();
      } else {
        setStatusMessage(json.error || "Failed to apply discount.");
      }
    } finally {
      setSavingDiscount(false);
    }
  };

  const handleClearDiscount = async (row: ProductDbRow) => {
    setSavingDiscount(true);
    try {
      const res = await fetch("/api/products", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: row.id, clear_discount: true }),
      });
      const json = await res.json();
      if (res.ok && json.row) {
        setProductRows((prev) =>
          prev.map((r) => (r.id === row.id ? json.row : r))
        );
        setStatusMessage(`Removed discount from "${row.title}".`);
        setDiscountModalRow(null);
        setDiscountInput("");
        await refreshProducts();
      }
    } finally {
      setSavingDiscount(false);
    }
  };

  const compressImageFile = (file: File): Promise<File> =>
    new Promise((resolve) => {
      const img = new Image();
      const objectUrl = URL.createObjectURL(file);
      img.onload = () => {
        URL.revokeObjectURL(objectUrl);
        const maxDim = 1200;
        let { width, height } = img;
        if (width > maxDim || height > maxDim) {
          if (width >= height) {
            height = Math.round((height * maxDim) / width);
            width = maxDim;
          } else {
            width = Math.round((width * maxDim) / height);
            height = maxDim;
          }
        }
        const canvas = document.createElement("canvas");
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext("2d");
        if (!ctx) {
          resolve(file);
          return;
        }
        ctx.drawImage(img, 0, 0, width, height);
        canvas.toBlob(
          (blob) => {
            if (!blob) {
              resolve(file);
              return;
            }
            const base = file.name.replace(/\.[^.]+$/, "");
            resolve(new File([blob], `${base}.webp`, { type: "image/webp" }));
          },
          "image/webp",
          0.82
        );
      };
      img.onerror = () => {
        URL.revokeObjectURL(objectUrl);
        resolve(file);
      };
      img.src = objectUrl;
    });

  const handleImageFilesUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files ? Array.from(e.target.files) : [];
    if (files.length === 0) return;
    setUploadingImages(true);
    setStatusMessage("");
    try {
      const uploadedUrls: string[] = [];
      for (const rawFile of files) {
        const compressed = await compressImageFile(rawFile);
        const fd = new FormData();
        fd.append("file", compressed);
        const res = await fetch("/api/admin/upload", {
          method: "POST",
          body: fd,
        });
        const json = await res.json();
        if (!res.ok) {
          setStatusMessage(json.error || "Image upload failed.");
          break;
        }
        if (json.url) uploadedUrls.push(json.url);
      }

      if (uploadedUrls.length > 0) {
        setFormState((prev) => {
          const existing = [
            prev.primaryImage,
            prev.hoverImage,
            ...prev.extraImages,
          ]
            .map((s) => s.trim())
            .filter(Boolean);
          const merged = [...existing, ...uploadedUrls];
          return {
            ...prev,
            primaryImage: merged[0] || "",
            hoverImage: merged[1] || "",
            extraImages: merged.slice(2),
          };
        });
        setStatusMessage(`Uploaded ${uploadedUrls.length} compressed image(s).`);
      }
    } finally {
      setUploadingImages(false);
      e.target.value = "";
    }
  };

  // Derived Analytics
  const activeOrders = useMemo(
    () => orders.filter((o) => o.status !== "cancelled"),
    [orders]
  );

  const totalRevenueAed = useMemo(
    () => activeOrders.reduce((sum, o) => sum + Number(o.total || 0), 0),
    [activeOrders]
  );

  const avgOrderValueAed = useMemo(
    () => (activeOrders.length > 0 ? Math.round(totalRevenueAed / activeOrders.length) : 0),
    [activeOrders.length, totalRevenueAed]
  );

  const pendingCount = useMemo(
    () => orders.filter((o) => o.status === "pending").length,
    [orders]
  );

  const customers = useMemo(() => {
    const map = new Map<
      string,
      {
        key: string;
        name: string;
        email: string;
        phone: string;
        city: string;
        country: string;
        orderCount: number;
        totalSpent: number;
        lastOrderAt: string;
      }
    >();
    orders.forEach((o) => {
      const key = (o.email || o.phone || o.id).toLowerCase();
      const existing = map.get(key);
      const orderAmt = o.status === "cancelled" ? 0 : Number(o.total || 0);
      if (existing) {
        existing.orderCount += 1;
        existing.totalSpent += orderAmt;
        if (new Date(o.created_at) > new Date(existing.lastOrderAt)) {
          existing.lastOrderAt = o.created_at;
        }
      } else {
        map.set(key, {
          key,
          name: `${o.first_name} ${o.last_name}`.trim() || "Client",
          email: o.email,
          phone: o.phone,
          city: o.city,
          country: o.country,
          orderCount: 1,
          totalSpent: orderAmt,
          lastOrderAt: o.created_at,
        });
      }
    });
    return Array.from(map.values()).sort((a, b) => b.totalSpent - a.totalSpent);
  }, [orders]);

  const inquiryTypes = useMemo(() => {
    const types = new Set<string>();
    inquiries.forEach((inq) => {
      if (inq.inquiry_type) types.add(inq.inquiry_type);
    });
    return Array.from(types);
  }, [inquiries]);

  const filteredInquiries = useMemo(() => {
    const q = inquirySearch.trim().toLowerCase();
    return inquiries.filter((inq) => {
      const matchesType =
        inquiryTypeFilter === "all" || inq.inquiry_type === inquiryTypeFilter;
      if (!matchesType) return false;
      if (!q) return true;
      return (
        inq.full_name.toLowerCase().includes(q) ||
        inq.email.toLowerCase().includes(q) ||
        (inq.phone || "").toLowerCase().includes(q) ||
        (inq.inquiry_type || "").toLowerCase().includes(q) ||
        inq.message.toLowerCase().includes(q)
      );
    });
  }, [inquiries, inquirySearch, inquiryTypeFilter]);

  const deleteInquiry = async (id: string) => {
    const res = await fetch(`/api/admin/inquiries?id=${encodeURIComponent(id)}`, {
      method: "DELETE",
    });
    if (res.ok) {
      setInquiries((prev) => prev.filter((item) => item.id !== id));
      setStatusMessage("Inquiry removed.");
    } else {
      setStatusMessage("Failed to remove inquiry.");
    }
  };

  // Sales Series by Period (Daily / Weekly / Monthly / Yearly)
  const salesSeries = useMemo(() => {
    const today = new Date();
    const toLocalDayKey = (d: Date) =>
      `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;

    if (salesPeriod === "daily") {
      const buckets = new Map<string, { label: string; amount: number }>();
      for (let i = 6; i >= 0; i--) {
        const d = new Date(today.getFullYear(), today.getMonth(), today.getDate() - i);
        buckets.set(toLocalDayKey(d), {
          label: d.toLocaleDateString("en-US", { month: "short", day: "numeric" }),
          amount: 0,
        });
      }
      activeOrders.forEach((o) => {
        const d = new Date(o.created_at);
        if (Number.isNaN(d.getTime())) return;
        const key = toLocalDayKey(d);
        const b = buckets.get(key);
        if (b) b.amount += Number(o.total || 0);
      });
      return Array.from(buckets.entries()).map(([iso, val]) => ({ iso, ...val }));
    }

    if (salesPeriod === "weekly") {
      const buckets: Array<{ iso: string; label: string; start: number; end: number; amount: number }> = [];
      for (let i = 7; i >= 0; i--) {
        const end = new Date(today.getFullYear(), today.getMonth(), today.getDate() - i * 7, 23, 59, 59, 999);
        const start = new Date(end.getFullYear(), end.getMonth(), end.getDate() - 6, 0, 0, 0, 0);
        buckets.push({
          iso: toLocalDayKey(start),
          label: start.toLocaleDateString("en-US", { month: "short", day: "numeric" }),
          start: start.getTime(),
          end: end.getTime(),
          amount: 0,
        });
      }
      activeOrders.forEach((o) => {
        const t = new Date(o.created_at).getTime();
        if (Number.isNaN(t)) return;
        const b = buckets.find((w) => t >= w.start && t <= w.end);
        if (b) b.amount += Number(o.total || 0);
      });
      return buckets.map(({ iso, label, amount }) => ({ iso, label, amount }));
    }

    if (salesPeriod === "monthly") {
      const buckets = new Map<string, { label: string; amount: number }>();
      for (let i = 11; i >= 0; i--) {
        const d = new Date(today.getFullYear(), today.getMonth() - i, 1);
        const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;
        buckets.set(key, {
          label: d.toLocaleDateString("en-US", { month: "short" }),
          amount: 0,
        });
      }
      activeOrders.forEach((o) => {
        const d = new Date(o.created_at);
        if (Number.isNaN(d.getTime())) return;
        const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;
        const b = buckets.get(key);
        if (b) b.amount += Number(o.total || 0);
      });
      return Array.from(buckets.entries()).map(([iso, val]) => ({ iso, ...val }));
    }

    // yearly (last 4 years)
    const buckets = new Map<string, { label: string; amount: number }>();
    for (let i = 3; i >= 0; i--) {
      const y = String(today.getFullYear() - i);
      buckets.set(y, { label: y, amount: 0 });
    }
    activeOrders.forEach((o) => {
      const d = new Date(o.created_at);
      if (Number.isNaN(d.getTime())) return;
      const y = String(d.getFullYear());
      const b = buckets.get(y);
      if (b) b.amount += Number(o.total || 0);
    });
    return Array.from(buckets.entries()).map(([iso, val]) => ({ iso, ...val }));
  }, [activeOrders, salesPeriod]);

  // Order Status Donut Segments (All 6 statuses so total = 100%)
  const statusSegments = useMemo(() => {
    const total = orders.length || 1;
    const defs = [
      { key: "delivered", label: "Delivered", color: "#0E1015" },
      { key: "shipped", label: "Shipped", color: "#4B5565" },
      { key: "crafting", label: "Crafting", color: "#8B5CF6" },
      { key: "confirmed", label: "Confirmed", color: "#6E7687" },
      { key: "pending", label: "Pending", color: "#C5A059" },
      { key: "cancelled", label: "Cancelled", color: "#DC2626" },
    ];
    return defs.map((d) => {
      const count = orders.filter((o) => o.status === d.key).length;
      return {
        label: d.label,
        count,
        ratio: orders.length > 0 ? count / total : 0,
        pct: orders.length > 0 ? Math.round((count / total) * 100) : 0,
        color: d.color,
      };
    });
  }, [orders]);

  // Top Products by sales count + catalog fallback
  const topProducts = useMemo(() => {
    const salesBySlug = new Map<string, { qty: number; rev: number }>();
    activeOrders.forEach((o) => {
      (o.items || []).forEach((it) => {
        const cur = salesBySlug.get(it.product_slug) || { qty: 0, rev: 0 };
        cur.qty += Number(it.quantity || 1);
        cur.rev += Number(it.price || 0) * Number(it.quantity || 1);
        salesBySlug.set(it.product_slug, cur);
      });
    });

    return [...productRows]
      .map((row) => {
        const stats = salesBySlug.get(row.slug) || { qty: 0, rev: 0 };
        return { ...row, soldQty: stats.qty, soldRev: stats.rev };
      })
      .sort((a, b) => b.soldQty - a.soldQty)
      .slice(0, 5);
  }, [productRows, activeOrders]);

  const filteredOrders = useMemo(() => {
    return orders.filter((o) => {
      if (orderStatusFilter !== "all" && o.status !== orderStatusFilter) return false;
      if (orderSearch.trim()) {
        const q = orderSearch.toLowerCase();
        const hay = `${o.order_number} ${o.first_name} ${o.last_name} ${o.email} ${o.city}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [orders, orderStatusFilter, orderSearch]);

  const filteredProducts = useMemo(() => {
    if (!productSearch.trim()) return productRows;
    const q = productSearch.toLowerCase();
    return productRows.filter((r) =>
      `${r.title} ${r.category} ${r.color || ""}`.toLowerCase().includes(q)
    );
  }, [productRows, productSearch]);

  if (!authenticated) {
    return (
      <div className="min-h-screen bg-[#0E1015] flex items-center justify-center px-4">
        <div className="w-full max-w-md bg-white rounded-xl border border-[#E2E6EE] p-8 shadow-2xl">
          <div className="text-center mb-6">
            <p className="text-[11px] uppercase tracking-[0.22em] text-[#C5A059] font-semibold">
              Lujain Atelier · Dubai
            </p>
            <h1 className="text-2xl font-serif tracking-wide text-[#0E1015] mt-2">
              Admin Dashboard
            </h1>
            <p className="text-xs text-[#6E7687] mt-1">
              Enter your atelier password to manage orders &amp; catalog.
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label
                htmlFor="admin-password"
                className="block text-xs uppercase tracking-[0.12em] text-[#4B5565] mb-1.5"
              >
                Password
              </label>
              <div className="relative">
                <Lock className="w-4 h-4 text-[#7A8293] absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  id="admin-password"
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter admin password"
                  className="w-full pl-10 pr-3 py-2.5 text-sm border border-[#DDE2EC] rounded-lg focus:outline-none focus:border-[#0E1015]"
                />
              </div>
            </div>

            {authError && (
              <p className="text-xs text-rose-600 bg-rose-50 border border-rose-200 rounded-md px-3 py-2">
                {authError}
              </p>
            )}

            <button
              type="submit"
              disabled={authLoading}
              className="w-full py-2.5 bg-[#0E1015] text-white text-xs uppercase tracking-[0.14em] font-medium rounded-lg hover:bg-black/85 transition cursor-pointer disabled:opacity-60"
            >
              {authLoading ? "Verifying..." : "Sign In"}
            </button>
          </form>

          <div className="mt-6 text-center">
            <Link
              href="/"
              className="text-xs text-[#6E7687] hover:text-[#0E1015] underline"
            >
              Return to Storefront
            </Link>
          </div>
        </div>
      </div>
    );
  }

  // Build SVG Chart geometry
  const maxSales = Math.max(...salesSeries.map((s) => s.amount), 100);
  const chartW = 560;
  const chartH = 180;
  const padX = 16;
  const padY = 16;
  const chartPoints = salesSeries.map((s, idx) => {
    const x =
      padX +
      (idx / Math.max(salesSeries.length - 1, 1)) * (chartW - padX * 2);
    const y =
      chartH -
      padY -
      (s.amount / maxSales) * (chartH - padY * 2);
    return { x, y, ...s };
  });
  const linePath = chartPoints
    .map((pt, i) => `${i === 0 ? "M" : "L"} ${pt.x} ${pt.y}`)
    .join(" ");
  const areaPath =
    chartPoints.length > 0
      ? `${linePath} L ${chartPoints[chartPoints.length - 1].x} ${chartH - padY} L ${chartPoints[0].x} ${chartH - padY} Z`
      : "";

  const navItems: Array<{
    id: AdminTab;
    label: string;
    icon: React.ReactNode;
    badge?: number;
  }> = [
    { id: "overview", label: "Overview", icon: <LayoutDashboard className="w-4 h-4" /> },
    {
      id: "orders",
      label: "Orders",
      icon: <ShoppingBag className="w-4 h-4" />,
      badge: orders.length,
    },
    {
      id: "products",
      label: "Products",
      icon: <Package className="w-4 h-4" />,
      badge: productRows.length,
    },
    {
      id: "customers",
      label: "Customers",
      icon: <Users className="w-4 h-4" />,
      badge: customers.length,
    },
    {
      id: "inquiries",
      label: "Inquiries",
      icon: <Mail className="w-4 h-4" />,
      badge: inquiries.length,
    },
    {
      id: "promos",
      label: "Promo Codes",
      icon: <Tag className="w-4 h-4" />,
      badge: promoCodes.filter((p) => p.isActive).length,
    },
  ];

  const tabTitles: Record<AdminTab, string> = {
    overview: "Overview",
    orders: "Orders Management",
    products: "Products Catalog",
    customers: "Clients Directory",
    inquiries: "Client Inquiries",
    promos: "Promo Codes",
  };

  const sidebarContent = (
    <div className="flex flex-col h-full justify-between p-4">
      <div>
        {/* Brand */}
        <div className="flex items-center justify-between px-2 py-2 mb-6">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-[#0E1015] text-[#C5A059] flex items-center justify-center shadow-xs">
              <ShoppingBag className="w-4 h-4" />
            </div>
            <div>
              <p className="font-serif text-sm tracking-[0.14em] font-semibold text-[#0E1015] leading-none">
                LUJAIN
              </p>
              <p className="text-[10px] text-[#6E7687] mt-0.5">Atelier Admin</p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setMobileSidebarOpen(false)}
            className="lg:hidden p-1 text-[#6E7687] hover:text-[#0E1015]"
            aria-label="Close sidebar"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Navigation */}
        <nav className="space-y-1" aria-label="Dashboard navigation">
          {navItems.map((item) => {
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setActiveTab(item.id);
                  setMobileSidebarOpen(false);
                }}
                className={`w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-xs font-medium transition cursor-pointer ${
                  active
                    ? "bg-[#0E1015] text-white"
                    : "text-[#4B5565] hover:bg-[#F5F7FA] hover:text-[#0E1015]"
                }`}
              >
                <span className="flex items-center gap-2.5">
                  {item.icon}
                  {item.label}
                </span>
                {typeof item.badge === "number" && (
                  <span
                    className={`text-[11px] px-2 py-0.5 rounded-full ${
                      active
                        ? "bg-white/15 text-white"
                        : "bg-[#F0F2F6] text-[#4B5565]"
                    }`}
                  >
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>
      </div>

      {/* Sidebar Bottom Summary + Actions */}
      <div className="space-y-3 pt-4 border-t border-[#ECEFF4]">
        <div className="bg-[#F7F9FC] border border-[#E6EAEF] rounded-xl p-3.5">
          <p className="text-[10px] uppercase tracking-wider text-[#6E7687]">
            Total Revenue
          </p>
          <p className="text-lg font-semibold text-[#0E1015] mt-0.5">
            AED {totalRevenueAed.toLocaleString()}
          </p>
          <p className="text-[11px] text-[#6E7687] mt-1 flex items-center gap-1">
            <TrendingUp className="w-3 h-3 text-[#C5A059]" />
            {activeOrders.length} active orders
          </p>
        </div>

        <button
          type="button"
          onClick={async () => {
            await handleLogout();
            router.push("/");
          }}
          className="w-full flex items-center gap-2 px-3 py-2 text-xs text-[#4B5565] hover:text-[#0E1015] hover:bg-[#F5F7FA] rounded-lg transition cursor-pointer"
        >
          <ExternalLink className="w-3.5 h-3.5" />
          Storefront
        </button>

        <button
          type="button"
          onClick={() => handleLogout()}
          className="w-full flex items-center gap-2 px-3 py-2 text-xs text-rose-600 hover:bg-rose-50 rounded-lg transition cursor-pointer"
        >
          <LogOut className="w-3.5 h-3.5" />
          Sign Out
        </button>
      </div>
    </div>
  );

  // Donut Ring Math
  const donutRadius = 42;
  const donutCirc = 2 * Math.PI * donutRadius;
  let cumulativeOffset = 0;

  return (
    <div className="min-h-screen bg-[#F6F8FB] text-[#0E1015] flex">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:block w-60 shrink-0 bg-white border-r border-[#E6EAEF] sticky top-0 h-screen">
        {sidebarContent}
      </aside>

      {/* Mobile Sidebar Drawer */}
      {mobileSidebarOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-black/40"
            onClick={() => setMobileSidebarOpen(false)}
          />
          <aside className="relative z-10 w-64 bg-white h-full shadow-xl">
            {sidebarContent}
          </aside>
        </div>
      )}

      {/* Main Content */}
      <div className="flex-1 min-w-0 flex flex-col">
        {/* Top Bar */}
        <header className="bg-white border-b border-[#E6EAEF] sticky top-0 z-20">
          <div className="px-4 sm:px-7 py-3.5 flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setMobileSidebarOpen(true)}
                className="lg:hidden p-2 rounded-lg border border-[#E6EAEF] text-[#0E1015]"
                aria-label="Open menu"
              >
                <Menu className="w-4 h-4" />
              </button>
              <div>
                <h1 className="text-lg sm:text-xl font-semibold text-[#0E1015] leading-tight">
                  {tabTitles[activeTab]}
                </h1>
                <p className="text-[11px] text-[#6E7687] hidden sm:block">
                  Lujain Dubai · Bespoke Atelier Operations
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2.5">
              {statusMessage && (
                <span className="hidden md:inline-block text-xs px-3 py-1.5 rounded-lg bg-emerald-50 text-emerald-700 border border-emerald-200">
                  {statusMessage}
                </span>
              )}
              <button
                type="button"
                onClick={loadDashboardData}
                disabled={loadingData}
                className="inline-flex items-center gap-1.5 text-xs px-3 py-2 rounded-lg border border-[#E2E6EE] bg-white hover:bg-[#F7F9FC] transition cursor-pointer"
              >
                <RefreshCw className={`w-3.5 h-3.5 ${loadingData ? "animate-spin" : ""}`} />
                <span className="hidden sm:inline">Refresh</span>
              </button>
              <button
                type="button"
                onClick={async () => {
                  await handleLogout();
                  router.push("/");
                }}
                className="inline-flex items-center gap-1.5 text-xs px-3 py-2 rounded-lg bg-[#0E1015] text-white hover:bg-black/85 transition cursor-pointer"
              >
                <ExternalLink className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Storefront</span>
              </button>
            </div>
          </div>
        </header>

        <main className="p-4 sm:p-7 space-y-6 max-w-7xl w-full mx-auto">
          {statusMessage && (
            <div className="md:hidden text-xs px-3 py-2 rounded-lg bg-emerald-50 text-emerald-700 border border-emerald-200">
              {statusMessage}
            </div>
          )}

          {/* OVERVIEW TAB */}
          {activeTab === "overview" && (
            <div className="space-y-6">
              {/* 4 KPI Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
                <div className="bg-white border border-[#DDE2EC] rounded-xl p-5 flex items-start justify-between">
                  <div>
                    <p className="text-xs text-[#6E7687] font-medium">Total Revenue</p>
                    <p className="text-2xl font-semibold text-[#0E1015] mt-1">
                      AED {totalRevenueAed.toLocaleString()}
                    </p>
                    <p className="text-[11px] text-[#6E7687] mt-1.5 font-medium">
                      {activeOrders.length} active orders
                    </p>
                  </div>
                  <div className="w-10 h-10 rounded-full bg-[#F2F4F7] border border-[#DDE2EC] text-[#0E1015] flex items-center justify-center text-[11px] font-bold tracking-wider">
                    AED
                  </div>
                </div>

                <div className="bg-white border border-[#DDE2EC] rounded-xl p-5 flex items-start justify-between">
                  <div>
                    <p className="text-xs text-[#6E7687] font-medium">Orders</p>
                    <p className="text-2xl font-semibold text-[#0E1015] mt-1">
                      {orders.length}
                    </p>
                    <p className="text-[11px] text-[#C5A059] mt-1.5 font-medium">
                      {pendingCount} pending review
                    </p>
                  </div>
                  <div className="w-10 h-10 rounded-full bg-[#F2F4F7] border border-[#DDE2EC] text-[#0E1015] flex items-center justify-center">
                    <ShoppingBag className="w-4 h-4" />
                  </div>
                </div>

                <div className="bg-white border border-[#DDE2EC] rounded-xl p-5 flex items-start justify-between">
                  <div>
                    <p className="text-xs text-[#6E7687] font-medium">Customers</p>
                    <p className="text-2xl font-semibold text-[#0E1015] mt-1">
                      {customers.length}
                    </p>
                    <p className="text-[11px] text-[#6E7687] mt-1.5 font-medium">
                      Unique atelier clients
                    </p>
                  </div>
                  <div className="w-10 h-10 rounded-full bg-[#F2F4F7] border border-[#DDE2EC] text-[#0E1015] flex items-center justify-center">
                    <Users className="w-4 h-4" />
                  </div>
                </div>

                <div className="bg-white border border-[#DDE2EC] rounded-xl p-5 flex items-start justify-between">
                  <div>
                    <p className="text-xs text-[#6E7687] font-medium">Avg. Order Value</p>
                    <p className="text-2xl font-semibold text-[#0E1015] mt-1">
                      AED {avgOrderValueAed.toLocaleString()}
                    </p>
                    <p className="text-[11px] text-[#6E7687] mt-1.5 font-medium">
                      {productRows.filter((p) => p.is_active).length} active dresses
                    </p>
                  </div>
                  <div className="w-10 h-10 rounded-full bg-[#F2F4F7] border border-[#DDE2EC] text-[#0E1015] flex items-center justify-center">
                    <TrendingUp className="w-4 h-4" />
                  </div>
                </div>
              </div>

              {/* Sales Overview Chart + Atelier Alerts */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
                <div className="lg:col-span-2 bg-white border border-[#DDE2EC] rounded-xl p-5">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                    <div>
                      <h2 className="text-sm font-semibold text-[#0E1015]">
                        Sales Overview
                      </h2>
                      <p className="text-xl font-semibold text-[#0E1015] mt-0.5">
                        AED {salesSeries.reduce((s, x) => s + x.amount, 0).toLocaleString()}
                        <span className="text-xs font-normal text-[#6E7687] ml-2">
                          {salesPeriod === "daily"
                            ? "Last 7 days"
                            : salesPeriod === "weekly"
                              ? "Last 8 weeks"
                              : salesPeriod === "monthly"
                                ? "Last 12 months"
                                : "Last 4 years"}
                        </span>
                      </p>
                    </div>
                    <div className="inline-flex bg-[#F5F6F9] border border-[#DDE2EC] rounded-lg p-0.5">
                      {(["daily", "weekly", "monthly", "yearly"] as const).map((period) => (
                        <button
                          key={period}
                          type="button"
                          onClick={() => {
                            setSalesPeriod(period);
                            setHoveredPointIdx(null);
                          }}
                          className={`px-2.5 py-1 text-[11px] capitalize rounded-md transition cursor-pointer ${
                            salesPeriod === period
                              ? "bg-[#0E1015] text-white font-medium"
                              : "text-[#6E7687] hover:text-[#0E1015]"
                          }`}
                        >
                          {period}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="relative w-full overflow-hidden">
                    <svg
                      viewBox={`0 0 ${chartW} ${chartH}`}
                      className="w-full h-48 overflow-visible"
                      role="img"
                      aria-label="Sales overview chart"
                    >
                      <defs>
                        <linearGradient id="salesAreaGrad" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor="#0E1015" stopOpacity="0.18" />
                          <stop offset="100%" stopColor="#0E1015" stopOpacity="0.01" />
                        </linearGradient>
                      </defs>

                      {[0.25, 0.5, 0.75, 1].map((ratio) => {
                        const y = chartH - padY - ratio * (chartH - padY * 2);
                        return (
                          <line
                            key={ratio}
                            x1={padX}
                            y1={y}
                            x2={chartW - padX}
                            y2={y}
                            stroke="#EEF1F6"
                            strokeDasharray="3 3"
                          />
                        );
                      })}

                      {areaPath && <path d={areaPath} fill="url(#salesAreaGrad)" />}
                      {linePath && (
                        <path
                          d={linePath}
                          fill="none"
                          stroke="#0E1015"
                          strokeWidth="2.2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      )}

                      {chartPoints.map((pt, idx) => (
                        <g
                          key={pt.iso}
                          onMouseEnter={() => setHoveredPointIdx(idx)}
                          onMouseLeave={() => setHoveredPointIdx(null)}
                          className="cursor-pointer"
                        >
                          <circle
                            cx={pt.x}
                            cy={pt.y}
                            r={hoveredPointIdx === idx ? 5 : 3.5}
                            fill="#C5A059"
                            stroke="#0E1015"
                            strokeWidth="1.5"
                          />
                        </g>
                      ))}
                    </svg>

                    {hoveredPointIdx !== null && chartPoints[hoveredPointIdx] && (
                      <div className="mt-1 text-xs text-center text-[#0E1015] font-medium">
                        {chartPoints[hoveredPointIdx].label}: AED{" "}
                        {chartPoints[hoveredPointIdx].amount.toLocaleString()}
                      </div>
                    )}

                    <div className="flex justify-between px-2 mt-1 text-[11px] text-[#6E7687]">
                      {salesSeries.map((s) => (
                        <span key={s.iso}>{s.label}</span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Action Alerts */}
                <div className="bg-white border border-[#E6EAEF] rounded-xl p-5 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <h2 className="text-sm font-semibold text-[#0E1015]">
                        Atelier Alerts
                      </h2>
                      <AlertCircle className="w-4 h-4 text-amber-500" />
                    </div>

                    <div className="space-y-3">
                      <div className="flex items-center justify-between p-3 rounded-lg bg-[#FAFAFC] border border-[#ECEFF4]">
                        <div>
                          <p className="text-xs font-medium text-[#0E1015]">
                            Pending Orders
                          </p>
                          <p className="text-[11px] text-[#6E7687]">
                            Awaiting confirmation
                          </p>
                        </div>
                        <span className="text-xs font-semibold text-amber-600">
                          {pendingCount} orders
                        </span>
                      </div>

                      <div className="flex items-center justify-between p-3 rounded-lg bg-[#FAFAFC] border border-[#ECEFF4]">
                        <div>
                          <p className="text-xs font-medium text-[#0E1015]">
                            In Crafting
                          </p>
                          <p className="text-[11px] text-[#6E7687]">
                            Tailoring in progress
                          </p>
                        </div>
                        <span className="text-xs font-semibold text-purple-600">
                          {orders.filter((o) => o.status === "crafting").length} orders
                        </span>
                      </div>

                      <div className="flex items-center justify-between p-3 rounded-lg bg-[#FAFAFC] border border-[#ECEFF4]">
                        <div>
                          <p className="text-xs font-medium text-[#0E1015]">
                            Hidden Dresses
                          </p>
                          <p className="text-[11px] text-[#6E7687]">
                            Not visible on storefront
                          </p>
                        </div>
                        <span className="text-xs font-semibold text-[#4B5565]">
                          {productRows.filter((p) => !p.is_active).length} pieces
                        </span>
                      </div>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => setActiveTab("orders")}
                    className="mt-4 w-full flex items-center justify-between text-xs font-medium text-[#0E1015] hover:text-emerald-700 pt-3 border-t border-[#ECEFF4] cursor-pointer"
                  >
                    <span>Review all orders</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Recent Orders + Order Status Donut */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
                <div className="lg:col-span-2 bg-white border border-[#E6EAEF] rounded-xl p-5">
                  <div className="flex items-center justify-between mb-4">
                    <h2 className="text-sm font-semibold text-[#0E1015]">
                      Recent Orders
                    </h2>
                    <button
                      type="button"
                      onClick={() => setActiveTab("orders")}
                      className="text-xs px-3 py-1 rounded-md border border-[#E2E6EE] hover:bg-[#F7F9FC] transition cursor-pointer"
                    >
                      View all
                    </button>
                  </div>

                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs">
                      <thead className="text-[#6E7687] border-b border-[#ECEFF4]">
                        <tr>
                          <th className="py-2.5 font-medium">Order ID</th>
                          <th className="py-2.5 font-medium">Customer</th>
                          <th className="py-2.5 font-medium">Date</th>
                          <th className="py-2.5 font-medium">Amount</th>
                          <th className="py-2.5 font-medium text-right">Status</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#ECEFF4]">
                        {orders.slice(0, 5).map((o) => (
                          <tr key={o.id} className="hover:bg-[#FAFAFC]">
                            <td className="py-3 font-mono font-medium text-[#0E1015]">
                              {o.order_number}
                            </td>
                            <td className="py-3 text-[#2C303B]">
                              {o.first_name} {o.last_name}
                            </td>
                            <td className="py-3 text-[#6E7687]">
                              {new Date(o.created_at).toLocaleDateString("en-US", {
                                month: "short",
                                day: "numeric",
                                year: "numeric",
                              })}
                            </td>
                            <td className="py-3 font-medium text-[#0E1015]">
                              {Number(o.total).toLocaleString()} {o.currency}
                            </td>
                            <td className="py-3 text-right">
                              <span
                                className={`inline-block px-2.5 py-0.5 rounded-full text-[11px] capitalize border ${
                                  STATUS_BADGE_STYLES[o.status] ||
                                  "bg-gray-100 text-gray-700 border-gray-200"
                                }`}
                              >
                                {o.status}
                              </span>
                            </td>
                          </tr>
                        ))}
                        {orders.length === 0 && (
                          <tr>
                            <td colSpan={5} className="py-8 text-center text-[#6E7687]">
                              {loadingData ? "Loading orders..." : "No orders yet."}
                            </td>
                          </tr>
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* Order Status Donut */}
                <div className="bg-white border border-[#E6EAEF] rounded-xl p-5 flex flex-col justify-between">
                  <h2 className="text-sm font-semibold text-[#0E1015] mb-3">
                    Order Breakdown
                  </h2>

                  <div className="flex items-center justify-center my-2">
                    <div className="relative w-32 h-32">
                      <svg viewBox="0 0 110 110" className="w-full h-full -rotate-90">
                        <circle
                          cx="55"
                          cy="55"
                          r={donutRadius}
                          fill="transparent"
                          stroke="#EEF1F6"
                          strokeWidth="12"
                        />
                        {statusSegments.map((seg) => {
                          const segLen = seg.ratio * donutCirc;
                          const dashArray = `${segLen} ${donutCirc}`;
                          const dashOffset = -cumulativeOffset;
                          cumulativeOffset += segLen;
                          if (seg.count <= 0) return null;
                          return (
                            <circle
                              key={seg.label}
                              cx="55"
                              cy="55"
                              r={donutRadius}
                              fill="transparent"
                              stroke={seg.color}
                              strokeWidth="12"
                              strokeDasharray={dashArray}
                              strokeDashoffset={dashOffset}
                            />
                          );
                        })}
                      </svg>
                      <div className="absolute inset-0 flex flex-col items-center justify-center">
                        <span className="text-lg font-semibold text-[#0E1015]">
                          {orders.length}
                        </span>
                        <span className="text-[10px] text-[#6E7687]">Total</span>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-2 mt-3 text-xs">
                    {statusSegments.map((seg) => (
                      <div key={seg.label} className="flex items-center justify-between">
                        <span className="flex items-center gap-2 text-[#4B5565]">
                          <span
                            className="w-2.5 h-2.5 rounded-full"
                            style={{ backgroundColor: seg.color }}
                          />
                          {seg.label}
                        </span>
                        <span className="font-semibold text-[#0E1015]">{seg.pct}%</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Top Products Grid */}
              <div className="bg-white border border-[#E6EAEF] rounded-xl p-5">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-sm font-semibold text-[#0E1015]">
                    Top Catalog Pieces
                  </h2>
                  <button
                    type="button"
                    onClick={() => setActiveTab("products")}
                    className="text-xs px-3 py-1 rounded-md border border-[#E2E6EE] hover:bg-[#F7F9FC] transition cursor-pointer"
                  >
                    View all products
                  </button>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
                  {topProducts.map((p) => (
                    <div
                      key={p.id}
                      className="border border-[#ECEFF4] rounded-xl overflow-hidden bg-[#FAFAFC] flex flex-col"
                    >
                      <div className="aspect-[4/5] bg-white overflow-hidden">
                        <img
                          src={p.primary_image}
                          alt={p.title}
                          className="w-full h-full object-cover object-top"
                        />
                      </div>
                      <div className="p-3 flex-1 flex flex-col justify-between">
                        <div>
                          <p className="text-xs font-medium text-[#0E1015] line-clamp-2">
                            {p.title}
                          </p>
                          <p className="text-[11px] text-[#6E7687] mt-0.5">
                            {p.soldQty > 0 ? `${p.soldQty} sold` : p.category}
                          </p>
                        </div>
                        <p className="text-xs font-semibold text-[#0E1015] mt-2">
                          AED {Number(p.price_aed).toLocaleString()}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* ORDERS TAB */}
          {activeTab === "orders" && (
            <div className="space-y-4">
              {/* Filter + Search */}
              <div className="bg-white border border-[#E6EAEF] rounded-xl p-4 flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap gap-1.5">
                  {(["all", ...ORDER_STATUSES] as const).map((st) => (
                    <button
                      key={st}
                      type="button"
                      onClick={() => setOrderStatusFilter(st)}
                      className={`px-3 py-1.5 rounded-lg text-xs capitalize transition cursor-pointer ${
                        orderStatusFilter === st
                          ? "bg-[#0E1015] text-white"
                          : "bg-[#F5F7FA] text-[#4B5565] hover:text-[#0E1015]"
                      }`}
                    >
                      {st}
                    </button>
                  ))}
                </div>

                <div className="relative w-full sm:w-64">
                  <Search className="w-3.5 h-3.5 text-[#6E7687] absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={orderSearch}
                    onChange={(e) => setOrderSearch(e.target.value)}
                    placeholder="Search order or client..."
                    className="w-full pl-8 pr-3 py-1.5 text-xs border border-[#DDE2EC] rounded-lg bg-[#FAFAFC]"
                  />
                </div>
              </div>

              {filteredOrders.length === 0 ? (
                <div className="bg-white border border-[#E2E6EE] rounded-xl p-10 text-center text-sm text-[#6E7687]">
                  {loadingData ? "Loading orders..." : "No matching orders found."}
                </div>
              ) : (
                filteredOrders.map((order) => {
                  const cleanPhone = (order.phone || "").replace(/[^\d]/g, "");
                  const waUrl = cleanPhone
                    ? `https://wa.me/${cleanPhone}?text=${encodeURIComponent(
                        `Hello ${order.first_name}, thank you for your Lujain Atelier order (${order.order_number}).`
                      )}`
                    : "";

                  return (
                    <div
                      key={order.id}
                      className="bg-white border border-[#E2E6EE] rounded-xl p-5 shadow-xs"
                    >
                      <div className="flex flex-wrap items-start justify-between gap-4 pb-4 border-b border-[#ECEFF4]">
                        <div>
                          <div className="flex items-center gap-2.5">
                            <span className="font-mono text-sm font-semibold text-[#0E1015]">
                              {order.order_number}
                            </span>
                            <span
                              className={`text-[11px] uppercase tracking-wider px-2.5 py-0.5 rounded-full border ${
                                STATUS_BADGE_STYLES[order.status] ||
                                "bg-gray-100 text-gray-700 border-gray-200"
                              }`}
                            >
                              {order.status}
                            </span>
                          </div>
                          <p className="text-xs text-[#6E7687] mt-1">
                            {new Date(order.created_at).toLocaleString()} ·{" "}
                            {order.payment_method.toUpperCase()}
                          </p>
                        </div>

                        <div className="flex items-center gap-3">
                          <span className="text-base font-semibold">
                            {Number(order.total).toLocaleString()} {order.currency}
                          </span>
                          <select
                            aria-label={`Status for ${order.order_number}`}
                            value={order.status}
                            onChange={(e) =>
                              handleOrderStatusChange(order.id, e.target.value)
                            }
                            className="text-xs border border-[#DDE2EC] rounded-lg px-2.5 py-1.5 bg-white focus:outline-none focus:border-[#0E1015]"
                          >
                            {ORDER_STATUSES.map((st) => (
                              <option key={st} value={st}>
                                {st.charAt(0).toUpperCase() + st.slice(1)}
                              </option>
                            ))}
                          </select>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4 text-xs">
                        <div className="space-y-1 text-[#4B5565]">
                          <p className="font-semibold text-[#0E1015]">
                            {order.first_name} {order.last_name}
                          </p>
                          <p>{order.email}</p>
                          <div className="flex items-center gap-2">
                            <span>{order.phone}</span>
                            {waUrl && (
                              <a
                                href={waUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1 text-emerald-700 hover:underline font-medium"
                              >
                                <MessageCircle className="w-3.5 h-3.5" />
                                WhatsApp
                              </a>
                            )}
                          </div>
                          <p>
                            {order.delivery_address}, {order.city}, {order.country}
                          </p>
                          {order.special_instructions && (
                            <p className="text-[#0E1015] bg-[#FAFAFC] border border-[#ECEFF4] rounded p-2 mt-2">
                              Note: {order.special_instructions}
                            </p>
                          )}
                        </div>

                        <div>
                          <p className="text-[11px] uppercase tracking-wider text-[#6E7687] mb-2">
                            Garments
                          </p>
                          <div className="space-y-2">
                            {(order.items || []).map((item) => (
                              <div
                                key={item.id}
                                className="flex items-center justify-between bg-[#FAFAFC] border border-[#ECEFF4] rounded-lg px-3 py-2"
                              >
                                <div>
                                  <p className="font-medium text-[#0E1015]">
                                    {item.product_title}
                                  </p>
                                  <p className="text-[11px] text-[#6E7687]">
                                    Size: {item.size} · Qty: {item.quantity}
                                  </p>
                                </div>
                                <span className="font-medium text-[#0E1015]">
                                  {(
                                    Number(item.price) * Number(item.quantity)
                                  ).toLocaleString()}{" "}
                                  {item.currency}
                                </span>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          )}

          {/* PRODUCTS TAB */}
          {activeTab === "products" && (
            <div className="space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="relative w-full sm:w-72">
                  <Search className="w-3.5 h-3.5 text-[#6E7687] absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={productSearch}
                    onChange={(e) => setProductSearch(e.target.value)}
                    placeholder="Search dresses..."
                    className="w-full pl-8 pr-3 py-2 text-xs border border-[#DDE2EC] rounded-lg bg-white"
                  />
                </div>
                <button
                  type="button"
                  onClick={() => setShowAddForm((prev) => !prev)}
                  className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#0E1015] text-white text-xs uppercase tracking-[0.12em] rounded-lg hover:bg-black/85 transition cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                  {showAddForm ? "Close Form" : "Add New Dress"}
                </button>
              </div>

              {showAddForm && (
                <form
                  onSubmit={handleCreateProduct}
                  className="bg-white border border-[#E2E6EE] rounded-xl p-6 space-y-4 shadow-xs"
                >
                  <h2 className="text-base font-serif tracking-wide">
                    Add New Couture Piece
                  </h2>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs text-[#4B5565] mb-1">
                        Dress Title *
                      </label>
                      <input
                        type="text"
                        required
                        value={formState.title}
                        onChange={(e) =>
                          setFormState({ ...formState, title: e.target.value })
                        }
                        placeholder="e.g. AMIRA SILK ORGANZA KAFTAN"
                        className="w-full px-3 py-2 text-sm border border-[#DDE2EC] rounded-lg"
                      />
                    </div>
                    <div>
                      <label className="block text-xs text-[#4B5565] mb-1">
                        Subtitle
                      </label>
                      <input
                        type="text"
                        value={formState.subtitle}
                        onChange={(e) =>
                          setFormState({ ...formState, subtitle: e.target.value })
                        }
                        placeholder="e.g. Hand-Embroidered Silk With Pearl Trim"
                        className="w-full px-3 py-2 text-sm border border-[#DDE2EC] rounded-lg"
                      />
                    </div>
                    <div>
                      <label className="block text-xs text-[#4B5565] mb-1">
                        Category *
                      </label>
                      <select
                        value={formState.category}
                        onChange={(e) =>
                          setFormState({ ...formState, category: e.target.value })
                        }
                        className="w-full px-3 py-2 text-sm border border-[#DDE2EC] rounded-lg bg-white"
                      >
                        {CATEGORIES.map((c) => (
                          <option key={c} value={c}>
                            {c}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs text-[#4B5565] mb-1">
                        Collection Edit
                      </label>
                      <select
                        value={formState.collectionEdit}
                        onChange={(e) =>
                          setFormState({
                            ...formState,
                            collectionEdit: e.target.value,
                          })
                        }
                        className="w-full px-3 py-2 text-sm border border-[#DDE2EC] rounded-lg bg-white"
                      >
                        {EDITS.map((ed) => (
                          <option key={ed} value={ed}>
                            {ed}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs text-[#4B5565] mb-1">
                        Price (AED) *
                      </label>
                      <input
                        type="number"
                        min="1"
                        required
                        value={formState.priceAed}
                        onChange={(e) =>
                          setFormState({ ...formState, priceAed: e.target.value })
                        }
                        placeholder="1450"
                        className="w-full px-3 py-2 text-sm border border-[#DDE2EC] rounded-lg"
                      />
                    </div>
                    <div>
                      <label className="block text-xs text-[#4B5565] mb-1">
                        Discount % (optional)
                      </label>
                      <input
                        type="number"
                        min="0"
                        max="94"
                        value={formState.discountPercent}
                        onChange={(e) =>
                          setFormState({ ...formState, discountPercent: e.target.value })
                        }
                        placeholder="e.g. 20"
                        className="w-full px-3 py-2 text-sm border border-[#DDE2EC] rounded-lg"
                      />
                    </div>
                    <div>
                      <label className="block text-xs text-[#4B5565] mb-1">
                        Color
                      </label>
                      <input
                        type="text"
                        value={formState.color}
                        onChange={(e) =>
                          setFormState({ ...formState, color: e.target.value })
                        }
                        placeholder="Emerald Green"
                        className="w-full px-3 py-2 text-sm border border-[#DDE2EC] rounded-lg"
                      />
                    </div>
                    <div>
                      <label className="block text-xs text-[#4B5565] mb-1">
                        Fabric
                      </label>
                      <input
                        type="text"
                        value={formState.fabric}
                        onChange={(e) =>
                          setFormState({ ...formState, fabric: e.target.value })
                        }
                        className="w-full px-3 py-2 text-sm border border-[#DDE2EC] rounded-lg"
                      />
                    </div>
                    <div>
                      <label className="block text-xs text-[#4B5565] mb-1">
                        Lead Time / Dispatch
                      </label>
                      <input
                        type="text"
                        value={formState.leadTime}
                        onChange={(e) =>
                          setFormState({ ...formState, leadTime: e.target.value })
                        }
                        className="w-full px-3 py-2 text-sm border border-[#DDE2EC] rounded-lg"
                      />
                    </div>
                    <div>
                      <label className="block text-xs text-[#4B5565] mb-1">
                        Primary Image URL * (or /images/catalog/...)
                      </label>
                      <input
                        type="text"
                        required
                        value={formState.primaryImage}
                        onChange={(e) =>
                          setFormState({
                            ...formState,
                            primaryImage: e.target.value,
                          })
                        }
                        placeholder="/images/catalog/midnight-bloom-primary.jpg"
                        className="w-full px-3 py-2 text-sm border border-[#DDE2EC] rounded-lg"
                      />
                    </div>
                    <div>
                      <label className="block text-xs text-[#4B5565] mb-1">
                        Hover Image URL (2nd angle, optional)
                      </label>
                      <input
                        type="text"
                        value={formState.hoverImage}
                        onChange={(e) =>
                          setFormState({
                            ...formState,
                            hoverImage: e.target.value,
                          })
                        }
                        placeholder="/images/catalog/midnight-bloom-hover.jpg"
                        className="w-full px-3 py-2 text-sm border border-[#DDE2EC] rounded-lg"
                      />
                    </div>
                  </div>

                  {/* Direct Multi-Image Upload from Device (Auto-Compressed) */}
                  <div className="p-4 rounded-xl border border-dashed border-[#C5A059] bg-[#FAFAFC] space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div>
                        <p className="text-xs font-semibold text-[#0E1015]">
                          Upload Photos from PC / Phone (Auto-Compressed)
                        </p>
                        <p className="text-[11px] text-[#6E7687]">
                          Select multiple angles at once. Resized to max 1200px WebP (~150 KB each) and saved to Supabase Storage.
                        </p>
                      </div>
                      <label className="inline-flex items-center gap-2 px-4 py-2 bg-[#0E1015] text-white text-xs rounded-lg hover:bg-black/85 transition cursor-pointer">
                        <Upload className="w-3.5 h-3.5" />
                        <span>{uploadingImages ? "Uploading..." : "Choose Images"}</span>
                        <input
                          type="file"
                          accept="image/*"
                          multiple
                          disabled={uploadingImages}
                          onChange={handleImageFilesUpload}
                          className="hidden"
                        />
                      </label>
                    </div>

                    {[formState.primaryImage, formState.hoverImage, ...formState.extraImages]
                      .map((s) => s.trim())
                      .filter(Boolean).length > 0 && (
                      <div className="flex flex-wrap gap-2.5 pt-1">
                        {[formState.primaryImage, formState.hoverImage, ...formState.extraImages]
                          .map((s) => s.trim())
                          .filter(Boolean)
                          .map((url, idx) => (
                            <div
                              key={`${url}-${idx}`}
                              className="relative w-16 h-20 rounded-lg overflow-hidden border border-[#DDE2EC] bg-white"
                            >
                              <img
                                src={url}
                                alt={`Preview ${idx + 1}`}
                                className="w-full h-full object-cover"
                              />
                              <span className="absolute bottom-0 left-0 right-0 bg-black/65 text-white text-[9px] text-center py-0.5">
                                {idx === 0 ? "Primary" : idx === 1 ? "Hover" : `#${idx + 1}`}
                              </span>
                            </div>
                          ))}
                      </div>
                    )}
                  </div>

                  {/* Additional Gallery Images (3rd, 4th, 5th+ angles) */}
                  <div className="space-y-2 pt-1">
                    <div className="flex items-center justify-between">
                      <label className="block text-xs text-[#4B5565]">
                        Additional Gallery Images (3rd, 4th, 5th+ angles)
                      </label>
                      <button
                        type="button"
                        onClick={() =>
                          setFormState((prev) => ({
                            ...prev,
                            extraImages: [...prev.extraImages, ""],
                          }))
                        }
                        className="inline-flex items-center gap-1 text-[11px] font-medium px-2.5 py-1 rounded border border-[#DDE2EC] bg-[#FAFAFC] hover:bg-[#ECEEF3] cursor-pointer"
                      >
                        <Plus className="w-3 h-3" />
                        Add Image URL
                      </button>
                    </div>
                    {formState.extraImages.map((imgUrl, idx) => (
                      <div key={idx} className="flex items-center gap-2">
                        <input
                          type="text"
                          value={imgUrl}
                          onChange={(e) => {
                            const next = [...formState.extraImages];
                            next[idx] = e.target.value;
                            setFormState({ ...formState, extraImages: next });
                          }}
                          placeholder={`Image ${idx + 3} URL (https://... or /images/catalog/...)`}
                          className="flex-1 px-3 py-2 text-sm border border-[#DDE2EC] rounded-lg"
                        />
                        <button
                          type="button"
                          onClick={() =>
                            setFormState((prev) => ({
                              ...prev,
                              extraImages: prev.extraImages.filter((_, i) => i !== idx),
                            }))
                          }
                          className="p-2 rounded border border-rose-200 text-rose-600 hover:bg-rose-50 cursor-pointer"
                          aria-label="Remove image"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    ))}
                  </div>

                  <div>
                    <label className="block text-xs text-[#4B5565] mb-1">
                      Description
                    </label>
                    <textarea
                      rows={3}
                      value={formState.description}
                      onChange={(e) =>
                        setFormState({ ...formState, description: e.target.value })
                      }
                      placeholder="Describe craftsmanship, silhouette, and occasion..."
                      className="w-full px-3 py-2 text-sm border border-[#DDE2EC] rounded-lg"
                    />
                  </div>

                  <div className="flex justify-end gap-3">
                    <button
                      type="button"
                      onClick={() => setShowAddForm(false)}
                      className="px-4 py-2 text-xs border border-[#DDE2EC] rounded-lg cursor-pointer"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      disabled={savingProduct}
                      className="px-5 py-2 bg-[#0E1015] text-white text-xs uppercase tracking-[0.12em] rounded-lg hover:bg-black/85 transition cursor-pointer disabled:opacity-60"
                    >
                      {savingProduct ? "Saving..." : "Publish Dress"}
                    </button>
                  </div>
                </form>
              )}

              <div className="bg-white border border-[#E2E6EE] rounded-xl overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead className="bg-[#FAFAFC] border-b border-[#ECEFF4] text-[#6E7687] uppercase tracking-wider">
                      <tr>
                        <th className="px-4 py-3">Piece</th>
                        <th className="px-4 py-3">Category</th>
                        <th className="px-4 py-3">Price</th>
                        <th className="px-4 py-3">Status</th>
                        <th className="px-4 py-3 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#ECEFF4]">
                      {filteredProducts.map((row) => {
                        const detailsObj =
                          row.details && !Array.isArray(row.details) && typeof row.details === "object"
                            ? row.details
                            : {};
                        const compareAt =
                          typeof detailsObj.compareAtAed === "number" ? detailsObj.compareAtAed : null;
                        const saleBadge =
                          typeof detailsObj.saleBadge === "string" ? detailsObj.saleBadge : null;

                        return (
                        <tr key={row.id} className="hover:bg-[#FAFAFC]">
                          <td className="px-4 py-3">
                            <div className="flex items-center gap-3">
                              <img
                                src={row.primary_image}
                                alt={row.title}
                                className="w-10 h-12 object-cover rounded border border-[#E2E6EE]"
                              />
                              <div>
                                <Link
                                  href={`/products/${row.slug}`}
                                  target="_blank"
                                  className="font-medium text-[#0E1015] hover:underline"
                                >
                                  {row.title}
                                </Link>
                                <p className="text-[11px] text-[#6E7687]">
                                  {row.color || "Standard"} · {row.collection_edit || "Atelier"}
                                </p>
                              </div>
                            </div>
                          </td>
                          <td className="px-4 py-3 text-[#4B5565]">{row.category}</td>
                          <td className="px-4 py-3 font-medium">
                            <div>AED {Number(row.price_aed).toLocaleString()}</div>
                            {compareAt && compareAt > Number(row.price_aed) && (
                              <div className="flex items-center gap-1.5 mt-0.5">
                                <span className="line-through text-[11px] text-[#8C93A3] font-normal">
                                  AED {compareAt.toLocaleString()}
                                </span>
                                {saleBadge && (
                                  <span className="text-[10px] px-1.5 py-0.5 rounded bg-rose-50 text-rose-700 border border-rose-200 font-semibold">
                                    {saleBadge}
                                  </span>
                                )}
                              </div>
                            )}
                          </td>
                          <td className="px-4 py-3">
                            <span
                              className={`inline-block px-2 py-0.5 rounded-full text-[11px] border ${
                                row.is_active
                                  ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                                  : "bg-gray-100 text-gray-600 border-gray-200"
                              }`}
                            >
                              {row.is_active ? "Active" : "Hidden"}
                            </span>
                          </td>
                          <td className="px-4 py-3 text-right">
                            <div className="inline-flex items-center gap-2">
                              <button
                                type="button"
                                onClick={() => {
                                  setDiscountModalRow(row);
                                  setDiscountInput(
                                    saleBadge ? saleBadge.replace(/[^\d]/g, "") : ""
                                  );
                                }}
                                title="Set or remove discount"
                                className="inline-flex items-center gap-1 px-2 py-1 rounded border border-[#DDE2EC] bg-[#F5F6F9] text-[#0E1015] hover:bg-[#ECEEF3] text-[11px] font-medium cursor-pointer"
                              >
                                <Tag className="w-3 h-3" />
                                Discount
                              </button>
                              <button
                                type="button"
                                onClick={() => handleToggleActive(row)}
                                title={row.is_active ? "Hide from store" : "Show on store"}
                                className="p-1.5 rounded border border-[#DDE2EC] hover:bg-gray-100 cursor-pointer"
                              >
                                {row.is_active ? (
                                  <EyeOff className="w-3.5 h-3.5" />
                                ) : (
                                  <Eye className="w-3.5 h-3.5" />
                                )}
                              </button>
                              <button
                                type="button"
                                onClick={() => handleDeleteProduct(row)}
                                title="Delete product"
                                className="p-1.5 rounded border border-rose-200 text-rose-600 hover:bg-rose-50 cursor-pointer"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </td>
                        </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* CUSTOMERS TAB */}
          {activeTab === "customers" && (
            <div className="bg-white border border-[#E6EAEF] rounded-xl overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="bg-[#FAFAFC] border-b border-[#ECEFF4] text-[#6E7687] uppercase tracking-wider">
                    <tr>
                      <th className="px-4 py-3">Client</th>
                      <th className="px-4 py-3">Contact</th>
                      <th className="px-4 py-3">Location</th>
                      <th className="px-4 py-3">Orders</th>
                      <th className="px-4 py-3 text-right">Total Spent</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#ECEFF4]">
                    {customers.map((c) => {
                      const cleanPhone = (c.phone || "").replace(/[^\d]/g, "");
                      return (
                        <tr key={c.key} className="hover:bg-[#FAFAFC]">
                          <td className="px-4 py-3 font-medium text-[#0E1015]">
                            {c.name}
                          </td>
                          <td className="px-4 py-3 text-[#4B5565]">
                            <div>{c.email}</div>
                            <div className="text-[11px] text-[#6E7687] flex items-center gap-2 mt-0.5">
                              <span>{c.phone}</span>
                              {cleanPhone && (
                                <a
                                  href={`https://wa.me/${cleanPhone}`}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="text-emerald-700 hover:underline"
                                >
                                  WhatsApp
                                </a>
                              )}
                            </div>
                          </td>
                          <td className="px-4 py-3 text-[#4B5565]">
                            {c.city}, {c.country}
                          </td>
                          <td className="px-4 py-3 font-medium">{c.orderCount}</td>
                          <td className="px-4 py-3 text-right font-semibold text-[#0E1015]">
                            AED {c.totalSpent.toLocaleString()}
                          </td>
                        </tr>
                      );
                    })}
                    {customers.length === 0 && (
                      <tr>
                        <td colSpan={5} className="px-4 py-10 text-center text-[#6E7687]">
                          {loadingData ? "Loading clients..." : "No clients yet."}
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* INQUIRIES TAB */}
          {activeTab === "inquiries" && (
            <div className="space-y-4">
              {/* Filter Bar */}
              <div className="bg-white border border-[#E6EAEF] rounded-xl p-4 flex flex-col sm:flex-row gap-3 items-stretch sm:items-center justify-between">
                <div className="relative flex-1 max-w-md">
                  <Search className="w-4 h-4 text-[#6E7687] absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={inquirySearch}
                    onChange={(e) => setInquirySearch(e.target.value)}
                    placeholder="Search by name, email, phone, or message..."
                    className="w-full pl-9 pr-3 py-2 text-xs bg-[#FAFAFC] border border-[#DDE2EC] rounded-lg focus:outline-none focus:border-[#0E1015]"
                  />
                </div>
                <div className="flex items-center gap-2">
                  <select
                    value={inquiryTypeFilter}
                    onChange={(e) => setInquiryTypeFilter(e.target.value)}
                    className="px-3 py-2 text-xs bg-[#FAFAFC] border border-[#DDE2EC] rounded-lg focus:outline-none focus:border-[#0E1015]"
                  >
                    <option value="all">All Inquiry Types ({inquiries.length})</option>
                    {inquiryTypes.map((type) => (
                      <option key={type} value={type}>
                        {type}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Inquiries List */}
              {filteredInquiries.length === 0 ? (
                <div className="bg-white border border-[#E6EAEF] rounded-xl px-6 py-12 text-center text-xs text-[#6E7687]">
                  {loadingData
                    ? "Loading client inquiries..."
                    : inquiries.length === 0
                      ? "No contact form messages yet."
                      : "No inquiries match your filter."}
                </div>
              ) : (
                <div className="space-y-3">
                  {filteredInquiries.map((inq) => {
                    const cleanPhone = (inq.phone || "").replace(/[^\d]/g, "");
                    const dateLabel = inq.created_at
                      ? new Date(inq.created_at).toLocaleString("en-AE", {
                          dateStyle: "medium",
                          timeStyle: "short",
                        })
                      : "";
                    return (
                      <div
                        key={inq.id}
                        className="bg-white border border-[#E6EAEF] rounded-xl p-5 hover:border-[#C5A059]/60 transition-colors"
                      >
                        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 mb-3">
                          <div>
                            <div className="flex flex-wrap items-center gap-2">
                              <h3 className="text-sm font-semibold text-[#0E1015]">
                                {inq.full_name}
                              </h3>
                              {inq.inquiry_type && (
                                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-[#F7F3EA] text-[#8E6F32] border border-[#E6D7B5]">
                                  {inq.inquiry_type}
                                </span>
                              )}
                            </div>
                            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 mt-1 text-xs text-[#6E7687]">
                              <a
                                href={`mailto:${inq.email}`}
                                className="hover:text-[#0E1015] hover:underline"
                              >
                                {inq.email}
                              </a>
                              {inq.phone && <span>{inq.phone}</span>}
                              {cleanPhone && (
                                <a
                                  href={`https://wa.me/${cleanPhone}`}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="inline-flex items-center gap-1 text-emerald-700 hover:underline font-medium"
                                >
                                  <MessageCircle className="w-3.5 h-3.5" />
                                  WhatsApp
                                </a>
                              )}
                            </div>
                          </div>

                          <div className="flex items-center gap-3 self-start">
                            {dateLabel && (
                              <span className="text-[11px] text-[#6E7687] whitespace-nowrap">
                                {dateLabel}
                              </span>
                            )}
                            <button
                              type="button"
                              onClick={() => deleteInquiry(inq.id)}
                              title="Delete inquiry"
                              className="p-1.5 rounded-lg text-[#6E7687] hover:text-rose-600 hover:bg-rose-50 transition-colors"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </div>

                        <p className="text-xs leading-relaxed text-[#2D333F] bg-[#FAFAFC] border border-[#ECEFF4] rounded-lg p-3.5 whitespace-pre-wrap">
                          {inq.message}
                        </p>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          )}

          {/* PROMO CODES TAB */}
          {activeTab === "promos" && (
            <div className="space-y-6">
              <form
                onSubmit={handleCreatePromo}
                className="bg-white border border-[#E6EAEF] rounded-xl p-5 flex flex-wrap items-end gap-4"
              >
                <div className="flex-1 min-w-[180px]">
                  <label className="block text-xs font-medium text-[#4B5565] mb-1">
                    Promo Code *
                  </label>
                  <input
                    type="text"
                    required
                    value={newPromoCode}
                    onChange={(e) => setNewPromoCode(e.target.value.toUpperCase())}
                    placeholder="e.g. LUJAIN15"
                    className="w-full px-3 py-2 text-sm border border-[#DDE2EC] rounded-lg uppercase"
                  />
                </div>
                <div className="w-44">
                  <label className="block text-xs font-medium text-[#4B5565] mb-1">
                    Discount (%) *
                  </label>
                  <input
                    type="number"
                    min="1"
                    max="90"
                    required
                    value={newPromoDiscount}
                    onChange={(e) => setNewPromoDiscount(e.target.value)}
                    placeholder="e.g. 15"
                    className="w-full px-3 py-2 text-sm border border-[#DDE2EC] rounded-lg"
                  />
                </div>
                <button
                  type="submit"
                  disabled={savingPromo}
                  className="px-5 py-2.5 bg-[#0E1015] text-white text-xs uppercase tracking-[0.12em] rounded-lg hover:bg-black/85 transition cursor-pointer disabled:opacity-60"
                >
                  {savingPromo ? "Creating..." : "Create Promo Code"}
                </button>
              </form>

              <div className="bg-white border border-[#E6EAEF] rounded-xl overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead className="bg-[#FAFAFC] border-b border-[#ECEFF4] text-[#6E7687] uppercase tracking-wider">
                      <tr>
                        <th className="px-4 py-3">Code</th>
                        <th className="px-4 py-3">Discount</th>
                        <th className="px-4 py-3">Status</th>
                        <th className="px-4 py-3">Created</th>
                        <th className="px-4 py-3 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#ECEFF4]">
                      {promoCodes.map((promo) => (
                        <tr key={promo.id} className="hover:bg-[#FAFAFC]">
                          <td className="px-4 py-3 font-mono font-semibold text-[#0E1015]">
                            {promo.code}
                          </td>
                          <td className="px-4 py-3 font-medium text-[#0E1015]">
                            {promo.discountPercent}% OFF
                          </td>
                          <td className="px-4 py-3">
                            <span
                              className={`inline-block px-2 py-0.5 rounded-full text-[11px] border ${
                                promo.isActive
                                  ? "bg-[#F5F6F9] text-[#0E1015] border-[#C5A059]"
                                  : "bg-gray-100 text-gray-600 border-gray-200"
                              }`}
                            >
                              {promo.isActive ? "Active" : "Paused"}
                            </span>
                          </td>
                          <td className="px-4 py-3 text-[#6E7687]">
                            {new Date(promo.createdAt).toLocaleDateString()}
                          </td>
                          <td className="px-4 py-3 text-right">
                            <div className="inline-flex items-center gap-2">
                              <button
                                type="button"
                                onClick={() => handleTogglePromo(promo)}
                                className="px-2.5 py-1 rounded border border-[#DDE2EC] hover:bg-[#F5F6F9] text-[11px] cursor-pointer"
                              >
                                {promo.isActive ? "Pause" : "Activate"}
                              </button>
                              <button
                                type="button"
                                onClick={() => handleDeletePromo(promo)}
                                title="Delete promo code"
                                className="p-1.5 rounded border border-rose-200 text-rose-600 hover:bg-rose-50 cursor-pointer"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                      {promoCodes.length === 0 && (
                        <tr>
                          <td colSpan={5} className="px-4 py-10 text-center text-[#6E7687]">
                            No promo codes created yet. Add one above (e.g. LUJAIN15).
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}
        </main>
      </div>

      {/* Discount Modal */}
      {discountModalRow && (() => {
        const dObj =
          discountModalRow.details &&
          !Array.isArray(discountModalRow.details) &&
          typeof discountModalRow.details === "object"
            ? discountModalRow.details
            : {};
        const baseOriginal =
          typeof dObj.compareAtAed === "number" && dObj.compareAtAed > 0
            ? dObj.compareAtAed
            : Number(discountModalRow.price_aed);
        const pctNum = Number(discountInput);
        const previewPrice =
          Number.isFinite(pctNum) && pctNum > 0 && pctNum < 95
            ? Math.max(1, Math.round(baseOriginal * (1 - pctNum / 100)))
            : baseOriginal;

        return (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
            <div className="bg-white rounded-xl border border-[#E2E6EE] w-full max-w-md p-6 shadow-2xl space-y-4">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h3 className="text-base font-semibold text-[#0E1015]">
                    Manage Product Discount
                  </h3>
                  <p className="text-xs text-[#6E7687] mt-0.5">
                    {discountModalRow.title}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setDiscountModalRow(null)}
                  className="p-1 text-[#6E7687] hover:text-[#0E1015] cursor-pointer"
                  aria-label="Close"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <form onSubmit={handleApplyDiscount} className="space-y-4">
                <div>
                  <label className="block text-xs font-medium text-[#4B5565] mb-1">
                    Discount Percentage (%)
                  </label>
                  <input
                    type="number"
                    min="1"
                    max="94"
                    required
                    value={discountInput}
                    onChange={(e) => setDiscountInput(e.target.value)}
                    placeholder="e.g. 20"
                    className="w-full px-3 py-2 text-sm border border-[#DDE2EC] rounded-lg"
                  />
                </div>

                <div className="bg-[#F7F9FC] border border-[#E6EAEF] rounded-lg p-3 text-xs flex items-center justify-between">
                  <span className="text-[#6E7687]">
                    Original: <strong>AED {baseOriginal.toLocaleString()}</strong>
                  </span>
                  <span className="text-emerald-700 font-semibold">
                    Sale Price: AED {previewPrice.toLocaleString()}
                  </span>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 pt-2">
                  {typeof dObj.compareAtAed === "number" ? (
                    <button
                      type="button"
                      disabled={savingDiscount}
                      onClick={() => handleClearDiscount(discountModalRow)}
                      className="px-3 py-2 text-xs text-rose-600 border border-rose-200 rounded-lg hover:bg-rose-50 cursor-pointer disabled:opacity-60"
                    >
                      Remove Discount
                    </button>
                  ) : (
                    <span />
                  )}

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setDiscountModalRow(null)}
                      className="px-4 py-2 text-xs border border-[#DDE2EC] rounded-lg cursor-pointer"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      disabled={savingDiscount}
                      className="px-4 py-2 text-xs bg-[#0E1015] text-white rounded-lg hover:bg-black/85 cursor-pointer disabled:opacity-60"
                    >
                      {savingDiscount ? "Saving..." : "Apply Discount"}
                    </button>
                  </div>
                </div>
              </form>
            </div>
          </div>
        );
      })()}
    </div>
  );
}
