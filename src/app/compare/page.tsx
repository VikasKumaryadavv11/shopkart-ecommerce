"use client";
import Link from "next/link";
import { Img } from "@/components/ProductCard";
import { EmptyState } from "@/components/States";
import { inr, offPct } from "@/data/catalog";
import { useStore } from "@/lib/store";

export default function ComparePage() {
  const s = useStore();
  const items = s.state.compare.map((slug) => s.catalogue.find((p) => p.slug === slug)).filter(Boolean);
  if (items.length === 0) return (
    <div className="mx-auto max-w-2xl px-4 py-10">
      <EmptyState title="Nothing to compare" message="Product card par 'Add to Compare' tick karo, phir yahan side-by-side compare hoga." />
      <Link href="/products" className="mx-auto mt-5 block w-fit rounded-2xl bg-accent-600 px-8 py-3 font-black text-white">Browse Products</Link>
    </div>
  );
  const rows: [string, (p: NonNullable<(typeof items)[number]>) => string][] = [
    ["Price", (p) => inr(p.price)], ["MRP", (p) => inr(p.mrp)], ["Discount", (p) => offPct(p) + "% off"],
    ["Rating", (p) => `${p.rating} ★ (${p.ratingCount.toLocaleString("en-IN")})`],
    ["Brand", (p) => p.brand], ["Category", (p) => `${p.category} · ${p.sub}`],
    ["Variant", (p) => p.variants.join(", ")], ["Stock", (p) => p.stock > 0 ? `${p.stock} available` : "Out of stock"],
  ];
  return (
    <div className="mx-auto max-w-7xl overflow-x-auto px-3 py-4 sm:px-6">
      <h1 className="text-2xl font-black">Compare Products ({items.length})</h1>
      <table className="mt-4 w-full min-w-[640px] overflow-hidden rounded-3xl bg-white text-sm shadow-sm dark:bg-stone-900">
        <thead><tr className="border-b border-stone-100 dark:border-stone-800">
          <th className="p-4 text-left text-stone-400">Feature</th>
          {items.map((p) => p && (
            <th key={p.slug} className="p-4 text-left align-top">
              <Link href={`/product/${p.slug}`}><Img src={p.image} alt={p.name} className="h-32 w-full rounded-2xl object-cover" /></Link>
              <Link href={`/product/${p.slug}`} className="mt-2 line-clamp-2 font-black hover:text-brand-700">{p.name}</Link>
              <div className="mt-2 flex gap-2">
                <button onClick={() => s.addToCart(p.slug)} className="rounded-xl bg-accent-600 px-3 py-2 text-xs font-black text-white">Add to Cart</button>
                <button onClick={() => s.toggleCompare(p.slug)} className="rounded-xl bg-stone-100 px-3 py-2 text-xs font-black dark:bg-stone-800">Remove</button>
              </div>
            </th>
          ))}
        </tr></thead>
        <tbody>
          {rows.map(([label, fn]) => (
            <tr key={label} className="border-b border-stone-50 dark:border-stone-800">
              <td className="p-4 font-bold text-stone-500">{label}</td>
              {items.map((p) => p && <td key={p.slug} className="p-4 font-semibold">{fn(p)}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
