"use client";
import Link from "next/link";
import { useParams, useSearchParams } from "next/navigation";
import { Suspense } from "react";
import { Img } from "@/components/ProductCard";
import { EmptyState } from "@/components/States";
import { inr } from "@/data/catalog";
import { useStore } from "@/lib/store";
import { statusColor } from "@/lib/ui";

const STEPS = ["Placed", "Confirmed", "Shipped", "Delivered"];
function OrderDetail() {
  const { id } = useParams<{ id: string }>();
  const placed = useSearchParams().get("placed");
  const { state, setOrderStatus, showToast } = useStore();
  const o = state.orders.find((x) => x.id === id);
  if (!o) return <div className="mx-auto max-w-2xl px-4 py-10"><EmptyState title="Order not found" message="Ye order is device par nahi mila." />
    <Link href="/orders" className="mt-4 block text-center font-black text-brand-700">My Orders →</Link></div>;
  const stepIdx = Math.max(0, STEPS.indexOf(o.status === "Cancelled" ? "Placed" : o.status));

  return (
    <div className="mx-auto max-w-4xl px-3 py-4 sm:px-6">
      {placed && (
        <div className="web-pattern mb-4 rounded-3xl bg-gradient-to-r from-green-600 to-brand-900 p-6 text-center text-white animate-fadeUp">
          <p className="text-4xl">✓</p>
          <h1 className="mt-1 text-2xl font-black">Order Placed Successfully!</h1>
          <p className="mt-1 text-sm text-white/85">Order ID <b>{o.id}</b> · Delivery by <b>{o.eta}</b> · {o.payment}</p>
        </div>
      )}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h1 className="text-2xl font-black">Order {o.id}</h1>
        <span className={`rounded-full px-3 py-1 text-xs font-black ${statusColor(o.status)}`}>{o.status}</span>
      </div>
      <p className="mt-1 text-sm text-stone-500">Placed on {new Date(o.date).toLocaleString("en-IN")} · {o.payment}</p>

      <section className="mt-4 rounded-3xl bg-white p-5 shadow-sm dark:bg-stone-900">
        <h2 className="font-black">Order Tracking</h2>
        {o.status === "Cancelled" ? <p className="mt-2 font-bold text-accent-600">This order was cancelled.</p> : (
          <div className="mt-4 flex items-start">
            {STEPS.map((st, i) => (
              <div key={st} className="flex flex-1 items-start last:flex-none">
                <div className="flex flex-col items-center">
                  <span className={`grid h-9 w-9 place-items-center rounded-full text-sm font-black ${i <= stepIdx ? "bg-green-600 text-white" : "bg-stone-200 text-stone-500 dark:bg-stone-800"}`}>{i <= stepIdx ? "✓" : i + 1}</span>
                  <span className={`mt-1 text-[11px] font-bold ${i <= stepIdx ? "text-green-600" : "text-stone-400"}`}>{st}</span>
                </div>
                {i < STEPS.length - 1 && <div className={`mx-1 mt-4 h-1 flex-1 rounded ${i < stepIdx ? "bg-green-600" : "bg-stone-200 dark:bg-stone-800"}`} />}
              </div>
            ))}
          </div>
        )}
        <p className="mt-3 text-sm text-stone-500">Expected delivery: <b className="text-stone-800 dark:text-white">{o.eta}</b></p>
        {o.status !== "Delivered" && o.status !== "Cancelled" && (
          <div className="mt-3 flex flex-wrap gap-2">
            <button onClick={() => { setOrderStatus(o.id, STEPS[Math.min(3, stepIdx + 1)]); showToast("Tracking updated (demo)"); }}
              className="rounded-xl bg-brand-700 px-4 py-2 text-xs font-black text-white">Simulate Next Status (Demo)</button>
            <button onClick={() => { setOrderStatus(o.id, "Cancelled"); showToast("Order cancelled"); }}
              className="rounded-xl bg-red-50 px-4 py-2 text-xs font-black text-accent-600 dark:bg-stone-800">Cancel Order</button>
          </div>
        )}
      </section>

      <section className="mt-4 rounded-3xl bg-white p-5 shadow-sm dark:bg-stone-900">
        <h2 className="font-black">Items ({o.items.reduce((a, i) => a + i.qty, 0)})</h2>
        <div className="mt-3 space-y-3">
          {o.items.map((it, i) => (
            <div key={i} className="flex items-center gap-3">
              <Link href={`/product/${it.slug}`}><Img src={it.image} alt={it.name} className="h-16 w-16 rounded-2xl object-cover" /></Link>
              <div className="min-w-0 flex-1">
                <Link href={`/product/${it.slug}`} className="line-clamp-2 text-sm font-bold hover:text-brand-700">{it.name}</Link>
                <p className="text-xs text-stone-500">{it.variant} · Qty {it.qty}</p>
              </div>
              <p className="font-black">{inr(it.price * it.qty)}</p>
            </div>
          ))}
        </div>
        <dl className="mt-4 space-y-1.5 border-t border-dashed border-stone-200 pt-3 text-sm dark:border-stone-700">
          <div className="flex justify-between"><dt>Subtotal</dt><dd>{inr(o.subtotal)}</dd></div>
          {o.discount > 0 && <div className="flex justify-between text-green-600"><dt>Coupon {o.coupon}</dt><dd>− {inr(o.discount)}</dd></div>}
          <div className="flex justify-between"><dt>Delivery</dt><dd>{o.shipping === 0 ? "FREE" : inr(o.shipping)}</dd></div>
          <div className="flex justify-between text-lg font-black"><dt>Total {o.payment.includes("Cash") ? "to pay on delivery" : "paid"}</dt><dd>{inr(o.total)}</dd></div>
        </dl>
      </section>

      <section className="mt-4 rounded-3xl bg-white p-5 shadow-sm dark:bg-stone-900">
        <h2 className="font-black">Delivery Address</h2>
        <p className="mt-2 text-sm"><b>{o.address.name}</b> · +91 {o.address.phone}</p>
        <p className="text-sm text-stone-600 dark:text-stone-300">{o.address.line}, {o.address.city}, {o.address.state} — {o.address.pin}</p>
      </section>

      <div className="mt-5 flex flex-wrap gap-3 print:hidden">
        <button onClick={() => window.print()} className="rounded-2xl bg-brand-700 px-6 py-3 font-black text-white">Download / Print Invoice</button>
        <Link href="/orders" className="rounded-2xl bg-white px-6 py-3 font-black ring-1 ring-stone-200 dark:bg-stone-900 dark:ring-stone-700">My Orders</Link>
        <Link href="/products" className="rounded-2xl bg-accent-600 px-6 py-3 font-black text-white">Continue Shopping</Link>
      </div>
      <p className="mt-4 hidden text-xs print:block">Tax Invoice · ShopKart · Order {o.id} · Total {inr(o.total)} · GST included in prices.</p>
    </div>
  );
}
export default function OrderPage() {
  return <Suspense fallback={<div className="px-4 py-10 text-center font-bold">Loading order…</div>}><OrderDetail /></Suspense>;
}
