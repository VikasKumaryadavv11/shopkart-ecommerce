"use client";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { categories, inr } from "@/data/catalog";
import { useStore } from "@/lib/store";
import { Img } from "./ProductCard";
import { BagIcon, BellIcon, BoltIcon, BoxIcon, CartIcon, CategoryBadge, CoinIcon, GearIcon, GiftIcon, HeadsetIcon, HeartIcon, MicIcon, MoonIcon, PinIcon, PlaneIcon, SearchIcon, StarIcon, SunIcon, TagIcon, UserIcon } from "./Icons";

const chips = [
  { label: "ShopKart", href: "/", icon: BagIcon, active: (p: string) => p === "/" },
  { label: "Quick Minutes", href: "/products?cat=grocery", icon: BoltIcon, active: () => false },
  { label: "Travel", href: "/travel", icon: PlaneIcon, active: (p: string) => p.startsWith("/travel") },
  { label: "Value Deals", href: "/offers", icon: TagIcon, active: (p: string) => p.startsWith("/offers") },
];
const cities = ["Gorakhpur, Uttar Pradesh", "Lucknow, Uttar Pradesh", "Delhi, India", "Mumbai, Maharashtra", "Patna, Bihar", "Varanasi, Uttar Pradesh"];
const trending = ["running shoes", "5g smartphone", "basmati rice", "lipstick", "wireless headphones", "saree", "smart watch", "atta", "perfume", "flight delhi"];

