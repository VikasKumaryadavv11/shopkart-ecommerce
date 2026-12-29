"use client";
import Link from "next/link";
import ProductCard from "@/components/ProductCard";
import { categories, offPct } from "@/data/catalog";
import { useStore } from "@/lib/store";

export default function OffersPage() {
  const s = useStore();
  const deals = [...s.catalogue].sort((a, b) => offPct(b) - offPct(a)).slice(0, 20);
  return (
    <div className="mx-auto max-w-7xl px-3 py-4 sm:px-6">
      <div className="web-pattern rounded-3xl bg-gradient-to-r from-accent-600 via-[#c21847] to-brand-900 p-6 text-white sm:p-8">
        <p className="text-xs font-black uppercase tracking-widest text-yellow-300">Value Deals</p>
        <h1 className="mt-1 text-3xl font-black sm:text-4xl">Today&apos;s Biggest Offers</h1>
        <p className="mt-2 max-w-xl text-sm text-white/85">Up to 70% off across Fashion, Electronics, Grocery, Beauty, Travel and more — 200+ items in every category.</p>
      </div>

      <h2 className="mt-6 text-lg font-black">Coupons — tap to copy, apply in cart</h2>
      <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {s.allCoupons.map((c) => (
          <button key={c.code} onClick={() => { navigator.clipboard?.writeText(c.code).catch(() => {}); s.showToast(`${c.code} copied — apply it in cart`); }}
            className="rounded-2xl border-2 border-dashed border-accent-500/50 bg-red-50 p-4 text-left dark:bg-stone-900">
            <p className="text-lg font-black text-accent-600">{c.code}</p>
            <p className="mt-1 text-xs text-stone-600 dark:text-stone-300">{c.desc}</p>
            <p className="mt-2 text-[11px] font-bold text-brand-700">Tap to copy</p>
          </button>
        ))}
      </div>

      <h2 className="mt-6 text-lg font-black">Shop Offers by Category</h2>
      <div className="mt-3 flex gap-2 overflow-x-auto pb-1 no-scrollbar">
        {categories.map((c) => (
          <Link key={c.slug} href={c.slug === "travel" ? "/travel" : `/products?cat=${c.slug}&sort=discount`}
            className="whitespace-nowrap rounded-full bg-white px-4 py-2 text-sm font-black shadow-sm ring-1 ring-stone-100 hover:text-accent-600 dark:bg-stone-900 dark:ring-stone-800">
            {c.name} deals
          </Link>
        ))}
      </div>

      <h2 className="mt-6 text-lg font-black">Highest Discount Deals</h2>
      <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
        {deals.map((p) => <ProductCard key={p.slug} p={p} grocery={p.category === "Grocery"} />)}
      </div>
    </div>
  );
}
