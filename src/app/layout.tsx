import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";
import Header from "@/components/Header";
import BottomNav from "@/components/BottomNav";
import CompareBar from "@/components/CompareBar";
import { StoreProvider } from "@/lib/store";
import { categories } from "@/data/catalog";

export const metadata: Metadata = {
  title: "ShopKart — Fashion, Electronics, Grocery, Beauty & Travel",
  description: "Shop 2000+ products online in India: fashion, mobiles, electronics, beauty, grocery, home, appliances, toys, sports, furniture and travel. Best prices in INR, COD and easy returns.",
  keywords: ["online shopping India", "fashion", "electronics", "grocery", "beauty", "travel", "ShopKart"],
  openGraph: { title: "ShopKart", description: "One store for everything — 200+ items in every category.", type: "website", locale: "en_IN" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head><script dangerouslySetInnerHTML={{ __html: "try{if(localStorage.getItem('shopkart-dark')==='1')document.documentElement.classList.add('dark')}catch(e){}" }} /></head>
      <body>
        <StoreProvider>
          <Header />
          <main className="pb-24">{children}</main>
          <footer className="mb-16 bg-brand-900 text-white">
            <div className="mx-auto grid max-w-7xl gap-8 px-4 py-12 sm:grid-cols-2 sm:px-6 lg:grid-cols-5">
              <div>
                <p className="text-2xl font-black">Shop<span className="text-accent-400">Kart</span></p>
                <p className="mt-2 text-sm text-white/75">Fashion, electronics, grocery, beauty and travel — one store, honest prices in ₹, delivered across India.</p>
              </div>
              <div><p className="font-bold">Shop</p><ul className="mt-3 space-y-2 text-sm text-white/75">
                {categories.slice(0, 6).map((c) => <li key={c.slug}><Link className="hover:text-white" href={c.slug === "travel" ? "/travel" : `/products?cat=${c.slug}`}>{c.name}</Link></li>)}
              </ul></div>
              <div><p className="font-bold">About</p><ul className="mt-3 space-y-2 text-sm text-white/75">
                <li><Link className="hover:text-white" href="/categories">About ShopKart</Link></li>
                <li><Link className="hover:text-white" href="/travel">ShopKart Travel</Link></li>
                <li><Link className="hover:text-white" href="/offers">Value Deals</Link></li>
                <li><Link className="hover:text-white" href="/account">Careers</Link></li>
              </ul></div>
              <div><p className="font-bold">Help &amp; Consumer Policy</p><ul className="mt-3 space-y-2 text-sm text-white/75">
                <li><Link className="hover:text-white" href="/orders">Track Order</Link></li>
                <li><Link className="hover:text-white" href="/account">Returns &amp; Refunds</Link></li>
                <li><Link className="hover:text-white" href="/offers">Offers &amp; Coupons</Link></li>
                <li><Link className="hover:text-white" href="/account">24×7 Customer Care</Link></li>
                <li><Link className="hover:text-white" href="/account">Privacy &amp; Terms</Link></li>
              </ul></div>
              <div><p className="font-bold">Why ShopKart</p><ul className="mt-3 space-y-2 text-sm text-white/75">
                <li>Secure payments</li><li>Cash on Delivery</li><li>Easy 7-day returns</li><li>Quality checked products</li>
              </ul></div>
            </div>
            <div className="border-t border-white/10 px-4 py-4">
              <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm font-bold">
                <Link href="/admin" className="hover:text-yellow-300">Become a Seller</Link>
                <Link href="/offers" className="hover:text-yellow-300">Advertise</Link>
                <Link href="/offers" className="hover:text-yellow-300">Gift Cards</Link>
                <Link href="/account" className="hover:text-yellow-300">Help Center</Link>
                <span className="text-white/60">Follow us: ▶ ◉ ✦</span>
                <span className="rounded bg-white px-2 py-0.5 text-[11px] font-black text-brand-900">UPI · Visa · Mastercard · RuPay · COD</span>
              </div>
              <p className="mt-3 text-center text-xs text-white/60">© 2026 ShopKart · Demo store · Prices in INR (₹) · Gorakhpur, Uttar Pradesh</p>
            </div>
          </footer>
          <CompareBar />
          <BottomNav />
        </StoreProvider>
      </body>
    </html>
  );
}
