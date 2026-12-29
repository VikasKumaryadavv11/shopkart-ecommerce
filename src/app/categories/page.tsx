"use client";
import Link from "next/link";
import { useState } from "react";
import ProductCard, { Img } from "@/components/ProductCard";
import { CategoryBadge } from "@/components/Icons";
import { categories } from "@/data/catalog";
import { useStore } from "@/lib/store";

export default function CategoriesPage() {
  const { catalogue } = useStore();
  const [active, setActive] = useState(categories[0].slug);
  const cat = categories.find((c) => c.slug === active)!;
  const items = catalogue.filter((p) => p.category === cat.name);
  const top = [...items].sort((a, b) => b.ratingCount - a.ratingCount).slice(0, 9);
  const href = (sub?: string) => cat.slug === "travel" && !sub ? "/travel" : `/products?cat=${cat.slug}${sub ? `&sub=${encodeURIComponent(sub)}` : ""}`;

  return (
    <div className="mx-auto flex max-w-7xl gap-0 px-0 py-0 sm:px-6 sm:py-4">
      <aside className="sticky top-[168px] h-[calc(100vh-240px)] w-24 shrink-0 overflow-y-auto bg-stone-100 py-2 dark:bg-stone-900 sm:top-[176px] sm:w-36 sm:rounded-3xl">
        {categories.map((c) => (
          <button key={c.slug} onClick={() => setActive(c.slug)}
            className={`flex w-full flex-col items-center gap-1 px-2 py-3 text-center text-[11px] font-bold ${active === c.slug ? "bg-white text-brand-700 shadow-sm dark:bg-stone-950" : "text-stone-600 dark:text-stone-300"}`}>
            <span className={active === c.slug ? "rounded-full ring-2 ring-accent-600 ring-offset-2 dark:ring-offset-stone-950" : ""}><CategoryBadge slug={c.slug} size="h-12 w-12" iconClass="h-7 w-7" /></span>
            {c.name}
            <span className="text-[10px] font-semibold text-green-600">200+ items</span>
          </button>
        ))}
      </aside>

      <section className="min-w-0 flex-1 px-3 py-4 sm:px-5">
        <div className="relative overflow-hidden rounded-3xl">
          <Img src={cat.image} alt={cat.name} className="h-36 w-full object-cover sm:h-48" />
          <div className="web-pattern absolute inset-0 bg-gradient-to-r from-brand-900/90 to-transparent p-5 text-white">
            <h1 className="text-2xl font-black sm:text-3xl">{cat.name}</h1>
            <p className="mt-1 text-sm text-white/85">{cat.tagline}</p>
            <p className="mt-2 w-fit rounded-full bg-yellow-400 px-3 py-1 text-xs font-black text-stone-900">{items.length}+ items available</p>
          </div>
        </div>

        <h2 className="mt-5 font-black">Popular in {cat.name}</h2>
        <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {cat.subs.map((s) => {
            const first = items.find((p) => p.sub === s);
            return (
              <Link key={s} href={href(s)} className="group overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-stone-100 hover:shadow-lg dark:bg-stone-900 dark:ring-stone-800">
                <div className="aspect-[4/3] overflow-hidden">{first && <Img src={first.image} alt={s} className="h-full w-full object-cover transition duration-500 group-hover:scale-110" />}</div>
                <div className="p-3">
                  <p className="text-sm font-black">{s}</p>
                  <p className="text-[11px] font-bold text-green-600">{items.filter((p) => p.sub === s).length} items</p>
                  <span className="mt-1 inline-block rounded bg-green-600 px-1.5 py-0.5 text-[10px] font-black text-white">SALE IS LIVE</span>
                </div>
              </Link>
            );
          })}
        </div>

        <div className="mt-6 flex items-center justify-between">
          <h2 className="font-black">Top {cat.name} Picks</h2>
          <Link href={href()} className="rounded-full bg-accent-600 px-4 py-1.5 text-xs font-black text-white">View all {items.length}+ →</Link>
        </div>
        <div className="mt-3 grid grid-cols-2 gap-3 lg:grid-cols-3">
          {top.map((p) => <ProductCard key={p.slug} p={p} grocery={p.category === "Grocery"} />)}
        </div>
      </section>
    </div>
  );
}
