"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useStore } from "@/lib/store";
import { CartIcon, GridIcon, HomeIcon, UserIcon } from "./Icons";

export default function BottomNav() {
  const pathname = usePathname(); const { cartCount } = useStore();
  const tabs = [
    { href: "/", label: "Home", icon: HomeIcon, match: (p: string) => p === "/" },
    { href: "/categories", label: "Categories", icon: GridIcon, match: (p: string) => p.startsWith("/categories") || p.startsWith("/products") },
    { href: "/account", label: "Account", icon: UserIcon, match: (p: string) => p.startsWith("/account") || p.startsWith("/login") || p.startsWith("/orders") },
    { href: "/cart", label: "Cart", icon: CartIcon, match: (p: string) => p.startsWith("/cart") || p.startsWith("/checkout") },
  ];
  return (
    <nav className="fixed inset-x-0 bottom-0 z-50 border-t border-stone-200 bg-white/95 pb-[env(safe-area-inset-bottom)] shadow-[0_-4px_20px_rgba(0,0,0,0.08)] backdrop-blur dark:border-stone-800 dark:bg-stone-950/95" aria-label="Main">
      <div className="mx-auto grid max-w-xl grid-cols-4">
        {tabs.map((t) => {
          const active = t.match(pathname);
          return (
            <Link key={t.href} href={t.href} aria-label={t.label}
              className={`relative flex flex-col items-center gap-0.5 py-2 text-[11px] font-black transition ${active ? "text-accent-600 dark:text-red-400" : "text-stone-500"}`}>
              <span className={`grid h-9 w-14 place-items-center rounded-full transition ${active ? "bg-gradient-to-r from-accent-600 to-brand-800 text-white shadow-md" : ""}`}>
                <t.icon className="h-6 w-6" />
              </span>
              {t.label}
              {t.label === "Cart" && cartCount > 0 && (
                <span className="absolute right-[20%] top-0.5 grid h-5 min-w-5 place-items-center rounded-full bg-accent-600 px-1 text-[10px] font-black text-white ring-2 ring-white dark:ring-stone-950">{cartCount}</span>
              )}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
