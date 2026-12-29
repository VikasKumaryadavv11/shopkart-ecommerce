"use client";
import Link from "next/link";
import ProductCard, { Img } from "@/components/ProductCard";
import { EmptyState } from "@/components/States";
import { inr, offPct } from "@/data/catalog";
import { useStore } from "@/lib/store";

export default function WishlistPage() {
  const s = useStore();
  const items = s.state.wishlist.map((slug) => s.catalogue.find((p) => p.slug === slug)).filter(Boolean);
  const suggested = s.catalogue.filter((p) => p.bestSeller).slice(0, 10);
  return (
    <div className="mx-auto max-w-7xl px-3 py-4 sm:px-6">
      <h1 className="text-2xl font-black">My Wishlist <span className="text-base font-bold text-stone-500">({items.length} items)</span></h1>
      {items.length === 0 ? (
        <>
          <div className="mt-4"><EmptyState title="Wishlist is empty" message="Tap the heart on any product photo to save it here." /></div>
          <Link href="/products" className="mx-auto mt-5 block w-fit rounded-2xl bg-accent-600 px-8 py-3 font-black text-white">Browse Products</Link>
        </>
      ) : (
        <div className="mt-4 space-y-3">
          {items.map((p) => p && (
            <article key={p.slug} className="flex gap-3 rounded-3xl bg-white p-3 shadow-sm dark:bg-stone-900 sm:gap-4 sm:p-4">
              <Link href={`/product/${p.slug}`} className="shrink-0"><Img src={p.image} alt={p.name} className="h-24 w-24 rounded-2xl object-cover sm:h-28 sm:w-28" /></Link>
              <div className="min-w-0 flex-1">
                <Link href={`/product/${p.slug}`} className="line-clamp-2 font-bold hover:text-brand-700">{p.name}</Link>
                <p className="mt-0.5 text-xs text-stone-500">{p.brand} · {p.category} · {p.variants[0]}</p>
                <p className="mt-1"><span className="font-black">{inr(p.price)}</span> <span className="text-xs text-stone-400 line-through">{inr(p.mrp)}</span>
                  <span className="ml-1 text-xs font-black text-green-600">{offPct(p)}% off</span>
                  <span className="ml-2 rounded bg-green-600 px-1.5 py-0.5 text-xs font-bold text-white">{p.rating} ★</span></p>
                <div className="mt-2 flex flex-wrap gap-2">
                  <button onClick={() => s.addToCart(p.slug)} className="rounded-xl bg-accent-600 px-4 py-2 text-xs font-black text-white">Move to Cart</button>
                  <Link href={`/product/${p.slug}`} className="rounded-xl bg-stone-100 px-4 py-2 text-xs font-black dark:bg-stone-800">View Details</Link>
                  <button onClick={() => s.toggleWish(p.slug)} className="rounded-xl bg-red-50 px-4 py-2 text-xs font-black text-accent-600 dark:bg-stone-800">Remove</button>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
      <h2 className="mb-3 mt-8 text-lg font-black">You May Also Like</h2>
      <div className="flex gap-3 overflow-x-auto pb-1 no-scrollbar">
        {suggested.map((p) => <div key={p.slug} className="w-44 shrink-0 sm:w-52"><ProductCard p={p} /></div>)}
      </div>
    </div>
  );
}
