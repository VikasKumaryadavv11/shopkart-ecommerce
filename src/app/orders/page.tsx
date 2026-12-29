"use client";
import Link from "next/link";
import { Img } from "@/components/ProductCard";
import { EmptyState } from "@/components/States";
import { inr } from "@/data/catalog";
import { useStore } from "@/lib/store";

import { statusColor } from "@/lib/ui";

export default function OrdersPage() {
  const { state } = useStore();
  return (
    <div className="mx-auto max-w-4xl px-3 py-4 sm:px-6">
      <h1 className="text-2xl font-black">My Orders</h1>
      {state.orders.length === 0 ? (
        <>
          <div className="mt-4"><EmptyState title="No orders yet" message="Jab tum order karoge, wo yahan tracking ke saath dikhega." /></div>
          <Link href="/products" className="mx-auto mt-5 block w-fit rounded-2xl bg-accent-600 px-8 py-3 font-black text-white">Shop Now</Link>
        </>
      ) : (
        <div className="mt-4 space-y-3">
          {state.orders.map((o) => (
            <Link key={o.id} href={`/orders/${o.id}`} className="block rounded-3xl bg-white p-4 shadow-sm transition hover:shadow-md dark:bg-stone-900">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="font-black">Order {o.id}</p>
                <span className={`rounded-full px-3 py-1 text-xs font-black ${statusColor(o.status)}`}>{o.status}</span>
              </div>
              <p className="mt-1 text-xs text-stone-500">
                {new Date(o.date).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })} · {o.payment} · Delivery by {o.eta}
              </p>
              <div className="mt-3 flex items-center gap-2">
                {o.items.slice(0, 4).map((it, i) => <Img key={i} src={it.image} alt={it.name} className="h-14 w-14 rounded-xl object-cover" />)}
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-bold">{o.items[0]?.name}{o.items.length > 1 ? ` + ${o.items.length - 1} more` : ""}</p>
                  <p className="text-sm font-black">{inr(o.total)}</p>
                </div>
                <span className="font-black text-brand-700">Track →</span>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
