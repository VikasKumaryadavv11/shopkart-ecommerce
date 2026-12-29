"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import HeroSlider from "@/components/HeroSlider";
import ProductCard, { Img } from "@/components/ProductCard";
import { ProductSkeleton } from "@/components/States";
import { categories, inr, offPct, type Product } from "@/data/catalog";
import { useStore } from "@/lib/store";

function Rail({ title, items, href, tint, grocery = false, sponsored = false }: { title: string; items: Product[]; href: string; tint: string; grocery?: boolean; sponsored?: boolean }) {
  if (!items.length) return null;
  return (
    <section className={`rounded-3xl p-4 shadow-sm sm:p-5 ${tint}`}>
      <div className="mb-3 flex items-center justify-between">
        <h2 className="text-lg font-black sm:text-xl">{title}</h2>
        <Link href={href} className="rounded-full bg-white px-3 py-1 text-xs font-black text-brand-700 shadow">View All →</Link>
      </div>
      <div className="flex gap-3 overflow-x-auto pb-1 no-scrollbar">
        {items.map((p, i) => <div key={p.slug} className="w-44 shrink-0 sm:w-52"><ProductCard p={p} grocery={grocery} sponsored={sponsored && i % 3 === 0} /></div>)}
      </div>
    </section>
  );
}
function Countdown() {
  const [left, setLeft] = useState("");
  useEffect(() => {
    const tick = () => {
      const end = new Date(); end.setHours(23, 59, 59, 999);
      const ms = Math.max(0, end.getTime() - Date.now());
      const h = Math.floor(ms / 36e5), m = Math.floor(ms % 36e5 / 6e4), sec = Math.floor(ms % 6e4 / 1e3);
      setLeft(`${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}:${String(sec).padStart(2, "0")}`);
    };
    tick(); const t = setInterval(tick, 1000); return () => clearInterval(t);
  }, []);
  return <span className="rounded-lg bg-stone-900 px-2.5 py-1 font-mono text-sm font-black text-yellow-300">{left}</span>;
}

