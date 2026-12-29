"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import ProductCard, { Img } from "@/components/ProductCard";
import { inr } from "@/data/catalog";
import { useStore, type Address } from "@/lib/store";

export default function AccountPage() {
  const s = useStore(); const router = useRouter();
  const [showAddr, setShowAddr] = useState(false);
  const [form, setForm] = useState({ name: "", phone: "", pin: "", city: "Gorakhpur", state: "Uttar Pradesh", line: "" });
  const [err, setErr] = useState("");
  const recent = s.state.recent.map((slug) => s.catalogue.find((p) => p.slug === slug)).filter(Boolean);
  const input = "w-full rounded-xl border border-stone-200 px-3 py-2.5 text-sm outline-none dark:border-stone-700 dark:bg-stone-800";

  if (!s.state.user) return (
    <div className="mx-auto max-w-2xl px-4 py-10 text-center">
      <p className="text-2xl font-black">Hey, Guest</p>
      <p className="mt-2 text-stone-500">Login to see your orders, wishlist, addresses and coupons.</p>
      <Link href="/login" className="mx-auto mt-5 block w-fit rounded-2xl bg-accent-600 px-8 py-3 font-black text-white">Login / Sign Up</Link>
      <div className="mt-6 grid grid-cols-2 gap-3 text-left">
        <Link href="/wishlist" className="rounded-2xl bg-white p-4 font-black shadow-sm dark:bg-stone-900">♥ Wishlist ({s.state.wishlist.length})</Link>
        <Link href="/cart" className="rounded-2xl bg-white p-4 font-black shadow-sm dark:bg-stone-900">Cart ({s.cartCount})</Link>
        <Link href="/offers" className="rounded-2xl bg-white p-4 font-black shadow-sm dark:bg-stone-900">Coupons &amp; Offers</Link>
        <Link href="/categories" className="rounded-2xl bg-white p-4 font-black shadow-sm dark:bg-stone-900">All Categories</Link>
      </div>
    </div>
  );

  const saveAddr = (e: React.FormEvent) => {
    e.preventDefault();
    if (form.name.trim().length < 3) return setErr("Enter full name");
    if (!/^[6-9]\d{9}$/.test(form.phone)) return setErr("Enter valid 10-digit mobile number");
    if (!/^\d{6}$/.test(form.pin)) return setErr("Enter valid 6-digit PIN code");
    if (form.line.trim().length < 8) return setErr("Enter complete address");
    s.addAddress(form as Omit<Address, "id">); setShowAddr(false); setErr(""); s.showToast("Address saved");
  };

  return (
    <div className="mx-auto max-w-7xl px-3 py-4 sm:px-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-2xl font-black">Hey, {s.state.user.name}</h1>
        <div className="flex gap-2">
          {s.state.user.role === "admin" && <Link href="/admin" className="rounded-xl bg-brand-700 px-4 py-2 text-sm font-black text-white">Admin Panel</Link>}
          <button onClick={() => { s.logout(); s.showToast("Logged out"); router.push("/"); }} className="rounded-xl bg-white px-4 py-2 text-sm font-black ring-1 ring-stone-200 dark:bg-stone-900 dark:ring-stone-700">Logout</button>
        </div>
      </div>
      <p className="mt-1 text-sm text-stone-500">{s.state.user.email} · +91 {s.state.user.phone}</p>
      <div className="mt-3 flex items-center justify-between rounded-2xl bg-gradient-to-r from-blue-50 to-pink-50 px-4 py-3 dark:from-stone-900 dark:to-stone-900">
        <p className="text-sm font-bold">Your ShopCoins balance</p>
        <span className="rounded-full bg-yellow-400 px-3 py-1 font-black text-stone-900">{s.state.orders.length * 50} coins</span>
      </div>

      <div className="mt-4 grid grid-cols-2 gap-3">
        <Link href="/orders" className="rounded-2xl bg-white p-4 text-center font-black shadow-sm dark:bg-stone-900">▦ My Orders ({s.state.orders.length})</Link>
        <Link href="/wishlist" className="rounded-2xl bg-white p-4 text-center font-black shadow-sm dark:bg-stone-900">♥ Wishlist ({s.state.wishlist.length})</Link>
      </div>

      <section className="mt-6 rounded-3xl bg-white p-5 shadow-sm dark:bg-stone-900">
        <div className="flex items-center justify-between">
          <h2 className="font-black">My Addresses</h2>
          <button onClick={() => setShowAddr(!showAddr)} className="rounded-xl bg-accent-600 px-4 py-2 text-xs font-black text-white">+ Add Address</button>
        </div>
        {s.state.addresses.length === 0 && !showAddr && <p className="mt-2 text-sm text-stone-500">No saved address yet. Add one for faster checkout.</p>}
        <div className="mt-3 grid gap-3 sm:grid-cols-2">
          {s.state.addresses.map((a) => (
            <div key={a.id} className="rounded-2xl bg-stone-50 p-4 text-sm dark:bg-stone-800">
              <p className="font-black">{a.name} · +91 {a.phone}</p>
              <p className="mt-1 text-stone-600 dark:text-stone-300">{a.line}, {a.city}, {a.state} — {a.pin}</p>
              <button onClick={() => s.removeAddress(a.id)} className="mt-2 text-xs font-black text-accent-600">Remove</button>
            </div>
          ))}
        </div>
        {showAddr && (
          <form onSubmit={saveAddr} className="mt-4 grid gap-2 sm:grid-cols-2">
            <input className={input} placeholder="Full name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
            <input className={input} placeholder="Mobile number" inputMode="numeric" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value.replace(/\D/g, "").slice(0, 10) })} required />
            <input className={input} placeholder="PIN code" inputMode="numeric" value={form.pin} onChange={(e) => setForm({ ...form, pin: e.target.value.replace(/\D/g, "").slice(0, 6) })} required />
            <input className={input} placeholder="City" value={form.city} onChange={(e) => setForm({ ...form, city: e.target.value })} required />
            <input className={`${input} sm:col-span-2`} placeholder="House no, street, landmark" value={form.line} onChange={(e) => setForm({ ...form, line: e.target.value })} required />
            {err && <p className="text-sm font-bold text-accent-600 sm:col-span-2">{err}</p>}
            <button className="rounded-xl bg-brand-700 py-3 font-black text-white sm:col-span-2">Save Address</button>
          </form>
        )}
      </section>

      <section className="mt-6">
        <h2 className="font-black">Coupons &amp; Offers</h2>
        <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {s.allCoupons.map((c) => (
            <button key={c.code} onClick={() => { navigator.clipboard?.writeText(c.code).catch(() => {}); s.showToast(`${c.code} copied`); }}
              className="rounded-2xl border-2 border-dashed border-accent-500/50 bg-red-50 p-4 text-left dark:bg-stone-900">
              <p className="font-black text-accent-600">{c.code}</p><p className="mt-1 text-xs text-stone-600 dark:text-stone-300">{c.desc}</p>
            </button>
          ))}
        </div>
      </section>

      {s.state.orders.length > 0 && (
        <section className="mt-6">
          <div className="flex items-center justify-between"><h2 className="font-black">Recent Orders</h2>
            <Link href="/orders" className="text-xs font-black text-brand-700">View all →</Link></div>
          <div className="mt-3 space-y-2">
            {s.state.orders.slice(0, 3).map((o) => (
              <Link key={o.id} href={`/orders/${o.id}`} className="flex items-center gap-3 rounded-2xl bg-white p-3 shadow-sm dark:bg-stone-900">
                <Img src={o.items[0]?.image || ""} alt="" className="h-14 w-14 rounded-xl object-cover" />
                <div className="min-w-0 flex-1"><p className="truncate text-sm font-bold">{o.items[0]?.name}</p>
                  <p className="text-xs text-stone-500">Order {o.id} · {inr(o.total)}</p></div>
                <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-black text-green-700">{o.status}</span>
              </Link>
            ))}
          </div>
        </section>
      )}

      {recent.length > 0 && (
        <section className="mt-6">
          <h2 className="mb-3 font-black">Recently Viewed</h2>
          <div className="flex gap-3 overflow-x-auto pb-1 no-scrollbar">
            {recent.map((p) => p && <div key={p.slug} className="w-44 shrink-0 sm:w-52"><ProductCard p={p} /></div>)}
          </div>
        </section>
      )}
      <section className="mt-6 grid gap-3 sm:grid-cols-2">
        <div className="rounded-3xl bg-white p-5 shadow-sm dark:bg-stone-900">
          <h2 className="font-black">Rewards &amp; Gift Cards</h2>
          <p className="mt-2 text-sm">ShopCoins: <b>{s.state.orders.length * 50}</b> · Gift card balance: <b>{inr(s.state.giftBalance)}</b></p>
          <div className="mt-3 flex flex-wrap gap-2">
            {[100, 250, 500].map((amt) => (
              <button key={amt} onClick={() => { const code = s.addGiftCard(amt); s.showToast(`Gift card ${code} · ${inr(amt)} add ho gaya`); }}
                className="rounded-xl bg-accent-600 px-4 py-2 text-xs font-black text-white">Buy {inr(amt)} Gift Card</button>
            ))}
          </div>
        </div>
        <div className="rounded-3xl bg-white p-5 shadow-sm dark:bg-stone-900">
          <h2 className="font-black">Notifications &amp; Help</h2>
          <label className="mt-3 flex cursor-pointer items-center justify-between text-sm font-bold">
            Order &amp; offer notifications
            <input type="checkbox" checked={s.state.notif} onChange={(e) => { s.setNotif(e.target.checked); s.showToast(e.target.checked ? "Notifications ON" : "Notifications OFF"); }} className="h-5 w-5 accent-red-600" />
          </label>
          <div className="mt-3 grid grid-cols-2 gap-2 text-sm font-black">
            <Link href="/orders" className="rounded-xl bg-stone-100 px-3 py-2.5 text-center dark:bg-stone-800">Track / Return</Link>
            <button onClick={() => s.showToast("Customer care: 1800-000-0000 (demo) · 24x7")} className="rounded-xl bg-stone-100 px-3 py-2.5 dark:bg-stone-800">24×7 Customer Care</button>
          </div>
        </div>
      </section>
      <p className="mt-6 text-center text-xs text-stone-400">Demo mode: account, orders and addresses browser mein save hote hain. Asli database baad ke module mein connect hoga.</p>
    </div>
  );
}