export default function Header() {
  const router = useRouter(); const pathname = usePathname();
  const { cartCount, state, setCity, showToast, catalogue, logout } = useStore();
  const [q, setQ] = useState(""); const [open, setOpen] = useState<"city" | "login" | "more" | "search" | null>(null);
  const [dark, setDark] = useState(false);
  useEffect(() => { setDark(document.documentElement.classList.contains("dark")); }, []);
  const toggleDark = () => { const d = !dark; setDark(d); document.documentElement.classList.toggle("dark", d); try { localStorage.setItem("shopkart-dark", d ? "1" : "0"); } catch {} };
  const search = (term: string) => { if (term.trim()) { setOpen(null); router.push(`/products?q=${encodeURIComponent(term.trim())}`); } };
  const suggestions = useMemo(() => q.trim().length < 2 ? [] :
    catalogue.filter((p) => `${p.name} ${p.brand} ${p.category} ${p.sub}`.toLowerCase().includes(q.toLowerCase()))
      .sort((a, b) => b.ratingCount - a.ratingCount).slice(0, 6), [q, catalogue]);
  const menuItem = "block w-full rounded-xl px-3 py-2 text-left text-sm font-semibold hover:bg-stone-100 dark:hover:bg-stone-800";

  return (
    <header className="sticky top-0 z-50 shadow-md">
      <div className="web-pattern bg-gradient-to-r from-accent-600 via-[#c21847] to-brand-900 text-white">
        <div className="mx-auto max-w-7xl px-3 pt-3 sm:px-6">
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar">
            <Link href="/" className="shrink-0 rounded-full bg-yellow-400 px-4 py-2 text-base font-black italic text-brand-900 shadow">
              Shop<span className="text-accent-600">Kart</span>
            </Link>
            {chips.slice(1).map((c) => (
              <Link key={c.label} href={c.href}
                className={`flex items-center gap-1.5 whitespace-nowrap rounded-xl px-4 py-2 text-sm font-black transition ${c.active(pathname) ? "bg-yellow-400 text-stone-900" : "bg-white text-stone-900 hover:bg-yellow-100"}`}><c.icon className="h-5 w-5 text-accent-600" />{c.label}</Link>
            ))}
            <div className="relative ml-auto shrink-0">
              <button onClick={() => setOpen(open === "login" ? null : "login")} className="rounded-xl bg-white/15 px-4 py-2 text-sm font-bold ring-1 ring-white/40">
                {state.user ? `Hi, ${state.user.name.split(" ")[0]} ▾` : "Login ▾"}
              </button>
              {open === "login" && (
                <div className="absolute right-0 top-full z-50 mt-1 w-60 rounded-2xl bg-white p-2 text-stone-900 shadow-2xl dark:bg-stone-900 dark:text-white">
                  {!state.user && <Link className={menuItem} href="/login" onClick={() => setOpen(null)}>New customer? <span className="text-brand-700">Sign Up</span></Link>}
                  <Link className={menuItem} href="/account" onClick={() => setOpen(null)}><span className="flex items-center gap-2"><UserIcon className="h-5 w-5 text-brand-700" />My Profile</span></Link>
                  <Link className={menuItem} href="/orders" onClick={() => setOpen(null)}><span className="flex items-center gap-2"><BoxIcon className="h-5 w-5 text-brand-700" />Orders</span></Link>
                  <Link className={menuItem} href="/wishlist" onClick={() => setOpen(null)}><span className="flex items-center gap-2"><HeartIcon className="h-5 w-5 text-accent-600" />Wishlist ({state.wishlist.length})</span></Link>
                  <Link className={menuItem} href="/account" onClick={() => setOpen(null)}><span className="flex items-center gap-2"><StarIcon className="h-5 w-5 text-amber-500" />Rewards &amp; Coins</span></Link>
                  <Link className={menuItem} href="/offers" onClick={() => setOpen(null)}><span className="flex items-center gap-2"><GiftIcon className="h-5 w-5 text-accent-600" />Gift Cards &amp; Coupons</span></Link>
                  {state.user?.role === "admin" && <Link className={menuItem} href="/admin" onClick={() => setOpen(null)}><span className="flex items-center gap-2"><GearIcon className="h-5 w-5 text-brand-700" />Admin Panel</span></Link>}
                  {state.user && <button className={menuItem} onClick={() => { logout(); setOpen(null); showToast("Logged out"); }}>Logout</button>}
                </div>
              )}
            </div>
            <div className="relative shrink-0">
              <button onClick={() => setOpen(open === "more" ? null : "more")} className="rounded-xl bg-white/15 px-4 py-2 text-sm font-bold ring-1 ring-white/40">More ▾</button>
              {open === "more" && (
                <div className="absolute right-0 top-full z-50 mt-1 w-60 rounded-2xl bg-white p-2 text-stone-900 shadow-2xl dark:bg-stone-900 dark:text-white">
                  <Link className={menuItem} href="/admin" onClick={() => setOpen(null)}>Become a Seller</Link>
                  <button className={menuItem} onClick={() => { setOpen(null); showToast(state.notif ? "Notifications ON hai" : "Notifications OFF hai — Account se badlo"); }}><span className="flex items-center gap-2"><BellIcon className="h-5 w-5 text-brand-700" />Notification Preferences</span></button>
                  <Link className={menuItem} href="/account" onClick={() => setOpen(null)}><span className="flex items-center gap-2"><HeadsetIcon className="h-5 w-5 text-brand-700" />24×7 Customer Care</span></Link>
                  <Link className={menuItem} href="/offers" onClick={() => setOpen(null)}>Advertise / Offers</Link>
                  <button className={menuItem} onClick={() => { setOpen(null); toggleDark(); }}><span className="flex items-center gap-2">{dark ? <SunIcon className="h-5 w-5 text-amber-500" /> : <MoonIcon className="h-5 w-5 text-brand-700" />}{dark ? "Light Mode" : "Dark Mode"}</span></button>
                </div>
              )}
            </div>
            <Link href="/cart" className="relative flex shrink-0 items-center gap-1.5 rounded-xl bg-white px-4 py-2 text-sm font-black text-stone-900">
              <CartIcon className="h-5 w-5 text-brand-800" /> Cart
              {cartCount > 0 && <span className="absolute -right-1.5 -top-1.5 grid h-5 min-w-5 place-items-center rounded-full bg-accent-600 px-1 text-[10px] font-black text-white ring-2 ring-white">{cartCount}</span>}
            </Link>
          </div>

          <div className="relative mt-2 flex items-center gap-2">
            <button onClick={() => setOpen(open === "city" ? null : "city")} className="flex min-w-0 flex-1 items-center gap-1 rounded-lg bg-white/15 px-3 py-1.5 text-left text-xs ring-1 ring-white/25">
              <PinIcon className="h-4 w-4 shrink-0 text-yellow-300" /><span className="font-black">Deliver to</span><span className="truncate">{state.city}</span><span>▾</span>
            </button>
            <Link href="/offers" className="flex items-center gap-1 rounded-lg bg-yellow-400 px-3 py-1.5 text-xs font-black text-stone-900"><CoinIcon className="h-4 w-4 text-amber-700" />Coins {state.orders.length * 50}</Link>
            {open === "city" && (
              <div className="absolute left-0 top-full z-50 mt-1 w-72 rounded-2xl bg-white p-2 text-stone-900 shadow-2xl dark:bg-stone-900 dark:text-white">
                <p className="px-2 py-1 text-xs font-bold text-stone-500">Choose delivery location</p>
                {cities.map((c) => (
                  <button key={c} onClick={() => { setCity(c); setOpen(null); showToast(`Delivery city set to ${c.split(",")[0]}`); }} className={menuItem}>{c}</button>
                ))}
              </div>
            )}
          </div>

          <div className="relative mt-2">
            <form onSubmit={(e) => { e.preventDefault(); search(q); }} className="flex items-center gap-2 rounded-2xl bg-white p-1.5 text-stone-900 shadow">
              <SearchIcon className="ml-2 h-5 w-5 shrink-0 text-stone-400" />
              <input value={q} onChange={(e) => { setQ(e.target.value); setOpen("search"); }} onFocus={() => setOpen("search")}
                placeholder="Search for Products, Brands and More"
                className="min-w-0 flex-1 bg-transparent text-sm outline-none" aria-label="Search products" />
              {q && <button type="button" onClick={() => setQ("")} className="px-1 text-stone-400" aria-label="Clear search">✕</button>}
              <button type="button" aria-label="Voice search" onClick={() => showToast("Voice search coming soon — type to search")} className="grid h-9 w-9 place-items-center rounded-xl bg-stone-100 text-brand-800"><MicIcon className="h-5 w-5" /></button>
              <button className="rounded-xl bg-brand-700 px-4 py-2 text-sm font-black text-white">Search</button>
            </form>
            {open === "search" && (
              <div className="absolute inset-x-0 top-full z-50 mt-1 max-h-[70vh] overflow-y-auto rounded-2xl bg-white p-3 text-stone-900 shadow-2xl dark:bg-stone-900 dark:text-white">
                {suggestions.length > 0 ? (
                  <>
                    <p className="px-1 text-xs font-black uppercase text-stone-400">Matching products</p>
                    {suggestions.map((p) => (
                      <Link key={p.slug} href={`/product/${p.slug}`} onClick={() => setOpen(null)}
                        className="mt-1 flex items-center gap-3 rounded-xl px-2 py-2 hover:bg-stone-100 dark:hover:bg-stone-800">
                        <Img src={p.image} alt="" className="h-11 w-11 rounded-lg object-cover" />
                        <span className="min-w-0 flex-1"><span className="block truncate text-sm font-bold">{p.name}</span>
                          <span className="text-xs text-stone-500">{p.category} · {p.sub}</span></span>
                        <span className="text-sm font-black">{inr(p.price)}</span>
                      </Link>
                    ))}
                    <button onClick={() => search(q)} className="mt-2 w-full rounded-xl bg-brand-700 py-2.5 text-sm font-black text-white">See all results for “{q}”</button>
                  </>
                ) : (
                  <>
                    <p className="px-1 text-xs font-black uppercase text-stone-400">Trending searches</p>
                    <div className="mt-2 flex flex-wrap gap-2">
                      {trending.map((t) => (
                        <button key={t} onClick={() => { setQ(t); search(t); }}
                          className="rounded-full bg-stone-100 px-3 py-1.5 text-xs font-bold hover:bg-yellow-100 dark:bg-stone-800">↗ {t}</button>
                      ))}
                    </div>
                  </>
                )}
                <button onClick={() => setOpen(null)} className="mt-3 w-full py-1 text-xs font-bold text-stone-400">Close</button>
              </div>
            )}
          </div>

          <nav className="mt-2 flex gap-1 overflow-x-auto no-scrollbar pb-2" aria-label="Categories">
            <Link href="/products" className={`flex shrink-0 flex-col items-center gap-1 rounded-xl px-3 py-1.5 text-[11px] font-bold hover:bg-white/15 ${pathname === "/products" ? "underline decoration-yellow-400 decoration-4 underline-offset-4" : ""}`}>
              <span className="grid h-11 w-11 place-items-center rounded-full bg-gradient-to-br from-yellow-400 to-accent-600 text-white shadow-md ring-2 ring-white/70"><BagIcon className="h-6 w-6" /></span>For You
            </Link>
            {categories.map((c) => (
              <Link key={c.slug} href={c.slug === "travel" ? "/travel" : `/products?cat=${c.slug}`}
                className="flex shrink-0 flex-col items-center gap-1 rounded-xl px-3 py-1.5 text-[11px] font-bold hover:bg-white/15">
                <CategoryBadge slug={c.slug} />{c.name}
              </Link>
            ))}
          </nav>
        </div>
      </div>
    </header>
  );
}
