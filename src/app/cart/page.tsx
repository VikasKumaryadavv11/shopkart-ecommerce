"use client";
import Link from "next/link";
import { useState } from "react";
import ProductCard, { Img } from "@/components/ProductCard";
import { EmptyState } from "@/components/States";
import { inr } from "@/data/catalog";
import { useStore } from "@/lib/store";

export default function CartPage() {
  const s = useStore();
  const [code, setCode] = useState(""); const [msg, setMsg] = useState(""); const [useCoins, setUseCoins] = useState(false);
  const grocery = s.catalogue.filter((p) => p.category === "Grocery").sort((a, b) => b.ratingCount - a.ratingCount).slice(0, 10);
  const suggested = s.catalogue.filter((p) => p.bestSeller && !s.state.cart.some((l) => l.slug === p.slug)).slice(0, 10);

  if (s.cartDetailed.length === 0) return (
    <div className="mx-auto max-w-7xl px-3 py-6 sm:px-6">
      <h1 className="text-2xl font-black">My Cart</h1>
      <div className="mt-4"><EmptyState title="Your cart is empty" message="Add items from Fashion, Electronics, Grocery, Beauty or Travel — 200+ items in every category." /></div>
      <Link href="/products" className="mx-auto mt-5 block w-fit rounded-2xl bg-accent-600 px-8 py-3 font-black text-white">Start Shopping</Link>
      <h2 className="mb-3 mt-8 text-lg font-black">Quick Grocery — 12 Minutes</h2>
      <div className="flex gap-3 overflow-x-auto pb-1 no-scrollbar">
        {grocery.map((p) => <div key={p.slug} className="w-44 shrink-0 sm:w-52"><ProductCard p={p} grocery /></div>)}
      </div>
    </div>
  );

  return (
    <div className="mx-auto max-w-7xl px-3 py-4 sm:px-6">
      <h1 className="text-2xl font-black">My Cart <span className="text-base font-bold text-stone-500">({s.cartCount} items)</span></h1>
      <div className="mt-3 flex gap-2 text-xs font-black">
        <span className="rounded-xl bg-accent-600 px-4 py-2 text-white">ShopKart ({s.cartCount})</span>
        <Link href="/products?cat=grocery" className="rounded-xl bg-white px-4 py-2 ring-1 ring-stone-200 dark:bg-stone-900 dark:ring-stone-700">Grocery</Link>
        <Link href="/travel" className="rounded-xl bg-white px-4 py-2 ring-1 ring-stone-200 dark:bg-stone-900 dark:ring-stone-700">Travel</Link>
      </div>
      <p className="mt-3 rounded-2xl bg-blue-50 px-4 py-3 text-sm dark:bg-stone-900">
        Delivering to <b>Home</b> · {s.state.city} · Delivery in <b className="text-accent-600">{s.cartDetailed.some((x) => x.product.category === "Grocery") ? "12 mins for grocery, 2-3 days for others" : "2-3 days"}</b>
      </p>
      {s.subtotal < 499 && (
        <div className="mt-3 rounded-2xl bg-white p-4 shadow-sm dark:bg-stone-900">
          <p className="text-sm font-bold">Add items worth <span className="text-accent-600">{inr(499 - s.subtotal)}</span> more for FREE delivery</p>
          <div className="mt-2 h-2 overflow-hidden rounded-full bg-stone-200"><div className="h-full bg-brand-600 transition-all" style={{ width: `${Math.min(100, s.subtotal / 499 * 100)}%` }} /></div>
        </div>
      )}

      <div className="mt-4 grid gap-5 lg:grid-cols-[1fr_380px]">
        <div className="space-y-3">
          {s.cartDetailed.map(({ line, product: p }) => (
            <article key={line.slug + line.variant} className="flex gap-3 rounded-3xl bg-white p-3 shadow-sm dark:bg-stone-900 sm:gap-4 sm:p-4">
              <Link href={`/product/${p.slug}`} className="shrink-0"><Img src={p.image} alt={p.name} className="h-24 w-24 rounded-2xl object-cover sm:h-28 sm:w-28" /></Link>
              <div className="min-w-0 flex-1">
                <Link href={`/product/${p.slug}`} className="line-clamp-2 font-bold hover:text-brand-700">{p.name}</Link>
                <p className="mt-0.5 text-xs text-stone-500">{p.brand} · {line.variant} · {p.category} · Seller: ShopKart Retail ✓ Assured</p>
                <p className="text-xs font-semibold text-green-600">Delivery by {new Date(Date.now() + (p.category === "Grocery" ? 0 : 3) * 864e5).toLocaleDateString("en-IN", { weekday: "short", day: "numeric", month: "short" })}{p.category === "Grocery" ? " · 12 mins" : ""}</p>
                <p className="mt-1"><span className="font-black">{inr(p.price)}</span> <span className="text-xs text-stone-400 line-through">{inr(p.mrp)}</span>
                  <span className="ml-1 text-xs font-black text-green-600">{Math.round((1 - p.price / p.mrp) * 100)}% off</span></p>
                <div className="mt-2 flex flex-wrap items-center gap-2">
                  <div className="flex items-center rounded-xl ring-1 ring-stone-200 dark:ring-stone-700">
                    <button className="h-9 w-9 font-black" aria-label="Decrease" onClick={() => s.setQty(line.slug, line.variant, line.qty - 1)}>−</button>
                    <span className="w-8 text-center font-black">{line.qty}</span>
                    <button className="h-9 w-9 font-black" aria-label="Increase" onClick={() => s.setQty(line.slug, line.variant, Math.min(10, line.qty + 1))}>+</button>
                  </div>
                  <button onClick={() => { s.toggleWish(p.slug); }} className="rounded-xl bg-stone-100 px-3 py-2 text-xs font-black dark:bg-stone-800">Save for Later</button>
                  <button onClick={() => { s.removeLine(line.slug, line.variant); s.showToast("Item removed from cart"); }} className="rounded-xl bg-red-50 px-3 py-2 text-xs font-black text-accent-600 dark:bg-stone-800">Remove</button>
                  <span className="ml-auto font-black">{inr(p.price * line.qty)}</span>
                </div>
              </div>
            </article>
          ))}
          <button onClick={() => { s.clearCart(); s.showToast("Cart cleared"); }} className="text-sm font-bold text-stone-500 underline">Clear cart</button>
        </div>

        <aside className="h-fit rounded-3xl bg-white p-5 shadow dark:bg-stone-900 lg:sticky lg:top-48">
          <h2 className="font-black">Savings Corner</h2>
          {s.state.coupon ? (
            <div className="mt-2 flex items-center justify-between rounded-2xl bg-green-50 px-4 py-3 dark:bg-stone-800">
              <p className="text-sm font-black text-green-700">{s.state.coupon} applied</p>
              <button onClick={() => { s.removeCoupon(); setMsg(""); }} className="text-xs font-black text-accent-600">Remove</button>
            </div>
          ) : (
            <form className="mt-2 flex gap-2" onSubmit={(e) => { e.preventDefault(); setMsg(s.applyCoupon(code)); }}>
              <input value={code} onChange={(e) => setCode(e.target.value.toUpperCase())} placeholder="Coupon code (WELCOME10)"
                className="min-w-0 flex-1 rounded-xl border border-stone-200 px-3 py-2.5 text-sm font-bold uppercase outline-none dark:border-stone-700 dark:bg-stone-800" />
              <button className="rounded-xl bg-brand-700 px-4 py-2.5 text-sm font-black text-white">Apply</button>
            </form>
          )}
          {msg && <p className="mt-2 text-xs font-bold text-green-600">{msg}</p>}
          <div className="mt-3 flex flex-wrap gap-1.5">
            {s.allCoupons.map((c) => (
              <button key={c.code} onClick={() => { setCode(c.code); setMsg(s.applyCoupon(c.code)); }}
                className="rounded-full border border-dashed border-accent-500/60 px-2.5 py-1 text-[11px] font-black text-accent-600">{c.code}</button>
            ))}
          </div>
          <hr className="my-4 border-stone-100 dark:border-stone-800" />
          <dl className="space-y-2 text-sm">
            <div className="flex justify-between"><dt>Price ({s.cartCount} items)</dt><dd className="font-semibold">{inr(s.mrpTotal)}</dd></div>
            <div className="flex justify-between text-green-600"><dt>Discount</dt><dd className="font-semibold">− {inr(s.mrpTotal - s.subtotal)}</dd></div>
            {s.discount > 0 && <div className="flex justify-between text-green-600"><dt>Coupon discount</dt><dd className="font-semibold">− {inr(s.discount)}</dd></div>}
            <div className="flex justify-between"><dt>Delivery</dt><dd className="font-semibold">{s.shipping === 0 ? <span className="text-green-600">FREE</span> : inr(s.shipping)}</dd></div>
            <div className="flex justify-between border-t border-dashed border-stone-200 pt-3 text-lg font-black dark:border-stone-700"><dt>Total Amount</dt><dd>{inr(s.total)}</dd></div>
          </dl>
          <label className="mt-3 flex cursor-pointer items-center gap-2 rounded-xl bg-yellow-50 px-3 py-2.5 text-sm font-bold dark:bg-stone-800">
            <input type="checkbox" checked={useCoins} onChange={(e) => setUseCoins(e.target.checked)} />
            Use ShopCoins ({s.state.orders.length * 50} coins = {inr(s.state.orders.length * 5)} off)
          </label>
          <p className="mt-2 rounded-xl bg-green-50 px-3 py-2 text-center text-sm font-black text-green-700 dark:bg-stone-800">You save {inr(s.savings + (useCoins ? s.state.orders.length * 5 : 0))} on this order</p>
          <Link href="/checkout" className="mt-4 block rounded-2xl bg-accent-600 py-3.5 text-center font-black text-white shadow hover:bg-accent-500">Place Order →</Link>
          <Link href="/products" className="mt-2 block text-center text-sm font-bold text-brand-700">Continue shopping</Link>
        </aside>
      </div>

      <div className="fixed inset-x-0 bottom-16 z-40 border-t border-stone-200 bg-white/95 px-3 py-2.5 backdrop-blur dark:border-stone-800 dark:bg-stone-950/95">
        <div className="mx-auto flex max-w-7xl items-center gap-3">
          <div><p className="text-xs font-bold text-stone-500">Total ({s.cartCount} items)</p>
            <p className="text-lg font-black">{inr(s.total - (useCoins ? s.state.orders.length * 5 : 0))}</p></div>
          <Link href="/checkout" className="ml-auto rounded-2xl bg-accent-600 px-8 py-3.5 font-black text-white shadow">Place Order →</Link>
        </div>
      </div>
      <h2 className="mb-3 mt-8 text-lg font-black">Suggested For You</h2>
      <div className="flex gap-3 overflow-x-auto pb-1 no-scrollbar">
        {suggested.map((p) => <div key={p.slug} className="w-44 shrink-0 sm:w-52"><ProductCard p={p} /></div>)}
      </div>
    </div>
  );
}
