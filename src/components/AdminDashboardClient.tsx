"use client";

import { useState, useEffect, useCallback } from "react";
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
  pending: "bg-amber-50 text-amber-800 border-amber-200",
  confirmed: "bg-blue-50 text-blue-800 border-blue-200",
  crafting: "bg-purple-50 text-purple-800 border-purple-200",
  shipped: "bg-indigo-50 text-indigo-800 border-indigo-200",
  delivered: "bg-emerald-50 text-emerald-800 border-emerald-200",
  cancelled: "bg-rose-50 text-rose-800 border-rose-200",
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

  const [activeTab, setActiveTab] = useState<"orders" | "products">("orders");
  const [orders, setOrders] = useState<OrderRow[]>([]);
  const [productRows, setProductRows] = useState<ProductDbRow[]>([]);
  const [loadingData, setLoadingData] = useState(false);
  const [statusMessage, setStatusMessage] = useState("");

  // New Product Form State
  const [showAddForm, setShowAddForm] = useState(false);
  const [savingProduct, setSavingProduct] = useState(false);
  const [formState, setFormState] = useState({
    title: "",
    subtitle: "",
    category: "Jalabiyas",
    collectionEdit: "New Arrivals",
    priceAed: "",
    color: "Obsidian Black",
    fabric: "Pure Silk & Chiffon",
    leadTime: "Made to Measure · 7–10 Days",
    primaryImage: "",
    hoverImage: "",
    description: "",
  });

  const loadDashboardData = useCallback(async () => {
    setLoadingData(true);
    try {
      const [ordersRes, productsRes] = await Promise.all([
        fetch("/api/admin/orders", { cache: "no-store" }),
        fetch("/api/products?all=1", { cache: "no-store" }),
      ]);

      if (ordersRes.status === 401 || productsRes.status === 401) {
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
  // and auto-logout after 20 minutes of inactivity.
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
    // Ask for confirmation before updating status to avoid accidental clicks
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
        color: "Obsidian Black",
        fabric: "Pure Silk & Chiffon",
        leadTime: "Made to Measure · 7–10 Days",
        primaryImage: "",
        hoverImage: "",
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

  const totalRevenueAed = orders
    .filter((o) => o.status !== "cancelled")
    .reduce((sum, o) => sum + Number(o.total || 0), 0);
  const pendingCount = orders.filter((o) => o.status === "pending").length;

  return (
    <div className="min-h-screen bg-[#FAFAFC] text-[#0E1015]">
      {/* Top Bar */}
      <header className="bg-[#0E1015] text-white border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-[10px] uppercase tracking-[0.22em] text-[#C5A059]">
              Lujain Atelier · Management
            </p>
            <h1 className="text-lg font-serif tracking-wider">
              LUJAIN ADMIN CONSOLE
            </h1>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={async () => {
                await handleLogout();
                router.push("/");
              }}
              className="inline-flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-md border border-white/20 hover:bg-white/10 transition cursor-pointer"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              Storefront
            </button>
            <button
              type="button"
              onClick={loadDashboardData}
              disabled={loadingData}
              className="inline-flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-md border border-white/20 hover:bg-white/10 transition cursor-pointer"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${loadingData ? "animate-spin" : ""}`} />
              Refresh
            </button>
            <button
              type="button"
              onClick={() => handleLogout()}
              className="inline-flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-md bg-white/10 hover:bg-white/20 transition cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" />
              Sign Out
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        {/* Metrics */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
          <div className="bg-white border border-[#E2E6EE] rounded-xl p-5">
            <p className="text-xs uppercase tracking-[0.12em] text-[#6E7687]">
              Total Orders
            </p>
            <p className="text-2xl font-semibold mt-1">{orders.length}</p>
          </div>
          <div className="bg-white border border-[#E2E6EE] rounded-xl p-5">
            <p className="text-xs uppercase tracking-[0.12em] text-[#6E7687]">
              Pending Orders
            </p>
            <p className="text-2xl font-semibold text-amber-700 mt-1">
              {pendingCount}
            </p>
          </div>
          <div className="bg-white border border-[#E2E6EE] rounded-xl p-5">
            <p className="text-xs uppercase tracking-[0.12em] text-[#6E7687]">
              Active Revenue (AED)
            </p>
            <p className="text-2xl font-semibold text-[#0E1015] mt-1">
              AED {totalRevenueAed.toLocaleString()}
            </p>
          </div>
        </div>

        {/* Tabs & Status Banner */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
          <div className="inline-flex bg-white border border-[#E2E6EE] rounded-lg p-1">
            <button
              type="button"
              onClick={() => setActiveTab("orders")}
              className={`inline-flex items-center gap-2 px-4 py-2 text-xs uppercase tracking-[0.1em] rounded-md transition cursor-pointer ${
                activeTab === "orders"
                  ? "bg-[#0E1015] text-white"
                  : "text-[#4B5565] hover:text-[#0E1015]"
              }`}
            >
              <ShoppingBag className="w-3.5 h-3.5" />
              Orders ({orders.length})
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("products")}
              className={`inline-flex items-center gap-2 px-4 py-2 text-xs uppercase tracking-[0.1em] rounded-md transition cursor-pointer ${
                activeTab === "products"
                  ? "bg-[#0E1015] text-white"
                  : "text-[#4B5565] hover:text-[#0E1015]"
              }`}
            >
              <Package className="w-3.5 h-3.5" />
              Products ({productRows.length})
            </button>
          </div>

          {statusMessage && (
            <span className="text-xs px-3 py-1.5 rounded-md bg-emerald-50 text-emerald-800 border border-emerald-200">
              {statusMessage}
            </span>
          )}
        </div>

        {/* ORDERS TAB */}
        {activeTab === "orders" && (
          <div className="space-y-4">
            {orders.length === 0 ? (
              <div className="bg-white border border-[#E2E6EE] rounded-xl p-10 text-center text-sm text-[#6E7687]">
                {loadingData ? "Loading orders..." : "No orders placed yet."}
              </div>
            ) : (
              orders.map((order) => {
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
            <div className="flex justify-end">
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
                      Hover Image URL (optional)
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
                    {productRows.map((row) => (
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
                                {row.color || "—"} · {row.collection_edit || "—"}
                              </p>
                            </div>
                          </div>
                        </td>
                        <td className="px-4 py-3 text-[#4B5565]">
                          {row.category}
                        </td>
                        <td className="px-4 py-3 font-medium">
                          AED {Number(row.price_aed).toLocaleString()}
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
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
