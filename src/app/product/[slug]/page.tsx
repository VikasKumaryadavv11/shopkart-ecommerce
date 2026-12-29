"use client";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import ProductCard, { Img } from "@/components/ProductCard";
import { EmptyState } from "@/components/States";
import { categories, inr, offPct, reviewsFor } from "@/data/catalog";
import { useStore } from "@/lib/store";

export default function ProductPage() {
  const { slug } = useParams<{ slug: string }>();
  const router = useRouter();
  const { catalogue, addToCart, toggleWish, inWish, markRecent, state, addReview, showToast, askQuestion } = useStore();
  const p = catalogue.find((x) => x.slug === slug);
  const [variant, setVariant] = useState("");
  const [qty, setQtyLocal] = useState(1);
  const [zoom, setZoom] = useState(false);
  const [pin, setPin] = useState("");
  const [pinMsg, setPinMsg] = useState("");
  const [mainImg, setMainImg] = useState(0);
  const [full, setFull] = useState(false); const [question, setQuestion] = useState(""); const [helped, setHelped] = useState<number[]>([]);
  const [revName, setRevName] = useState(""); const [revText, setRevText] = useState(""); const [revStars, setRevStars] = useState(5);

  useEffect(() => { if (p) { markRecent(p.slug); setVariant(p.variants[0]); } /* eslint-disable-next-line */ }, [slug]);
  const related = useMemo(() => p ? catalogue.filter((x) => x.category === p.category && x.slug !== p.slug)
    .sort((a, b) => (b.sub === p.sub ? 1 : 0) - (a.sub === p.sub ? 1 : 0) || b.ratingCount - a.ratingCount).slice(0, 10) : [], [catalogue, p]);

  if (!p) return <div className="mx-auto max-w-3xl px-4 py-10"><EmptyState title="Product not found" message="This item may have been removed." />
    <Link href="/products" className="mt-4 block text-center font-black text-brand-700">Browse all products →</Link></div>;

  const cat = categories.find((c) => c.name === p.category);
  const gallery = [p.image, cat?.image || p.image, related[0]?.image || p.image];
  const reviews = [...(state.reviews[p.slug] || []), ...reviewsFor(p.slug)];
  const eta = new Date(Date.now() + 3 * 864e5).toLocaleDateString("en-IN", { weekday: "long", day: "numeric", month: "long" });
  const buyNow = () => { addToCart(p.slug, variant, qty); router.push("/checkout"); };

  return (
    <div className="mx-auto max-w-7xl px-3 py-4 sm:px-6">
      <p className="text-xs font-semibold text-stone-500">
        <Link href="/" className="hover:text-brand-700">Home</Link> /{" "}
        <Link href={p.category === "Travel" ? "/travel" : `/products?cat=${cat?.slug}`} className="hover:text-brand-700">{p.category}</Link> /{" "}
        <Link href={`/products?cat=${cat?.slug}&sub=${encodeURIComponent(p.sub)}`} className="hover:text-brand-700">{p.sub}</Link>
      </p>

      <div className="mt-3 grid gap-6 lg:grid-cols-2">
        <div>
          <div className="relative overflow-hidden rounded-3xl bg-white shadow dark:bg-stone-900">
            <button onClick={() => setZoom(!zoom)} className="block w-full cursor-zoom-in" aria-label="Zoom product photo">
              <Img src={gallery[mainImg]} alt={p.name} className={`aspect-[4/3] w-full object-cover transition duration-500 ${zoom ? "scale-150" : "hover:scale-105"}`} />
            </button>
            {offPct(p) > 0 && <span className="absolute left-3 top-3 rounded-lg bg-accent-600 px-2.5 py-1 text-sm font-black text-white">{offPct(p)}% OFF</span>}
            <button onClick={() => toggleWish(p.slug)} aria-label="Toggle wishlist"
              className={`absolute right-3 top-3 grid h-10 w-10 place-items-center rounded-full shadow ${inWish(p.slug) ? "bg-accent-600 text-white" : "bg-white text-stone-500"}`}>
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill={inWish(p.slug) ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2"><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.6l-1-1a5.5 5.5 0 1 0-7.8 7.8l1 1L12 21.2l7.8-7.8 1-1a5.5 5.5 0 0 0 0-7.8z"/></svg>
            </button>
            <span className="absolute bottom-3 right-3 rounded-full bg-black/55 px-3 py-1 text-[11px] font-bold text-white">Tap photo to {zoom ? "zoom out" : "zoom"}</span>
            <span className="absolute bottom-3 left-3 flex gap-2">
              <button onClick={() => setFull(true)} className="rounded-full bg-white px-3 py-1.5 text-[11px] font-black text-stone-900 shadow">⛶ Fullscreen</button>
              <button onClick={() => { navigator.clipboard?.writeText(window.location.href).catch(() => {}); showToast("Product link copied — share karo"); }} className="rounded-full bg-white px-3 py-1.5 text-[11px] font-black text-stone-900 shadow">Share</button>
            </span>
          </div>
          <div className="mt-3 flex gap-3">
            {gallery.map((g, i) => (
              <button key={i} onClick={() => setMainImg(i)} aria-label={`Photo ${i + 1}`}
                className={`h-20 w-24 overflow-hidden rounded-2xl ring-2 ${mainImg === i ? "ring-accent-600" : "ring-transparent"}`}>
                <Img src={g} alt={`${p.name} view ${i + 1}`} className="h-full w-full object-cover" />
              </button>
            ))}
          </div>
        </div>

        <div className="rounded-3xl bg-white p-5 shadow dark:bg-stone-900">
          <p className="text-xs font-black uppercase tracking-wide text-brand-700"><Link href={`/products?q=${encodeURIComponent(p.brand)}`} className="underline">{p.brand} Store</Link> · {p.category} · {p.sub} · <span className="text-green-600">✓ ShopKart Assured</span></p>
          <h1 className="mt-1 text-2xl font-black leading-tight sm:text-3xl">{p.name}</h1>
          <p className="mt-2 text-sm"><span className="rounded bg-green-600 px-2 py-0.5 font-bold text-white">{p.rating} ★</span>
            <span className="ml-2 text-stone-500">{p.ratingCount.toLocaleString("en-IN")} ratings &amp; {reviews.length} reviews</span></p>
          <p className="mt-3"><span className="text-3xl font-black">{inr(p.price)}</span>{" "}
            <span className="text-stone-400 line-through">{inr(p.mrp)}</span>{" "}
            <span className="font-black text-green-600">{offPct(p)}% off</span></p>
          <p className="text-xs text-stone-500">Inclusive of all taxes · EMI from {inr(Math.ceil(p.price / 12))}/month</p>
          <p className={`mt-2 text-sm font-bold ${p.stock === 0 ? "text-accent-600" : p.stock < 10 ? "text-amber-600" : "text-green-600"}`}>
            {p.stock === 0 ? "Out of stock" : p.stock < 10 ? `Hurry, only ${p.stock} left in stock` : "In stock, ready to ship"}
          </p>

          <div className="mt-4 space-y-2 rounded-2xl border border-dashed border-green-500/50 bg-green-50 p-4 text-sm dark:bg-stone-800">
            <p className="font-black text-green-700 dark:text-green-400">Available Offers</p>
            <p>🏦 <b>Bank Offer:</b> 10% instant discount up to ₹500 — <button className="font-black text-brand-700 underline" onClick={() => showToast("Bank offer checkout par apply hoga")}>Apply</button></p>
            <p>💳 <b>EMI:</b> No-cost EMI from {inr(Math.ceil(p.price / 12))}/month × 12</p>
            <p>🎟 <b>Coupon:</b> WELCOME10 se extra 10% off (cart mein apply karo)</p>
            <p>🔁 <b>Exchange Offer:</b> Purana item do, {inr(Math.round(p.price * 0.15))} tak extra off — pincode delivery box mein check karo</p>
            <p className="text-xs text-stone-500">+ Protect promise fee {inr(Math.max(29, Math.round(p.price * 0.01)))} · Seller: <b>ShopKart Retail</b> <span className="rounded bg-green-600 px-1.5 py-0.5 font-bold text-white">4.8 ★</span></p>
          </div>
          <div className="mt-3 grid grid-cols-4 gap-2 text-center text-[11px] font-bold text-stone-600 dark:text-stone-300">
            {[["🛡", "1-Year Warranty"], ["💵", "Cash on Delivery"], ["↩", "7-Day Easy Return"], ["✓", "Assured Quality"]].map(([ic, t]) => (
              <div key={t} className="rounded-2xl bg-stone-50 px-1 py-3 dark:bg-stone-800"><p className="text-lg">{ic}</p>{t}</div>
            ))}
          </div>
          <p className="mt-4 text-sm font-black">Select {p.category === "Travel" ? "option" : "variant"}</p>
          <div className="mt-2 flex flex-wrap gap-2">
            {p.variants.map((v) => (
              <button key={v} onClick={() => setVariant(v)}
                className={`rounded-xl px-4 py-2 text-sm font-bold ring-1 ${variant === v ? "bg-brand-700 text-white ring-brand-700" : "bg-stone-50 ring-stone-200 dark:bg-stone-800 dark:ring-stone-700"}`}>{v}</button>
            ))}
          </div>

          <div className="mt-4 flex items-center gap-3">
            <span className="text-sm font-black">Quantity</span>
            <div className="flex items-center rounded-xl ring-1 ring-stone-200 dark:ring-stone-700">
              <button className="h-10 w-10 font-black" onClick={() => setQtyLocal(Math.max(1, qty - 1))} aria-label="Decrease">−</button>
              <span className="w-8 text-center font-black">{qty}</span>
              <button className="h-10 w-10 font-black" onClick={() => setQtyLocal(Math.min(10, qty + 1))} aria-label="Increase">+</button>
            </div>
            <span className="text-sm font-bold text-stone-500">Total {inr(p.price * qty)}</span>
          </div>

          <div className="mt-5 grid grid-cols-2 gap-3">
            <button disabled={p.stock === 0} onClick={() => addToCart(p.slug, variant, qty)}
              className="rounded-2xl bg-yellow-400 py-3.5 font-black text-stone-900 shadow transition hover:bg-yellow-300 active:scale-[.98] disabled:bg-stone-200">
              {p.stock === 0 ? "Notify Me" : "Add to Cart"}
            </button>
            <button disabled={p.stock === 0} onClick={buyNow}
              className="rounded-2xl bg-accent-600 py-3.5 font-black text-white shadow transition hover:bg-accent-500 active:scale-[.98] disabled:bg-stone-300">
              {p.category === "Travel" ? "Book Now" : "Buy Now"}
            </button>
          </div>

          <div className="mt-5 rounded-2xl bg-stone-50 p-4 text-sm dark:bg-stone-800">
            <p className="font-black">Delivery</p>
            <p className="mt-1 text-stone-600 dark:text-stone-300">Deliver to <b>{state.city}</b> by <b>{eta}</b> · {p.price >= 499 ? "Free delivery" : "Delivery ₹49, free above ₹499"}</p>
            <form className="mt-2 flex gap-2" onSubmit={(e) => { e.preventDefault(); setPinMsg(/^\d{6}$/.test(pin) ? `Delivery available to ${pin} by ${eta}` : "Enter a valid 6-digit PIN code"); }}>
              <input value={pin} onChange={(e) => setPin(e.target.value.replace(/\D/g, "").slice(0, 6))} placeholder="Enter PIN code"
                className="w-36 rounded-xl border border-stone-200 bg-white px-3 py-2 outline-none dark:border-stone-700 dark:bg-stone-900" inputMode="numeric" />
              <button className="rounded-xl bg-brand-700 px-4 py-2 font-bold text-white">Check</button>
            </form>
            {pinMsg && <p className="mt-2 font-semibold text-green-600">{pinMsg}</p>}
            <p className="mt-2 text-stone-500">Cash on Delivery available · Easy 7-day returns · 1-year brand warranty</p>
          </div>

          <div className="mt-5">
            <h2 className="font-black">Highlights</h2>
            <div className="mb-4 mt-2 grid grid-cols-2 gap-2 text-sm sm:grid-cols-3">
              {[["Brand", p.brand], ["Rating", p.rating + " ★"], ["Discount", offPct(p) + "% off"], ["Delivery", p.price >= 499 ? "Free" : "₹49"], ["Return", "7 days"], ["Warranty", "1 year"]].map(([k, v]) => (
                <div key={k} className="rounded-2xl bg-stone-50 p-3 dark:bg-stone-800"><p className="text-[11px] font-bold uppercase text-stone-400">{k}</p><p className="font-black">{v}</p></div>
              ))}
            </div>
            <h2 className="font-black">Description</h2>
            <p className="mt-1 text-sm leading-relaxed text-stone-600 dark:text-stone-300">{p.desc}</p>
            <h2 className="mt-4 font-black">Specifications</h2>
            <dl className="mt-2 grid grid-cols-2 gap-x-4 gap-y-2 text-sm">
              {[["Brand", p.brand], ["Category", `${p.category} · ${p.sub}`], ["Variant", variant || p.variants[0]],
                ["Stock", p.stock > 0 ? `${p.stock} units` : "Out of stock"], ["Rating", `${p.rating} ★ (${p.ratingCount.toLocaleString("en-IN")})`],
                ["Return", "7-day easy return"]].map(([k, v]) => (
                <div key={k} className="flex justify-between gap-2 border-b border-stone-100 py-1 dark:border-stone-800">
                  <dt className="text-stone-500">{k}</dt><dd className="text-right font-semibold">{v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>

      <section className="mt-6 rounded-3xl bg-white p-5 shadow dark:bg-stone-900">
        <h2 className="text-lg font-black">Ratings &amp; Reviews</h2>
        <div className="mt-3 flex flex-wrap items-center gap-5 rounded-2xl bg-stone-50 p-4 dark:bg-stone-800">
          <p className="text-4xl font-black">{p.rating} <span className="text-2xl text-green-600">★</span></p>
          <div className="min-w-44 flex-1 space-y-1 text-xs font-bold">
            {[["Quality", 92], ["Value for Money", 88], ["Delivery", 95], ["Packaging", 90]].map(([k, v]) => (
              <div key={k as string} className="flex items-center gap-2"><span className="w-28">{k}</span>
                <div className="h-2 flex-1 overflow-hidden rounded-full bg-stone-200 dark:bg-stone-700"><div className="h-full bg-green-600" style={{ width: `${v}%` }} /></div>
                <span>{v}%</span></div>
            ))}
          </div>
          <p className="text-xs text-stone-500">{p.ratingCount.toLocaleString("en-IN")} ratings · {reviews.length} reviews</p>
        </div>
        <div className="mt-3 grid gap-4 md:grid-cols-3">
          {reviews.map((r, i) => (
            <article key={i} className="rounded-2xl bg-stone-50 p-4 dark:bg-stone-800">
              <p><span className="rounded bg-green-600 px-1.5 py-0.5 text-xs font-bold text-white">{r.stars} ★</span>
                <span className="ml-2 text-sm font-black">{r.name}</span></p>
              <p className="mt-2 text-sm text-stone-600 dark:text-stone-300">{r.text}</p>
              <p className="mt-2 text-[11px] font-bold text-green-600">✓ Certified Buyer</p>
              <button onClick={() => { if (!helped.includes(i)) { setHelped([...helped, i]); showToast("Thanks for your feedback"); } }}
                className="mt-2 rounded-full bg-white px-3 py-1 text-[11px] font-black ring-1 ring-stone-200 dark:bg-stone-900 dark:ring-stone-700">
                👍 Helpful{helped.includes(i) ? " (1)" : ""}</button>
            </article>
          ))}
        </div>
        <form className="mt-5 grid gap-2 rounded-2xl border border-dashed border-stone-300 p-4 dark:border-stone-700 sm:grid-cols-[1fr_auto]"
          onSubmit={(e) => { e.preventDefault(); if (!revText.trim()) return;
            addReview(p.slug, { name: revName.trim() || state.user?.name || "ShopKart Customer", stars: revStars, text: revText.trim() });
            setRevText(""); showToast("Review published"); }}>
          <p className="font-black sm:col-span-2">Write a review</p>
          <input value={revName} onChange={(e) => setRevName(e.target.value)} placeholder="Your name"
            className="rounded-xl border border-stone-200 px-3 py-2 text-sm outline-none dark:border-stone-700 dark:bg-stone-800" />
          <select value={revStars} onChange={(e) => setRevStars(Number(e.target.value))} className="rounded-xl border border-stone-200 px-3 py-2 text-sm dark:border-stone-700 dark:bg-stone-800" aria-label="Stars">
            {[5, 4, 3, 2, 1].map((s) => <option key={s} value={s}>{s} ★</option>)}
          </select>
          <textarea value={revText} onChange={(e) => setRevText(e.target.value)} required placeholder="How was the product?"
            className="rounded-xl border border-stone-200 px-3 py-2 text-sm outline-none dark:border-stone-700 dark:bg-stone-800 sm:col-span-2" rows={2} />
          <button className="rounded-xl bg-brand-700 px-5 py-2.5 text-sm font-black text-white sm:col-span-2">Publish Review</button>
        </form>
      </section>

      {related.length >= 2 && (
        <section className="mt-6 rounded-3xl bg-white p-5 shadow dark:bg-stone-900">
          <h2 className="text-lg font-black">Frequently Bought Together</h2>
          <div className="mt-3 flex flex-wrap items-center gap-3">
            {[p, related[0], related[1]].map((x, i) => (
              <span key={x.slug} className="flex items-center gap-3">
                {i > 0 && <span className="text-xl font-black text-stone-400">+</span>}
                <Link href={`/product/${x.slug}`} className="w-28 text-center">
                  <Img src={x.image} alt={x.name} className="h-24 w-28 rounded-2xl object-cover" />
                  <span className="mt-1 line-clamp-2 text-xs font-bold">{x.name}</span>
                  <span className="text-sm font-black">{inr(x.price)}</span>
                </Link>
              </span>
            ))}
            <div className="ml-auto text-right">
              <p className="text-sm text-stone-500">Total for 3 items</p>
              <p className="text-2xl font-black">{inr(p.price + related[0].price + related[1].price)}</p>
              <button onClick={() => { [p, related[0], related[1]].forEach((x) => addToCart(x.slug)); showToast("Teeno item cart mein add ho gaye"); }}
                className="mt-2 rounded-2xl bg-accent-600 px-5 py-2.5 font-black text-white">Add All 3 to Cart</button>
            </div>
          </div>
        </section>
      )}

      <section className="mt-6 rounded-3xl bg-white p-5 shadow dark:bg-stone-900">
        <h2 className="text-lg font-black">Questions &amp; Answers</h2>
        <div className="mt-3 space-y-3">
          {[...(state.qa[p.slug] || []), { q: "Kya ye original product hai?", a: "Haan, ShopKart Assured quality-checked product hai, bill ke saath milega." },
            { q: "Return ho jayega kya?", a: "7 din ke andar easy return ho jata hai, paisa refund milta hai." }].map((x, i) => (
            <div key={i} className="rounded-2xl bg-stone-50 p-4 text-sm dark:bg-stone-800">
              <p className="font-black">Q: {x.q}</p>
              {x.a && <p className="mt-1 text-stone-600 dark:text-stone-300">A: {x.a}</p>}
            </div>
          ))}
        </div>
        <form className="mt-4 flex gap-2" onSubmit={(e) => { e.preventDefault(); if (!question.trim()) return; askQuestion(p.slug, question.trim()); setQuestion(""); showToast("Question posted"); }}>
          <input value={question} onChange={(e) => setQuestion(e.target.value)} placeholder="Apna sawaal poochho…"
            className="min-w-0 flex-1 rounded-xl border border-stone-200 px-3 py-2.5 text-sm outline-none dark:border-stone-700 dark:bg-stone-800" />
          <button className="rounded-xl bg-brand-700 px-5 py-2.5 text-sm font-black text-white">Ask</button>
        </form>
      </section>

      <section className="mt-6">
        <h2 className="mb-3 text-lg font-black">Similar Products</h2>
        <div className="flex gap-3 overflow-x-auto pb-1 no-scrollbar">
          {related.map((r) => <div key={r.slug} className="w-44 shrink-0 sm:w-52"><ProductCard p={r} grocery={r.category === "Grocery"} /></div>)}
        </div>
      </section>

      <div className="fixed inset-x-0 bottom-16 z-40 border-t border-stone-200 bg-white/95 px-3 py-2.5 backdrop-blur dark:border-stone-800 dark:bg-stone-950/95">
        <div className="mx-auto flex max-w-7xl items-center gap-3">
          <div className="min-w-0">
            <p className="truncate text-xs font-bold text-stone-500">{p.name}</p>
            <p className="font-black">{inr(p.price * qty)} <span className="text-xs font-bold text-green-600">{offPct(p)}% off</span></p>
          </div>
          <button disabled={p.stock === 0} onClick={() => addToCart(p.slug, variant, qty)}
            className="ml-auto rounded-2xl bg-yellow-400 px-5 py-3 font-black text-stone-900 disabled:bg-stone-200">Add to Cart</button>
          <button disabled={p.stock === 0} onClick={buyNow}
            className="rounded-2xl bg-accent-600 px-5 py-3 font-black text-white disabled:bg-stone-300">{p.category === "Travel" ? "Book Now" : "Buy Now"}</button>
        </div>
      </div>
      {full && (
        <div className="fixed inset-0 z-[90] grid place-items-center bg-black/95 p-4" onClick={() => setFull(false)}>
          <Img src={gallery[mainImg]} alt={p.name} className="max-h-[90vh] w-auto rounded-2xl object-contain" />
          <button className="absolute right-4 top-4 rounded-full bg-white px-4 py-2 font-black text-stone-900">✕ Close</button>
        </div>
      )}
    </div>
  );
}
