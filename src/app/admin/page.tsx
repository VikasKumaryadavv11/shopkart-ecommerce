"use client";
import Link from "next/link";
import { useMemo, useState } from "react";
import { Img } from "@/components/ProductCard";
import { categories, inr, reviewsFor, type Product } from "@/data/catalog";
import { useStore } from "@/lib/store";
import { statusColor } from "@/lib/ui";

const STATUSES = ["Placed", "Confirmed", "Shipped", "Delivered", "Cancelled"];
export default function AdminPage() {
  const s = useStore();
  const [tab, setTab] = useState("dashboard");
  const [q, setQ] = useState("");
  const [form, setForm] = useState({ name: "", brand: "ShopKart", category: "Fashion", sub: "Men", price: "999", mrp: "1999", stock: "50" });
  const [couponForm, setCouponForm] = useState({ code: "", value: "15", cap: "300", min: "999" });
  const input = "w-full rounded-xl border border-stone-200 px-3 py-2.5 text-sm outline-none dark:border-stone-700 dark:bg-stone-800";

  const revenue = s.state.orders.filter((o) => o.status !== "Cancelled").reduce((a, o) => a + o.total, 0);
  const lowStock = s.catalogue.filter((p) => p.stock < 10);
  const catCounts = categories.map((c) => ({ name: c.name, n: s.catalogue.filter((p) => p.category === c.name).length }));
  const maxCat = Math.max(...catCounts.map((c) => c.n), 1);
  const salesBars = useMemo(() => [42, 65, 38, 80, 57, 92, 74].map((v, i) => ({ day: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"][i], v: v + s.state.orders.length * 3 })), [s.state.orders.length]);
  const productRows = s.catalogue.filter((p) => !q || `${p.name} ${p.category} ${p.sub}`.toLowerCase().includes(q.toLowerCase())).slice(0, 30);
  const allReviews = s.catalogue.slice(0, 6).flatMap((p) => reviewsFor(p.slug).slice(0, 1).map((r) => ({ ...r, product: p.name, slug: p.slug })));

  if (s.state.user?.role !== "admin") return (
    <div className="mx-auto max-w-md px-4 py-12 text-center">
      <h1 className="text-2xl font-black">Admin Panel</h1>
      <p className="mt-2 text-stone-500">Admin login se khulega. Demo admin: <b>admin@shopkart.in / admin123</b></p>
      <Link href="/login" className="mx-auto mt-5 block w-fit rounded-2xl bg-accent-600 px-8 py-3 font-black text-white">Go to Login</Link>
    </div>
  );

  const addProduct = (e: React.FormEvent) => {
    e.preventDefault();
    const cat = categories.find((c) => c.name === form.category)!;
    const slug = "admin-" + form.name.toLowerCase().replace(/[^a-z0-9]+/g, "-") + "-" + Date.now().toString().slice(-5);
    const p: Product = {
      id: slug, slug, name: form.name, brand: form.brand, category: form.category, sub: form.sub,
      price: Math.max(1, Number(form.price) || 999), mrp: Math.max(Number(form.price) || 999, Number(form.mrp) || 1999),
      rating: 4.5, ratingCount: 12, image: cat.image, stock: Number(form.stock) || 0,
      variants: ["Standard", "Premium"], badge: "New Launch", isNew: true,
      desc: `${form.name} — newly added by ShopKart admin. Quality checked, easy returns.`,
    };
    s.adminAddProduct(p); s.showToast("Product added — store mein live hai");
    setForm({ ...form, name: "" });
  };

  return (
    <div className="mx-auto max-w-7xl px-3 py-4 sm:px-6">
      <h1 className="text-2xl font-black">Admin Dashboard</h1>
      <p className="text-sm text-stone-500">Demo mode — changes browser mein save hote hain, store par turant dikhte hain.</p>
      <div className="mt-4 flex gap-2 overflow-x-auto no-scrollbar">
        {[["dashboard", "Dashboard"], ["products", `Products (${s.catalogue.length}+)`], ["orders", `Orders (${s.state.orders.length})`], ["coupons", "Coupons & Banners"], ["reviews", "Reviews"]].map(([k, label]) => (
          <button key={k} onClick={() => setTab(k)}
            className={`whitespace-nowrap rounded-xl px-4 py-2 text-sm font-black ${tab === k ? "bg-accent-600 text-white" : "bg-white ring-1 ring-stone-200 dark:bg-stone-900 dark:ring-stone-700"}`}>{label}</button>
        ))}
      </div>

      {tab === "dashboard" && (
        <div className="mt-4 space-y-4">
          <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
            {[[inr(revenue), "Total Sales (demo orders)"], [String(s.state.orders.length), "Orders"], [s.catalogue.length + "+", "Products live"], [String(lowStock.length), "Low-stock items"]].map(([v, l]) => (
              <div key={l} className="rounded-3xl bg-white p-5 shadow-sm dark:bg-stone-900">
                <p className="text-2xl font-black text-brand-700 dark:text-white">{v}</p><p className="mt-1 text-xs font-bold text-stone-500">{l}</p>
              </div>
            ))}
          </div>
          <div className="grid gap-4 lg:grid-cols-2">
            <section className="rounded-3xl bg-white p-5 shadow-sm dark:bg-stone-900">
              <h2 className="font-black">Sales — Last 7 Days</h2>
              <div className="mt-4 flex h-40 items-end gap-2">
                {salesBars.map((b) => (
                  <div key={b.day} className="flex flex-1 flex-col items-center gap-1">
                    <span className="text-[10px] font-bold text-stone-400">{b.v}k</span>
                    <div className="w-full rounded-t-xl bg-gradient-to-t from-brand-700 to-accent-500 transition-all" style={{ height: `${Math.min(100, b.v)}%` }} />
                    <span className="text-[11px] font-bold">{b.day}</span>
                  </div>
                ))}
              </div>
            </section>
            <section className="rounded-3xl bg-white p-5 shadow-sm dark:bg-stone-900">
              <h2 className="font-black">Items per Category (200+ each)</h2>
              <div className="mt-3 space-y-2">
                {catCounts.map((c) => (
                  <div key={c.name} className="flex items-center gap-2 text-xs font-bold">
                    <span className="w-24 shrink-0">{c.name}</span>
                    <div className="h-3 flex-1 overflow-hidden rounded-full bg-stone-100 dark:bg-stone-800">
                      <div className="h-full rounded-full bg-gradient-to-r from-accent-600 to-brand-600" style={{ width: `${c.n / maxCat * 100}%` }} />
                    </div>
                    <span className="w-10 text-right">{c.n}</span>
                  </div>
                ))}
              </div>
            </section>
          </div>
          <section className="rounded-3xl bg-white p-5 shadow-sm dark:bg-stone-900">
            <h2 className="font-black">Low Stock Alert</h2>
            <div className="mt-3 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
              {lowStock.slice(0, 9).map((p) => (
                <Link key={p.slug} href={`/product/${p.slug}`} className="flex items-center gap-2 rounded-2xl bg-red-50 p-2.5 text-sm dark:bg-stone-800">
                  <Img src={p.image} alt="" className="h-11 w-11 rounded-lg object-cover" />
                  <span className="min-w-0 flex-1 truncate font-semibold">{p.name}</span>
                  <span className="font-black text-accent-600">{p.stock} left</span>
                </Link>
              ))}
            </div>
          </section>
        </div>
      )}

      {tab === "products" && (
        <div className="mt-4 grid gap-4 lg:grid-cols-[360px_1fr]">
          <form onSubmit={addProduct} className="h-fit space-y-2 rounded-3xl bg-white p-5 shadow-sm dark:bg-stone-900">
            <h2 className="font-black">Add New Product</h2>
            <input className={input} placeholder="Product name *" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
            <input className={input} placeholder="Brand" value={form.brand} onChange={(e) => setForm({ ...form, brand: e.target.value })} />
            <select className={input} value={form.category} onChange={(e) => { const c = categories.find((x) => x.name === e.target.value)!; setForm({ ...form, category: c.name, sub: c.subs[0] }); }}>
              {categories.map((c) => <option key={c.slug}>{c.name}</option>)}
            </select>
            <select className={input} value={form.sub} onChange={(e) => setForm({ ...form, sub: e.target.value })}>
              {categories.find((c) => c.name === form.category)!.subs.map((x) => <option key={x}>{x}</option>)}
            </select>
            <div className="grid grid-cols-3 gap-2">
              <input className={input} placeholder="Price ₹" inputMode="numeric" value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} />
              <input className={input} placeholder="MRP ₹" inputMode="numeric" value={form.mrp} onChange={(e) => setForm({ ...form, mrp: e.target.value })} />
              <input className={input} placeholder="Stock" inputMode="numeric" value={form.stock} onChange={(e) => setForm({ ...form, stock: e.target.value })} />
            </div>
            <button className="w-full rounded-2xl bg-accent-600 py-3 font-black text-white">Add Product — Live Karo</button>
          </form>
          <section className="rounded-3xl bg-white p-5 shadow-sm dark:bg-stone-900">
            <input className={input} placeholder="Search products to edit / delete…" value={q} onChange={(e) => setQ(e.target.value)} />
            <div className="mt-3 space-y-2">
              {productRows.map((p) => (
                <div key={p.slug} className="flex flex-wrap items-center gap-2 rounded-2xl bg-stone-50 p-2.5 dark:bg-stone-800">
                  <Link href={`/product/${p.slug}`}><Img src={p.image} alt="" className="h-12 w-12 rounded-lg object-cover" /></Link>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-bold">{p.name}</p>
                    <p className="text-xs text-stone-500">{p.category} · {p.sub} · stock {p.stock}</p>
                  </div>
                  <span className="font-black">{inr(p.price)}</span>
                  <button onClick={() => { const v = prompt(`New price for ${p.name} (₹)`, String(p.price)); if (v && Number(v) > 0) { s.adminEditPrice(p.slug, Number(v)); s.showToast("Price updated"); } }}
                    className="rounded-lg bg-brand-700 px-3 py-1.5 text-xs font-black text-white">Edit Price</button>
                  <button onClick={() => { s.adminDeleteProduct(p.slug); s.showToast("Product deleted"); }}
                    className="rounded-lg bg-red-50 px-3 py-1.5 text-xs font-black text-accent-600 dark:bg-stone-900">Delete</button>
                </div>
              ))}
              {productRows.length === 0 && <p className="py-6 text-center text-sm text-stone-500">No products match your search.</p>}
            </div>
          </section>
        </div>
      )}

      {tab === "orders" && (
        <section className="mt-4 rounded-3xl bg-white p-5 shadow-sm dark:bg-stone-900">
          <h2 className="font-black">Orders &amp; Status</h2>
          {s.state.orders.length === 0 ? <p className="mt-3 text-sm text-stone-500">Abhi koi order nahi hai. Store se ek order karke dekho, yahan dikhega.</p> : (
            <div className="mt-3 space-y-2">
              {s.state.orders.map((o) => (
                <div key={o.id} className="flex flex-wrap items-center gap-2 rounded-2xl bg-stone-50 p-3 dark:bg-stone-800">
                  <div className="min-w-0 flex-1">
                    <p className="font-black">{o.id} · {inr(o.total)}</p>
                    <p className="truncate text-xs text-stone-500">{o.address.name}, {o.address.city} · {o.payment} · {o.items.length} item(s)</p>
                  </div>
                  <span className={`rounded-full px-3 py-1 text-xs font-black ${statusColor(o.status)}`}>{o.status}</span>
                  <select value={o.status} onChange={(e) => { s.setOrderStatus(o.id, e.target.value); s.showToast(`Order ${o.id} → ${e.target.value}`); }}
                    className="rounded-xl border border-stone-200 bg-white px-2 py-2 text-xs font-bold dark:border-stone-700 dark:bg-stone-900" aria-label="Change order status">
                    {STATUSES.map((x) => <option key={x}>{x}</option>)}
                  </select>
                  <Link href={`/orders/${o.id}`} className="text-xs font-black text-brand-700">View →</Link>
                </div>
              ))}
            </div>
          )}
        </section>
      )}

      {tab === "coupons" && (
        <div className="mt-4 grid gap-4 lg:grid-cols-2">
          <form className="h-fit space-y-2 rounded-3xl bg-white p-5 shadow-sm dark:bg-stone-900"
            onSubmit={(e) => { e.preventDefault(); if (!couponForm.code.trim()) return;
              s.adminAddCoupon({ code: couponForm.code.trim().toUpperCase(), desc: `${couponForm.value}% off up to ₹${couponForm.cap} on orders above ₹${couponForm.min}`, type: "percent", value: Number(couponForm.value) || 10, cap: Number(couponForm.cap) || 300, min: Number(couponForm.min) || 0 });
              setCouponForm({ ...couponForm, code: "" }); s.showToast("Coupon live ho gaya"); }}>
            <h2 className="font-black">Create Coupon</h2>
            <input className={input} placeholder="Code (e.g. FEST25)" value={couponForm.code} onChange={(e) => setCouponForm({ ...couponForm, code: e.target.value.toUpperCase() })} required />
            <div className="grid grid-cols-3 gap-2">
              <input className={input} placeholder="% off" inputMode="numeric" value={couponForm.value} onChange={(e) => setCouponForm({ ...couponForm, value: e.target.value })} />
              <input className={input} placeholder="Max ₹" inputMode="numeric" value={couponForm.cap} onChange={(e) => setCouponForm({ ...couponForm, cap: e.target.value })} />
              <input className={input} placeholder="Min ₹" inputMode="numeric" value={couponForm.min} onChange={(e) => setCouponForm({ ...couponForm, min: e.target.value })} />
            </div>
            <button className="w-full rounded-2xl bg-accent-600 py-3 font-black text-white">Create Coupon</button>
          </form>
          <section className="rounded-3xl bg-white p-5 shadow-sm dark:bg-stone-900">
            <h2 className="font-black">Live Coupons &amp; Banners</h2>
            <div className="mt-3 space-y-2">
              {s.allCoupons.map((c) => (
                <div key={c.code} className="rounded-2xl border-2 border-dashed border-accent-500/40 bg-red-50 p-3 dark:bg-stone-800">
                  <p className="font-black text-accent-600">{c.code}</p><p className="text-xs text-stone-600 dark:text-stone-300">{c.desc}</p>
                </div>
              ))}
            </div>
            <p className="mt-3 text-xs text-stone-500">Home banners: New Year Sale, Electronics Fest, Grocery, Beauty, Travel — banner click par category khulti hai.</p>
          </section>
        </div>
      )}

      {tab === "reviews" && (
        <section className="mt-4 rounded-3xl bg-white p-5 shadow-sm dark:bg-stone-900">
          <h2 className="font-black">Customer Reviews</h2>
          <div className="mt-3 grid gap-3 md:grid-cols-2">
            {allReviews.map((r, i) => (
              <article key={i} className="rounded-2xl bg-stone-50 p-4 dark:bg-stone-800">
                <p><span className="rounded bg-green-600 px-1.5 py-0.5 text-xs font-bold text-white">{r.stars} ★</span>
                  <span className="ml-2 text-sm font-black">{r.name}</span></p>
                <p className="mt-1 text-sm text-stone-600 dark:text-stone-300">{r.text}</p>
                <Link href={`/product/${r.slug}`} className="mt-2 block truncate text-xs font-bold text-brand-700">{r.product} →</Link>
              </article>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
