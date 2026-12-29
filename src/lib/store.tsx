"use client";
// Demo-mode store: everything runs in the browser (localStorage).
// Real database + payment gateway connect in later modules — UI/flow stays the same.
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import { coupons as seedCoupons, products as seedProducts, type Product } from "@/data/catalog";

export type CartLine = { slug: string; variant: string; qty: number };
export type Address = { id: string; name: string; phone: string; pin: string; city: string; state: string; line: string };
export type OrderItem = { slug: string; name: string; image: string; variant: string; qty: number; price: number };
export type Order = {
  id: string; date: string; items: OrderItem[]; subtotal: number; discount: number;
  shipping: number; total: number; coupon?: string; payment: string; status: string;
  address: Address; eta: string;
};
export type User = { name: string; email: string; phone: string; role: "customer" | "admin" };
type Coupon = (typeof seedCoupons)[number];

type State = {
  cart: CartLine[]; wishlist: string[]; user: User | null; orders: Order[];
  addresses: Address[]; recent: string[]; city: string; coupon: string | null;
  adminProducts: Product[]; deleted: string[]; priceEdits: Record<string, number>;
  extraCoupons: Coupon[]; reviews: Record<string, { name: string; stars: number; text: string }[]>;
  compare: string[]; giftBalance: number; notif: boolean; qa: Record<string, { q: string; a?: string }[]>;
};
const EMPTY: State = { cart: [], wishlist: [], user: null, orders: [], addresses: [], recent: [], city: "Gorakhpur, Uttar Pradesh", coupon: null, adminProducts: [], deleted: [], priceEdits: {}, extraCoupons: [], reviews: {}, compare: [], giftBalance: 250, notif: true, qa: {} };
const KEY = "shopkart-demo-v1";

