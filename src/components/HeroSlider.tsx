"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { banners } from "@/data/catalog";
import { Img } from "./ProductCard";

export default function HeroSlider() {
  const [i, setI] = useState(0);
  useEffect(() => { const t = setInterval(() => setI((v) => (v + 1) % banners.length), 4000); return () => clearInterval(t); }, []);
  const b = banners[i];
  return (
    <section className="relative overflow-hidden rounded-3xl shadow-lg">
      <Link href={b.href} className="block" aria-label={b.title}>
        <div className="relative h-52 sm:h-72">
          <Img src={b.image} alt={b.title} className="absolute inset-0 h-full w-full object-cover" />
          <div className="web-pattern absolute inset-0 bg-gradient-to-r from-brand-900/90 via-brand-900/55 to-transparent" />
          <div key={i} className="absolute inset-0 flex flex-col justify-center gap-2 p-6 text-white animate-fadeUp sm:p-10">
            <p className="text-xs font-black uppercase tracking-widest text-yellow-300">Limited period offer</p>
            <h1 className="max-w-md text-3xl font-black leading-tight sm:text-5xl">{b.title}</h1>
            <p className="max-w-md text-sm text-white/85 sm:text-base">{b.subtitle}</p>
            <span className="mt-2 w-fit rounded-xl bg-accent-600 px-5 py-2.5 text-sm font-black shadow-lg">{b.cta} →</span>
          </div>
        </div>
      </Link>
      <div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 gap-1.5">
        {banners.map((_, d) => (
          <button key={d} aria-label={`Banner ${d + 1}`} onClick={() => setI(d)}
            className={`h-2 rounded-full transition-all ${d === i ? "w-7 bg-white" : "w-2 bg-white/50"}`} />
        ))}
      </div>
      <button aria-label="Previous banner" onClick={() => setI((i - 1 + banners.length) % banners.length)}
        className="absolute left-2 top-1/2 grid h-9 w-9 -translate-y-1/2 place-items-center rounded-full bg-black/35 font-black text-white">‹</button>
      <button aria-label="Next banner" onClick={() => setI((i + 1) % banners.length)}
        className="absolute right-2 top-1/2 grid h-9 w-9 -translate-y-1/2 place-items-center rounded-full bg-black/35 font-black text-white">›</button>
    </section>
  );
}