export default function HomePage() {
  const { catalogue, state, allCoupons, showToast, ready } = useStore();
  const byCat = (name: string) => catalogue.filter((p) => p.category === name);
  const top = (arr: Product[], n = 12) => [...arr].sort((a, b) => b.ratingCount - a.ratingCount).slice(0, n);
  const deals = [...catalogue].sort((a, b) => offPct(b) - offPct(a)).slice(0, 12);
  const recent = state.recent.map((s) => catalogue.find((p) => p.slug === s)).filter(Boolean) as Product[];
  const suggested = top(catalogue.filter((p) => p.featured || p.bestSeller), 20);
  const brands = [...new Set(catalogue.map((p) => p.brand))].slice(0, 12);

  if (!ready) return (
    <div className="mx-auto max-w-7xl px-3 py-4 sm:px-6">
      <div className="h-52 animate-pulse rounded-3xl bg-stone-200 dark:bg-stone-800 sm:h-72" />
      <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">{Array.from({ length: 8 }).map((_, i) => <ProductSkeleton key={i} />)}</div>
    </div>
  );

  return (
    <div className="mx-auto max-w-7xl space-y-5 px-3 py-4 sm:px-6">
      <div className="overflow-hidden rounded-full bg-accent-600 py-1.5 text-white">
        <div className="flex w-max animate-marquee gap-10 whitespace-nowrap text-xs font-bold">
          {[0, 1].map((k) => <span key={k} className="flex gap-10">
            <span>NEW YEAR SALE — up to 70% off</span><span>Coupon WELCOME10: extra 10% off</span>
            <span>Free delivery above ₹499</span><span>200+ items in every category</span><span>COD available</span>
          </span>)}
        </div>
      </div>

      <HeroSlider />

      <section className="grid grid-cols-3 gap-2 sm:grid-cols-6" aria-label="Services">
        {[["EMI Store", "/offers"], ["Pay Later", "/account"], ["Gift Cards", "/account"], ["ShopCoins", "/account"], ["Wallet", "/account"], ["Coupons", "/offers"]].map(([label, href]) => (
          <Link key={label} href={href} className="rounded-2xl bg-white px-2 py-3 text-center text-xs font-black shadow-sm ring-1 ring-stone-100 hover:text-accent-600 dark:bg-stone-900 dark:ring-stone-800">{label}</Link>
        ))}
      </section>

      <section>
        <h2 className="mb-3 text-lg font-black sm:text-xl">Shop by Category <span className="text-sm font-bold text-accent-600">· 200+ items each</span></h2>
        <div className="grid grid-cols-3 gap-3 sm:grid-cols-4 lg:grid-cols-6">
          {categories.map((c) => (
            <Link key={c.slug} href={c.slug === "travel" ? "/travel" : `/products?cat=${c.slug}`}
              className="group overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-stone-100 transition hover:shadow-lg dark:bg-stone-900 dark:ring-stone-800">
              <div className="aspect-[4/3] overflow-hidden"><Img src={c.image} alt={c.name} className="h-full w-full object-cover transition duration-500 group-hover:scale-110" /></div>
              <div className="p-2.5">
                <p className="text-sm font-black">{c.name}</p>
                <p className="text-[11px] font-bold text-green-600">{byCat(c.name).length}+ items</p>
                <p className="line-clamp-1 text-[11px] text-stone-500">{c.tagline}</p>
              </div>
            </Link>
          ))}
          <Link href="/offers" className="web-pattern grid place-items-center rounded-2xl bg-gradient-to-br from-accent-600 to-brand-900 p-4 text-center text-white shadow-sm">
            <div><p className="text-2xl font-black">70% OFF</p><p className="text-xs font-bold">Today&apos;s Offers →</p></div>
          </Link>
        </div>
      </section>

      <section className="rounded-3xl bg-gradient-to-r from-red-100 via-pink-50 to-blue-100 p-4 shadow-sm dark:from-stone-900 dark:to-stone-900 sm:p-5">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-lg font-black sm:text-xl">Deals of the Day</h2>
          <div className="flex items-center gap-2 text-xs font-black">Ends in <Countdown />
            <Link href="/offers" className="rounded-full bg-white px-3 py-1 text-brand-700 shadow">View All →</Link></div>
        </div>
        <div className="flex gap-3 overflow-x-auto pb-1 no-scrollbar">
          {deals.map((p, i) => <div key={p.slug} className="w-44 shrink-0 sm:w-52"><ProductCard p={p} sponsored={i % 4 === 0} /></div>)}
        </div>
      </section>

      <section>
        <h2 className="mb-3 text-lg font-black">Shop by Price</h2>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {[499, 999, 2499, 9999].map((n) => (
            <Link key={n} href={`/products?max=${n}`}
              className="web-pattern rounded-3xl bg-gradient-to-br from-brand-700 to-brand-900 p-5 text-white shadow-sm transition hover:scale-[1.02]">
              <p className="text-xs font-bold text-yellow-300">Best picks</p>
              <p className="text-2xl font-black">Under {inr(n)}</p>
              <p className="mt-1 text-xs text-white/80">{catalogue.filter((p) => p.price <= n).length}+ items →</p>
            </Link>
          ))}
        </div>
      </section>

      {recent.length > 0 && <Rail title="Recently Viewed" items={recent} href="/account" tint="bg-blue-50 dark:bg-stone-900" />}
      <Rail title="Best Sellers" items={top(catalogue.filter((p) => p.bestSeller))} href="/products" tint="bg-amber-50 dark:bg-stone-900" />
      <Rail title="New Arrivals" items={top(catalogue.filter((p) => p.isNew))} href="/products" tint="bg-purple-50 dark:bg-stone-900" />
      <Rail title="Spotlight — Vikas, still looking for these?" items={top([...byCat("Electronics"), ...byCat("Fashion")])} href="/products" tint="bg-gradient-to-r from-red-100 via-pink-50 to-blue-100 dark:from-stone-900 dark:to-stone-900" sponsored />
      <Rail title="Quick Grocery — Delivery in 12 Minutes" items={top(byCat("Grocery"), 14)} href="/products?cat=grocery" grocery tint="bg-green-50 dark:bg-stone-900" />
      <Rail title="Beauty Bonanza" items={top(byCat("Beauty"))} href="/products?cat=beauty" tint="bg-pink-50 dark:bg-stone-900" />
      <Rail title="Mobiles & Electronics Fest" items={top([...byCat("Mobiles"), ...byCat("Electronics")])} href="/products?cat=mobiles" tint="bg-blue-50 dark:bg-stone-900" />
      <Rail title="Travel Deals — Flights, Hotels & Packages" items={top(byCat("Travel"))} href="/travel" tint="bg-sky-50 dark:bg-stone-900" />
      <Rail title="Home, Furniture & Appliances" items={top([...byCat("Home"), ...byCat("Furniture"), ...byCat("Appliances")])} href="/products?cat=home" tint="bg-amber-50 dark:bg-stone-900" />

      <section className="rounded-3xl bg-white p-4 shadow-sm dark:bg-stone-900 sm:p-5">
        <h2 className="text-lg font-black">Top Brands</h2>
        <div className="mt-3 flex flex-wrap gap-2">
          {brands.map((b) => (
            <Link key={b} href={`/products?q=${encodeURIComponent(b)}`}
              className="rounded-full bg-stone-100 px-4 py-2 text-sm font-black hover:bg-yellow-100 dark:bg-stone-800">{b}</Link>
          ))}
        </div>
      </section>

      <section className="rounded-3xl bg-white p-4 shadow-sm dark:bg-stone-900 sm:p-5">
        <div className="mb-3 flex items-center justify-between">
          <h2 className="text-lg font-black sm:text-xl">Coupons &amp; Offers</h2>
          <Link href="/offers" className="text-xs font-black text-brand-700">All offers →</Link>
        </div>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {allCoupons.slice(0, 4).map((c) => (
            <button key={c.code} onClick={() => { navigator.clipboard?.writeText(c.code).catch(() => {}); showToast(`${c.code} copied — apply it in cart`); }}
              className="rounded-2xl border-2 border-dashed border-accent-500/50 bg-red-50 p-4 text-left dark:bg-stone-800">
              <p className="font-black text-accent-600">{c.code}</p>
              <p className="mt-1 text-xs text-stone-600 dark:text-stone-300">{c.desc}</p>
              <p className="mt-2 text-[11px] font-bold text-brand-700">Tap to copy</p>
            </button>
          ))}
        </div>
      </section>

      <section>
        <div className="mb-3 flex items-center justify-between">
          <h2 className="text-lg font-black sm:text-xl">Recommended For You</h2>
          <Link href="/products" className="text-xs font-black text-brand-700">Browse all {catalogue.length}+ items →</Link>
        </div>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
          {suggested.map((p) => <ProductCard key={p.slug} p={p} />)}
        </div>
      </section>

      <section className="rounded-3xl bg-white p-5 text-sm leading-relaxed text-stone-600 shadow-sm dark:bg-stone-900 dark:text-stone-300">
        <h2 className="text-base font-black text-stone-900 dark:text-white">ShopKart — India&apos;s One-Stop Online Store</h2>
        {[
          ["Fashion, Electronics & Mobiles", "200+ items har category mein — kapde, joote, ghadi, smartphone, laptop, headphones sab best price par, COD aur easy return ke saath."],
          ["Grocery, Beauty & Home", "Roz ka saaman 12 minute delivery ke saath, makeup-skincare-perfume, kitchen aur furniture — sab ek hi cart mein."],
          ["Travel Booking", "Flights, hotels, buses aur holiday packages par 40% tak off. Photo par click karke booking detail dekho aur Book Now karo."],
        ].map(([t, d]) => (
          <details key={t} className="mt-2 rounded-2xl bg-stone-50 p-3 dark:bg-stone-800">
            <summary className="cursor-pointer font-black text-stone-800 dark:text-white">{t}</summary>
            <p className="mt-1">{d}</p>
          </details>
        ))}
      </section>
    </div>
  );
}