type Ctx = {
  ready: boolean; state: State; catalogue: Product[]; allCoupons: Coupon[];
  cartCount: number; cartDetailed: { line: CartLine; product: Product }[];
  subtotal: number; mrpTotal: number; discount: number; shipping: number; total: number; savings: number;
  toast: string; showToast: (m: string) => void;
  addToCart: (slug: string, variant?: string, qty?: number) => void;
  setQty: (slug: string, variant: string, qty: number) => void;
  removeLine: (slug: string, variant: string) => void;
  qtyInCart: (slug: string) => number;
  toggleWish: (slug: string) => void; inWish: (slug: string) => boolean;
  login: (u: User) => void; logout: () => void;
  addAddress: (a: Omit<Address, "id">) => Address; removeAddress: (id: string) => void;
  applyCoupon: (code: string) => string; removeCoupon: () => void;
  placeOrder: (address: Address, payment: string) => Order;
  setOrderStatus: (id: string, status: string) => void;
  setCity: (c: string) => void; markRecent: (slug: string) => void;
  adminAddProduct: (p: Product) => void; adminDeleteProduct: (slug: string) => void;
  adminEditPrice: (slug: string, price: number) => void; adminAddCoupon: (c: Coupon) => void;
  addReview: (slug: string, r: { name: string; stars: number; text: string }) => void;
  clearCart: () => void;
  toggleCompare: (slug: string) => void; setNotif: (v: boolean) => void;
  addGiftCard: (amount: number) => string; askQuestion: (slug: string, q: string) => void;
};
const StoreCtx = createContext<Ctx | null>(null);
export const useStore = () => { const c = useContext(StoreCtx); if (!c) throw new Error("store"); return c; };

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<State>(EMPTY);
  const [ready, setReady] = useState(false);
  const [toast, setToast] = useState("");
  const toastTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    try { const raw = localStorage.getItem(KEY); if (raw) setState({ ...EMPTY, ...JSON.parse(raw) }); } catch {}
    setReady(true);
  }, []);
  useEffect(() => { if (ready) try { localStorage.setItem(KEY, JSON.stringify(state)); } catch {} }, [state, ready]);

  const showToast = useCallback((m: string) => {
    setToast(m); if (toastTimer.current) clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast(""), 2600);
  }, []);
  const patch = useCallback((fn: (s: State) => State) => setState(fn), []);

  const catalogue = useMemo(() => {
    const base = seedProducts.filter((p) => !state.deleted.includes(p.slug))
      .map((p) => state.priceEdits[p.slug] ? { ...p, price: state.priceEdits[p.slug] } : p);
    return [...state.adminProducts.filter((p) => !state.deleted.includes(p.slug)), ...base];
  }, [state.deleted, state.priceEdits, state.adminProducts]);
  const bySlug = useMemo(() => new Map(catalogue.map((p) => [p.slug, p])), [catalogue]);
  const allCoupons = useMemo(() => [...seedCoupons, ...state.extraCoupons], [state.extraCoupons]);

  const cartDetailed = useMemo(() => state.cart
    .map((line) => ({ line, product: bySlug.get(line.slug)! })).filter((x) => x.product), [state.cart, bySlug]);
  const cartCount = cartDetailed.reduce((a, x) => a + x.line.qty, 0);
  const subtotal = cartDetailed.reduce((a, x) => a + x.product.price * x.line.qty, 0);
  const mrpTotal = cartDetailed.reduce((a, x) => a + x.product.mrp * x.line.qty, 0);
  const activeCoupon = allCoupons.find((c) => c.code === state.coupon);
  const discount = activeCoupon && activeCoupon.type === "percent" && subtotal >= activeCoupon.min
    ? Math.min(activeCoupon.cap, Math.round(subtotal * activeCoupon.value / 100)) : 0;
  const shipping = subtotal === 0 ? 0
    : (activeCoupon?.type === "freeship" && subtotal >= activeCoupon.min) || subtotal >= 499 ? 0 : 49;
  const total = subtotal - discount + shipping;
  const savings = mrpTotal - subtotal + discount + (shipping === 0 && subtotal > 0 ? 49 : 0);

  const value: Ctx = {
    ready, state, catalogue, allCoupons, cartCount, cartDetailed,
    subtotal, mrpTotal, discount, shipping, total, savings, toast, showToast,
    addToCart: (slug, variant, qty = 1) => {
      const p = bySlug.get(slug); if (!p) return;
      const v = variant || p.variants[0];
      patch((s) => {
        const ex = s.cart.find((l) => l.slug === slug && l.variant === v);
        return { ...s, cart: ex ? s.cart.map((l) => l === ex ? { ...l, qty: l.qty + qty } : l) : [...s.cart, { slug, variant: v, qty }] };
      });
      showToast("Added to cart");
    },
    setQty: (slug, variant, qty) => patch((s) => ({ ...s, cart: qty <= 0 ? s.cart.filter((l) => !(l.slug === slug && l.variant === variant)) : s.cart.map((l) => l.slug === slug && l.variant === variant ? { ...l, qty } : l) })),
    removeLine: (slug, variant) => patch((s) => ({ ...s, cart: s.cart.filter((l) => !(l.slug === slug && l.variant === variant)) })),
    qtyInCart: (slug) => state.cart.filter((l) => l.slug === slug).reduce((a, l) => a + l.qty, 0),
    toggleWish: (slug) => { const has = state.wishlist.includes(slug); patch((s) => ({ ...s, wishlist: has ? s.wishlist.filter((w) => w !== slug) : [slug, ...s.wishlist] })); showToast(has ? "Removed from wishlist" : "Saved to wishlist"); },
    inWish: (slug) => state.wishlist.includes(slug),
    login: (u) => patch((s) => ({ ...s, user: u })),
    logout: () => patch((s) => ({ ...s, user: null })),
    addAddress: (a) => { const addr = { ...a, id: "addr" + Date.now() }; patch((s) => ({ ...s, addresses: [addr, ...s.addresses] })); return addr; },
    removeAddress: (id) => patch((s) => ({ ...s, addresses: s.addresses.filter((a) => a.id !== id) })),
    applyCoupon: (code) => {
      const c = allCoupons.find((x) => x.code === code.trim().toUpperCase());
      if (!c) return "Invalid coupon code";
      if (subtotal < c.min) return `Add items worth ₹${c.min - subtotal} more to use ${c.code}`;
      patch((s) => ({ ...s, coupon: c.code })); return `${c.code} applied successfully`;
    },
    removeCoupon: () => patch((s) => ({ ...s, coupon: null })),
    placeOrder: (address, payment) => {
      const order: Order = {
        id: "SK" + Date.now().toString().slice(-8), date: new Date().toISOString(),
        items: cartDetailed.map(({ line, product }) => ({ slug: product.slug, name: product.name, image: product.image, variant: line.variant, qty: line.qty, price: product.price })),
        subtotal, discount, shipping, total, coupon: state.coupon || undefined,
        payment, status: "Placed", address,
        eta: new Date(Date.now() + 3 * 864e5).toLocaleDateString("en-IN", { weekday: "short", day: "numeric", month: "short" }),
      };
      patch((s) => ({ ...s, orders: [order, ...s.orders], cart: [], coupon: null }));
      return order;
    },
    setOrderStatus: (id, status) => patch((s) => ({ ...s, orders: s.orders.map((o) => o.id === id ? { ...o, status } : o) })),
    setCity: (c) => patch((s) => ({ ...s, city: c })),
    markRecent: (slug) => patch((s) => ({ ...s, recent: [slug, ...s.recent.filter((r) => r !== slug)].slice(0, 12) })),
    adminAddProduct: (p) => patch((s) => ({ ...s, adminProducts: [p, ...s.adminProducts] })),
    adminDeleteProduct: (slug) => patch((s) => ({ ...s, deleted: [...s.deleted, slug], adminProducts: s.adminProducts.filter((p) => p.slug !== slug) })),
    adminEditPrice: (slug, price) => patch((s) => ({ ...s, priceEdits: { ...s.priceEdits, [slug]: price } })),
    adminAddCoupon: (c) => patch((s) => ({ ...s, extraCoupons: [c, ...s.extraCoupons] })),
    addReview: (slug, r) => patch((s) => ({ ...s, reviews: { ...s.reviews, [slug]: [r, ...(s.reviews[slug] || [])] } })),
    clearCart: () => patch((s) => ({ ...s, cart: [], coupon: null })),
    toggleCompare: (slug) => { const has = state.compare.includes(slug);
      patch((s) => ({ ...s, compare: has ? s.compare.filter((c) => c !== slug) : [...s.compare.slice(-3), slug] }));
      showToast(has ? "Removed from compare" : "Added to compare"); },
    setNotif: (v) => patch((s) => ({ ...s, notif: v })),
    addGiftCard: (amount) => { patch((s) => ({ ...s, giftBalance: s.giftBalance + amount }));
      return "SKGIFT" + Math.random().toString(36).slice(2, 8).toUpperCase(); },
    askQuestion: (slug, q) => patch((s) => ({ ...s, qa: { ...s.qa, [slug]: [{ q, a: "Seller jawab dega jald hi. Quality checked product hai, easy return ke saath." }, ...(s.qa[slug] || [])] } })),
  };
  return (
    <StoreCtx.Provider value={value}>
      {children}
      {toast && <div className="fixed bottom-24 left-1/2 z-[80] -translate-x-1/2 rounded-full bg-brand-900 px-5 py-2.5 text-sm font-semibold text-white shadow-xl animate-fadeUp">{toast}</div>}
    </StoreCtx.Provider>
  );
}
