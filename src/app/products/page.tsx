"use client";
import Link from "next/link";
import { Suspense, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import ProductCard, { Img } from "@/components/ProductCard";
import { EmptyState, ProductSkeleton } from "@/components/States";
import { categories, inr, offPct } from "@/data/catalog";
import { useStore } from "@/lib/store";

const PAGE = 24;
function Listing() {
  const sp = useSearchParams();
  const { catalogue, ready, addToCart, toggleWish, inWish } = useStore();
  const catSlug = sp.get("cat") || ""; const q = (sp.get("q") || "").toLowerCase();
  const cat = categories.find((c) => c.slug === catSlug);
  const [sub, setSub] = useState(sp.get("sub") || "");
  const [sort, setSort] = useState(sp.get("sort") || "relevance");
  const [brands, setBrands] = useState<string[]>([]);
  const [brandQ, setBrandQ] = useState("");
  const [minP, setMinP] = useState(0);
  const [maxP, setMaxP] = useState(Number(sp.get("max")) || 0);
  const [minOff, setMinOff] = useState(0);
  const [minRating, setMinRating] = useState(0);
  const [onlyStock, setOnlyStock] = useState(false);
  const [freeDel, setFreeDel] = useState(false);
  const [page, setPage] = useState(1);
  const [view, setView] = useState<"grid" | "list">("grid");
  const [filtersOpen, setFiltersOpen] = useState(false);

  const scoped = useMemo(() => {
    let arr = catalogue;
    if (cat) arr = arr.filter((p) => p.category === cat.name);
    if (q) arr = arr.filter((p) => `${p.name} ${p.brand} ${p.category} ${p.sub}`.toLowerCase().includes(q));
    return arr;
  }, [catalogue, cat, q]);
  const brandList = useMemo(() => [...new Set(scoped.map((p) => p.brand))]
    .filter((b) => b.toLowerCase().includes(brandQ.toLowerCase())).slice(0, 12), [scoped, brandQ]);
  const priceCap = useMemo(() => Math.max(1000, ...scoped.map((p) => p.price)), [scoped]);

  const filtered = useMemo(() => {
    let arr = scoped;
    if (sub) arr = arr.filter((p) => p.sub === sub);
    if (brands.length) arr = arr.filter((p) => brands.includes(p.brand));
    if (minP) arr = arr.filter((p) => p.price >= minP);
    if (maxP) arr = arr.filter((p) => p.price <= maxP);
    if (minOff) arr = arr.filter((p) => offPct(p) >= minOff);
    if (minRating) arr = arr.filter((p) => p.rating >= minRating);
    if (onlyStock) arr = arr.filter((p) => p.stock > 0);
    if (freeDel) arr = arr.filter((p) => p.price >= 499);
    const sorted = [...arr];
    if (sort === "price-low") sorted.sort((a, b) => a.price - b.price);
    else if (sort === "price-high") sorted.sort((a, b) => b.price - a.price);
    else if (sort === "newest") sorted.sort((a, b) => Number(b.isNew || false) - Number(a.isNew || false) || b.ratingCount - a.ratingCount);
    else if (sort === "discount") sorted.sort((a, b) => offPct(b) - offPct(a));
    else if (sort === "popularity") sorted.sort((a, b) => b.ratingCount - a.ratingCount);
    else sorted.sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0) || b.rating * Math.log10(b.ratingCount + 10) - a.rating * Math.log10(a.ratingCount + 10));
    return sorted;
  }, [scoped, sub, brands, minP, maxP, minOff, minRating, onlyStock, freeDel, sort]);

  const pages = Math.max(1, Math.ceil(filtered.length / PAGE));
  const cur = Math.min(page, pages);
  const pageItems = filtered.slice((cur - 1) * PAGE, cur * PAGE);
  const title = q ? `Results for “${sp.get("q")}”` : cat ? cat.name : "All Products";
  const chips: [string, () => void][] = [
    ...(sub ? [[sub, () => setSub("")] as [string, () => void]] : []),
    ...brands.map((b) => [b, () => setBrands(brands.filter((x) => x !== b))] as [string, () => void]),
    ...(maxP ? [[`Under ${inr(maxP)}`, () => setMaxP(0)] as [string, () => void]] : []),
    ...(minOff ? [[`${minOff}%+ off`, () => setMinOff(0)] as [string, () => void]] : []),
    ...(minRating ? [[`${minRating}★ & above`, () => setMinRating(0)] as [string, () => void]] : []),
    ...(onlyStock ? [["In stock", () => setOnlyStock(false)] as [string, () => void]] : []),
    ...(freeDel ? [["Free delivery", () => setFreeDel(false)] as [string, () => void]] : []),
  ];
  const clearAll = () => { setSub(""); setBrands([]); setMinP(0); setMaxP(0); setMinOff(0); setMinRating(0); setOnlyStock(false); setFreeDel(false); setPage(1); };
  const sortTabs: [string, string][] = [["relevance", "Relevance"], ["popularity", "Popularity"], ["price-low", "Price — Low to High"], ["price-high", "Price — High to Low"], ["newest", "Newest First"], ["discount", "Discount"]];

  const filterPanel = (
    <div className="space-y-5 text-sm">
      <div>
        <p className="font-black">Categories</p>
        <div className="mt-2 space-y-1">
          {categories.map((c) => (
            <Link key={c.slug} href={c.slug === "travel" ? "/travel" : `/products?cat=${c.slug}`}
              className={`block rounded-lg px-2 py-1.5 font-semibold ${cat?.slug === c.slug ? "bg-red-50 text-accent-600 dark:bg-stone-800" : "text-stone-600 hover:bg-stone-50 dark:text-stone-300 dark:hover:bg-stone-800"}`}>
              {c.name} <span className="text-xs text-green-600">200+</span>
            </Link>
          ))}
        </div>
        {cat && (
          <div className="mt-2 space-y-1 border-t border-stone-100 pt-2 dark:border-stone-800">
            {["", ...cat.subs].map((x) => (
              <button key={x || "all"} onClick={() => { setSub(x); setPage(1); }}
                className={`block w-full rounded-lg px-2 py-1.5 text-left font-semibold ${sub === x ? "bg-brand-700 text-white" : "text-stone-600 hover:bg-stone-50 dark:text-stone-300 dark:hover:bg-stone-800"}`}>
                {x || `All ${cat.name}`}
              </button>
            ))}
          </div>
        )}
      </div>
      <div>
        <p className="font-black">Brand</p>
        <input value={brandQ} onChange={(e) => setBrandQ(e.target.value)} placeholder="Search brand"
          className="mt-2 w-full rounded-xl border border-stone-200 px-3 py-2 text-sm outline-none dark:border-stone-700 dark:bg-stone-800" />
        <div className="mt-2 space-y-1.5">
          {brandList.map((b) => (
            <label key={b} className="flex cursor-pointer items-center gap-2 font-semibold text-stone-600 dark:text-stone-300">
              <input type="checkbox" checked={brands.includes(b)}
                onChange={(e) => { setBrands(e.target.checked ? [...brands, b] : brands.filter((x) => x !== b)); setPage(1); }} /> {b}
            </label>
          ))}
        </div>
      </div>
      <div>
        <p className="font-black">Price</p>
        <input type="range" min={0} max={priceCap} step={100} value={maxP || priceCap}
          onChange={(e) => { setMaxP(Number(e.target.value) >= priceCap ? 0 : Number(e.target.value)); setPage(1); }}
          className="mt-2 w-full accent-red-600" aria-label="Maximum price" />
        <div className="mt-1 flex items-center gap-2">
          <input type="number" value={minP || ""} placeholder="Min ₹" onChange={(e) => setMinP(Number(e.target.value) || 0)}
            className="w-full rounded-xl border border-stone-200 px-2 py-1.5 text-xs dark:border-stone-700 dark:bg-stone-800" />
          <span>to</span>
          <input type="number" value={maxP || ""} placeholder="Max ₹" onChange={(e) => setMaxP(Number(e.target.value) || 0)}
            className="w-full rounded-xl border border-stone-200 px-2 py-1.5 text-xs dark:border-stone-700 dark:bg-stone-800" />
        </div>
        <p className="mt-1 text-xs font-bold text-stone-500">{maxP ? `Up to ${inr(maxP)}` : "Any price"}</p>
      </div>
      <div>
        <p className="font-black">Discount</p>
        <div className="mt-2 space-y-1.5">
          {[0, 30, 50, 60].map((d) => (
            <label key={d} className="flex cursor-pointer items-center gap-2 font-semibold text-stone-600 dark:text-stone-300">
              <input type="radio" name="off" checked={minOff === d} onChange={() => { setMinOff(d); setPage(1); }} />
              {d === 0 ? "All discounts" : `${d}% or more`}
            </label>
          ))}
        </div>
      </div>
      <div>
        <p className="font-black">Customer Ratings</p>
        <div className="mt-2 space-y-1.5">
          {[0, 4, 4.5].map((r) => (
            <label key={r} className="flex cursor-pointer items-center gap-2 font-semibold text-stone-600 dark:text-stone-300">
              <input type="radio" name="rating" checked={minRating === r} onChange={() => { setMinRating(r); setPage(1); }} />
              {r === 0 ? "All ratings" : `${r}★ & above`}
            </label>
          ))}
        </div>
      </div>
      <div>
        <p className="font-black">Availability &amp; Offers</p>
        <label className="mt-2 flex cursor-pointer items-center gap-2 font-semibold text-stone-600 dark:text-stone-300">
          <input type="checkbox" checked={onlyStock} onChange={(e) => { setOnlyStock(e.target.checked); setPage(1); }} /> In stock only
        </label>
        <label className="mt-1.5 flex cursor-pointer items-center gap-2 font-semibold text-stone-600 dark:text-stone-300">
          <input type="checkbox" checked={freeDel} onChange={(e) => { setFreeDel(e.target.checked); setPage(1); }} /> Free delivery items
        </label>
      </div>
      <div className="rounded-2xl bg-blue-50 p-3 text-xs leading-relaxed dark:bg-stone-800">
        <p className="font-black text-brand-700 dark:text-white">Buying Guide</p>
        <p className="mt-1 text-stone-600 dark:text-stone-300">Rating 4★+ aur ShopKart Assured wale item pehle dekho. Photo par click karke poori detail, variants aur reviews check karo, phir Add to Cart karo.</p>
      </div>
    </div>
  );

  return (
    <div className="mx-auto max-w-7xl px-3 py-4 sm:px-6">
      <p className="text-xs font-semibold text-stone-500"><Link href="/" className="hover:text-brand-700">Home</Link> / {cat ? cat.name : "Products"}{sub ? ` / ${sub}` : ""}</p>
      <h1 className="mt-1 text-2xl font-black">{title}</h1>
      <p className="mt-1 text-sm font-semibold text-stone-500">
        Showing {filtered.length === 0 ? 0 : (cur - 1) * PAGE + 1}–{Math.min(cur * PAGE, filtered.length)} of {filtered.length} items
        {cat ? ` · ${cat.tagline}` : ""}
      </p>

      {cat?.slug === "grocery" && (
        <div className="web-pattern mt-3 flex flex-wrap items-center gap-2 rounded-3xl bg-gradient-to-r from-green-600 to-brand-900 px-5 py-4 text-white">
          <p className="text-lg font-black">Quick Grocery — 12 Minutes Delivery</p>
          <span className="rounded-full bg-yellow-400 px-3 py-1 text-xs font-black text-stone-900">Free delivery above ₹499</span>
          <span className="text-xs font-bold text-white/85">Pack size variants har product par · Fresh &amp; quality checked</span>
        </div>
      )}
      <div className="mt-4 grid gap-5 lg:grid-cols-[260px_1fr]">
        <aside className="hidden h-fit rounded-3xl bg-white p-5 shadow-sm dark:bg-stone-900 lg:sticky lg:top-48 lg:block">{filterPanel}</aside>
        <div className="min-w-0">
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar">
            <button onClick={() => setFiltersOpen(true)} className="shrink-0 rounded-full bg-brand-700 px-4 py-2 text-xs font-black text-white lg:hidden">Filters{chips.length ? ` (${chips.length})` : ""}</button>
            {sortTabs.map(([k, label]) => (
              <button key={k} onClick={() => { setSort(k); setPage(1); }}
                className={`whitespace-nowrap rounded-full px-3.5 py-2 text-xs font-black ${sort === k ? "bg-accent-600 text-white" : "bg-white ring-1 ring-stone-200 dark:bg-stone-900 dark:ring-stone-700"}`}>{label}</button>
            ))}
            <span className="ml-auto flex shrink-0 overflow-hidden rounded-full ring-1 ring-stone-200 dark:ring-stone-700">
              {(["grid", "list"] as const).map((v) => (
                <button key={v} onClick={() => setView(v)} className={`px-3 py-2 text-xs font-black capitalize ${view === v ? "bg-brand-700 text-white" : "bg-white dark:bg-stone-900"}`}>{v}</button>
              ))}
            </span>
          </div>
          {chips.length > 0 && (
            <div className="mt-3 flex flex-wrap items-center gap-2">
              {chips.map(([label, clear]) => (
                <button key={label} onClick={clear} className="rounded-full bg-stone-800 px-3 py-1.5 text-xs font-bold text-white">{label} ✕</button>
              ))}
              <button onClick={clearAll} className="text-xs font-black text-accent-600 underline">Clear All</button>
            </div>
          )}

          {!ready ? (
            <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">{Array.from({ length: 9 }).map((_, i) => <ProductSkeleton key={i} />)}</div>
          ) : filtered.length === 0 ? (
            <div className="mt-6"><EmptyState title="No items found" message="Filter badal kar dekho ya search clear karo." />
              <button onClick={clearAll} className="mx-auto mt-4 block rounded-2xl bg-accent-600 px-6 py-3 font-black text-white">Clear All Filters</button></div>
          ) : view === "grid" ? (
            <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
              {pageItems.map((p) => <ProductCard key={p.slug} p={p} grocery={p.category === "Grocery"} />)}
            </div>
          ) : (
            <div className="mt-4 space-y-3">
              {pageItems.map((p) => (
                <article key={p.slug} className="flex gap-3 rounded-3xl bg-white p-3 shadow-sm dark:bg-stone-900 sm:gap-5 sm:p-4">
                  <Link href={`/product/${p.slug}`} className="relative shrink-0">
                    <Img src={p.image} alt={p.name} className="h-32 w-32 rounded-2xl object-cover sm:h-44 sm:w-44" />
                    {p.badge && <span className="absolute left-2 top-2 rounded-md bg-brand-600 px-2 py-0.5 text-[10px] font-black uppercase text-white">{p.badge}</span>}
                  </Link>
                  <div className="min-w-0 flex-1">
                    <Link href={`/product/${p.slug}`} className="line-clamp-2 font-black hover:text-brand-700">{p.name}</Link>
                    <p className="mt-1 text-xs"><span className="rounded bg-green-600 px-1.5 py-0.5 font-bold text-white">{p.rating} ★</span>
                      <span className="ml-1 text-stone-500">{p.ratingCount.toLocaleString("en-IN")} ratings</span>
                      <span className="ml-2 font-bold text-brand-700">✓ ShopKart Assured</span></p>
                    <ul className="mt-2 hidden list-inside list-disc text-xs leading-relaxed text-stone-500 sm:block">
                      <li>{p.brand} · {p.sub} · {p.variants.join(" / ")}</li>
                      <li>{p.stock > 0 ? "In stock, fast delivery" : "Out of stock"} · Easy 7-day returns</li>
                      <li>Exchange offer available · Bank offer: 10% instant discount</li>
                    </ul>
                    <p className="mt-2"><span className="text-xl font-black">{inr(p.price)}</span>{" "}
                      <span className="text-sm text-stone-400 line-through">{inr(p.mrp)}</span>{" "}
                      <span className="font-black text-green-600">{offPct(p)}% off</span></p>
                    <div className="mt-2 flex flex-wrap gap-2">
                      <button onClick={() => addToCart(p.slug)} className="rounded-xl bg-accent-600 px-4 py-2 text-xs font-black text-white">Add to Cart</button>
                      <button onClick={() => toggleWish(p.slug)} className="rounded-xl bg-stone-100 px-4 py-2 text-xs font-black dark:bg-stone-800">{inWish(p.slug) ? "♥ Wishlisted" : "♡ Wishlist"}</button>
                      <Link href={`/product/${p.slug}`} className="rounded-xl bg-stone-100 px-4 py-2 text-xs font-black dark:bg-stone-800">View Details</Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}

          {filtered.length > 0 && (
            <nav className="mt-7 flex flex-wrap items-center justify-center gap-1.5" aria-label="Pagination">
              <button disabled={cur === 1} onClick={() => setPage(cur - 1)} className="rounded-xl bg-white px-3.5 py-2 text-sm font-black ring-1 ring-stone-200 disabled:opacity-40 dark:bg-stone-900 dark:ring-stone-700">← Prev</button>
              {Array.from({ length: pages }, (_, i) => i + 1)
                .filter((n) => n === 1 || n === pages || Math.abs(n - cur) <= 2)
                .map((n, i, arr) => (
                  <span key={n} className="flex items-center gap-1.5">
                    {i > 0 && arr[i - 1] < n - 1 && <span className="text-stone-400">…</span>}
                    <button onClick={() => { setPage(n); window.scrollTo({ top: 0, behavior: "smooth" }); }}
                      className={`h-10 w-10 rounded-xl text-sm font-black ${n === cur ? "bg-accent-600 text-white" : "bg-white ring-1 ring-stone-200 dark:bg-stone-900 dark:ring-stone-700"}`}>{n}</button>
                  </span>
                ))}
              <button disabled={cur === pages} onClick={() => setPage(cur + 1)} className="rounded-xl bg-brand-700 px-4 py-2 text-sm font-black text-white disabled:opacity-40">NEXT →</button>
            </nav>
          )}
        </div>
      </div>

      {filtersOpen && (
        <div className="fixed inset-0 z-[70] bg-black/50 lg:hidden" onClick={() => setFiltersOpen(false)}>
          <div className="absolute bottom-0 max-h-[85vh] w-full overflow-y-auto rounded-t-3xl bg-white p-5 dark:bg-stone-900" onClick={(e) => e.stopPropagation()}>
            <div className="mb-3 flex items-center justify-between">
              <p className="text-lg font-black">Filters</p>
              <button onClick={() => setFiltersOpen(false)} className="rounded-full bg-stone-100 px-3 py-1 font-black dark:bg-stone-800">✕</button>
            </div>
            {filterPanel}
            <button onClick={() => setFiltersOpen(false)} className="mt-4 w-full rounded-2xl bg-accent-600 py-3 font-black text-white">Show {filtered.length} Items</button>
          </div>
        </div>
      )}
    </div>
  );
}
export default function ProductsPage() {
  return <Suspense fallback={<div className="mx-auto max-w-7xl px-4 py-8"><ProductSkeleton /></div>}><Listing /></Suspense>;
}
