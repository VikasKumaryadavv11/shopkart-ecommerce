"use client";
import Link from "next/link";
import { inr, offPct, type Product } from "@/data/catalog";
import { useStore } from "@/lib/store";

export const FALLBACK = "https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=800&q=80";
export function Img({ src, alt, className }: { src: string; alt: string; className?: string }) {
  return <img src={src} alt={alt} loading="lazy" className={className}
    onError={(e) => { const t = e.currentTarget; if (t.src !== FALLBACK) t.src = FALLBACK; }} />;
}

export default function ProductCard({ p, grocery = false, sponsored = false }: { p: Product; grocery?: boolean; sponsored?: boolean }) {
  const { addToCart, setQty, qtyInCart, toggleWish, inWish, showToast, toggleCompare, state } = useStore();
  const qty = qtyInCart(p.slug);
  const href = `/product/${p.slug}`;
  return (
    <div className="group relative flex w-full flex-col overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-stone-100 transition hover:-translate-y-0.5 hover:shadow-lg dark:bg-stone-900 dark:ring-stone-800">
      <Link href={href} aria-label={`View details of ${p.name}`} className="block cursor-pointer">
        <div className="relative aspect-[4/3] overflow-hidden bg-stone-100">
          <Img src={p.image} alt={p.name} className="h-full w-full object-cover transition duration-500 group-hover:scale-110" />
          {sponsored && <span className="absolute bottom-2 right-2 rounded bg-black/55 px-1.5 py-0.5 text-[9px] font-bold text-white">AD</span>}
          {p.badge && <span className="absolute left-2 top-2 rounded-md bg-brand-600 px-2 py-0.5 text-[10px] font-black uppercase text-white">{p.badge}</span>}
          {offPct(p) > 0 && <span className="absolute bottom-2 left-2 rounded-md bg-accent-600 px-2 py-0.5 text-[11px] font-black text-white">{offPct(p)}% OFF</span>}
          {p.stock === 0 && <span className="absolute inset-0 grid place-items-center bg-black/50 text-sm font-black text-white">OUT OF STOCK</span>}
        </div>
      </Link>
      <button aria-label="Toggle wishlist" onClick={() => toggleWish(p.slug)}
        className={`absolute right-2 top-2 grid h-8 w-8 place-items-center rounded-full shadow ${inWish(p.slug) ? "bg-accent-600 text-white" : "bg-white text-stone-500"}`}>
        <svg viewBox="0 0 24 24" className="h-4 w-4" fill={inWish(p.slug) ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2"><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.6l-1-1a5.5 5.5 0 1 0-7.8 7.8l1 1L12 21.2l7.8-7.8 1-1a5.5 5.5 0 0 0 0-7.8z"/></svg>
      </button>
      <div className="flex flex-1 flex-col gap-1 p-3">
        <Link href={href} className="line-clamp-2 min-h-[2.5rem] cursor-pointer text-sm font-semibold leading-snug hover:text-brand-700">{p.name}</Link>
        <p className="text-xs text-stone-500">{p.brand} · {p.variants[0]}</p>
        <p className="text-[11px] font-bold text-brand-700">✓ ShopKart Assured</p>
        <p className="text-xs"><span className="rounded bg-green-600 px-1.5 py-0.5 font-bold text-white">{p.rating} ★</span>
          <span className="ml-1 text-stone-500">({p.ratingCount.toLocaleString("en-IN")})</span>
          {grocery && <span className="ml-1 font-semibold text-accent-600">· 12 mins</span>}</p>
        <p className="mt-auto pt-1"><span className="text-base font-black">{inr(p.price)}</span>{" "}
          <span className="text-xs text-stone-400 line-through">{inr(p.mrp)}</span></p>
        <label className="flex cursor-pointer items-center gap-1.5 text-[11px] font-semibold text-stone-500">
          <input type="checkbox" checked={state.compare.includes(p.slug)} onChange={() => toggleCompare(p.slug)} /> Add to Compare
        </label>
        {qty === 0 ? (
          <button onClick={() => p.stock === 0 ? showToast("We will notify you when it is back") : addToCart(p.slug)}
            className="mt-1 rounded-xl bg-accent-600 py-2 text-sm font-bold text-white transition hover:bg-accent-500 active:scale-[.98]">
            {p.stock === 0 ? "Notify Me" : grocery ? "ADD" : "Add to Cart"}
          </button>
        ) : (
          <div className="mt-1 flex items-center justify-between rounded-xl bg-accent-600 px-2 py-1.5 font-black text-white">
            <button aria-label="Decrease quantity" className="h-7 w-8 rounded-lg bg-white/20" onClick={() => {
              const line = qty; setQty(p.slug, p.variants[0], Math.max(0, line - 1));
            }}>−</button>
            <span className="text-sm">{qty} in cart</span>
            <button aria-label="Increase quantity" className="h-7 w-8 rounded-lg bg-white/20" onClick={() => addToCart(p.slug)}>+</button>
          </div>
        )}
      </div>
    </div>
  );
}
