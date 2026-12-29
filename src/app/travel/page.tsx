"use client";
import Link from "next/link";
import { useMemo, useState } from "react";
import ProductCard from "@/components/ProductCard";
import { EmptyState } from "@/components/States";
import { categories } from "@/data/catalog";
import { useStore } from "@/lib/store";

const PAGE = 24;
export default function TravelPage() {
  const { catalogue } = useStore();
  const subs = [...categories.find((c) => c.slug === "travel")!.subs, "Trains"];
  const [sub, setSub] = useState("");
  const [from, setFrom] = useState(""); const [to, setTo] = useState("");
  const [date, setDate] = useState(""); const [sort, setSort] = useState("popularity");
  const [shown, setShown] = useState(PAGE);
  const all = catalogue.filter((p) => p.category === "Travel");
  const filtered = useMemo(() => {
    let arr = all;
    if (sub === "Trains") arr = arr.filter((p) => p.sub === "Buses"); else if (sub) arr = arr.filter((p) => p.sub === sub);
    if (from) arr = arr.filter((p) => p.name.toLowerCase().includes(from.toLowerCase()));
    if (to) arr = arr.filter((p) => p.name.toLowerCase().includes(to.toLowerCase()));
    const sorted = [...arr];
    if (sort === "price-low") sorted.sort((a, b) => a.price - b.price);
    else if (sort === "price-high") sorted.sort((a, b) => b.price - a.price);
    else if (sort === "rating") sorted.sort((a, b) => b.rating - a.rating);
    else sorted.sort((a, b) => b.ratingCount - a.ratingCount);
    return sorted;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sub, from, to, sort, catalogue]);
  const input = "w-full rounded-xl border border-stone-200 px-3 py-2.5 text-sm outline-none focus:border-brand-600 dark:border-stone-700 dark:bg-stone-800";

  return (
    <div className="mx-auto max-w-7xl px-3 py-4 sm:px-6">
      <div className="web-pattern rounded-3xl bg-gradient-to-r from-brand-900 via-brand-700 to-accent-600 p-6 text-white sm:p-8">
        <p className="text-xs font-black uppercase tracking-widest text-yellow-300">ShopKart Travel</p>
        <h1 className="mt-1 text-3xl font-black sm:text-4xl">Flights, Hotels, Buses &amp; Packages</h1>
        <p className="mt-2 text-sm text-white/85">{all.length}+ travel options · up to 40% off · easy cancellation</p>
        <form className="mt-4 grid gap-2 rounded-2xl bg-white p-3 text-stone-900 dark:bg-stone-950 dark:text-white sm:grid-cols-[1fr_1fr_auto_auto]"
          onSubmit={(e) => { e.preventDefault(); setShown(PAGE); }}>
          <input className={input} placeholder="From / destination (e.g. Gorakhpur, Goa)" value={from} onChange={(e) => setFrom(e.target.value)} />
          <input className={input} placeholder="To (e.g. Delhi)" value={to} onChange={(e) => setTo(e.target.value)} />
          <input className={input} type="date" value={date} onChange={(e) => setDate(e.target.value)} aria-label="Travel date" />
          <button className="rounded-xl bg-accent-600 px-6 py-2.5 font-black text-white">Search</button>
        </form>
        {date && <p className="mt-2 text-xs font-bold text-yellow-200">Showing options for {new Date(date).toLocaleDateString("en-IN", { weekday: "long", day: "numeric", month: "long" })} (demo availability)</p>}
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-2">
        {["", ...subs].map((x) => (
          <button key={x || "all"} onClick={() => { setSub(x); setShown(PAGE); }}
            className={`rounded-full px-4 py-2 text-sm font-black ${sub === x ? "bg-accent-600 text-white" : "bg-white ring-1 ring-stone-200 dark:bg-stone-900 dark:ring-stone-700"}`}>
            {x || `All Travel (${all.length}+)`}
          </button>
        ))}
        <select value={sort} onChange={(e) => setSort(e.target.value)} className="ml-auto rounded-xl border border-stone-200 bg-white px-3 py-2 text-sm font-bold dark:border-stone-700 dark:bg-stone-900" aria-label="Sort travel">
          <option value="popularity">Sort: Popularity</option>
          <option value="price-low">Price: Low to High</option>
          <option value="price-high">Price: High to Low</option>
          <option value="rating">Rating</option>
        </select>
      </div>
      <p className="mt-3 text-sm font-bold text-green-600">{filtered.length} travel options found — photo par click karke booking detail dekho
        {sub === "Trains" ? " · Train routes demo mein bus routes ke saath dikh rahe hain" : ""}</p>
      <Link href="/orders" className="mt-2 inline-block rounded-full bg-brand-700 px-4 py-2 text-xs font-black text-white">My Bookings →</Link>

      {filtered.length === 0 ? (
        <div className="mt-4"><EmptyState title="No travel options found" message="Try another city or clear the search." />
          <button onClick={() => { setFrom(""); setTo(""); setSub(""); }} className="mx-auto mt-4 block rounded-2xl bg-accent-600 px-6 py-3 font-black text-white">Clear Search</button></div>
      ) : (
        <>
          <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
            {filtered.slice(0, shown).map((p) => <ProductCard key={p.slug} p={p} />)}
          </div>
          <div className="mt-6 text-center">
            <p className="text-xs font-semibold text-stone-500">Showing {Math.min(shown, filtered.length)} of {filtered.length}</p>
            {shown < filtered.length && <button onClick={() => setShown(shown + PAGE)} className="mt-2 rounded-2xl bg-brand-700 px-8 py-3 font-black text-white">Load More Travel Options</button>}
          </div>
        </>
      )}
    </div>
  );
}
