"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Img } from "@/components/ProductCard";
import { EmptyState } from "@/components/States";
import { inr } from "@/data/catalog";
import { useStore, type Address } from "@/lib/store";

export default function CheckoutPage() {
  const s = useStore(); const router = useRouter();
  const [form, setForm] = useState({ name: s.state.user?.name || "", phone: s.state.user?.phone || "", pin: "", city: "Gorakhpur", state: "Uttar Pradesh", line: "" });
  const [selected, setSelected] = useState<string>("");
  const [pay, setPay] = useState<"cod" | "online">("cod"); const [payMode, setPayMode] = useState("UPI");
  const [otpSent, setOtpSent] = useState(false); const [otp, setOtp] = useState(""); const [verified, setVerified] = useState(false);
  const [err, setErr] = useState(""); const [placing, setPlacing] = useState(false);
  const [upi, setUpi] = useState("");
  const input = "w-full rounded-xl border border-stone-200 px-3 py-2.5 text-sm outline-none focus:border-brand-600 dark:border-stone-700 dark:bg-stone-800";

  if (s.cartDetailed.length === 0) return (
    <div className="mx-auto max-w-2xl px-4 py-10">
      <EmptyState title="Nothing to checkout" message="Your cart is empty. Add some items first." />
      <Link href="/products" className="mx-auto mt-5 block w-fit rounded-2xl bg-accent-600 px-8 py-3 font-black text-white">Shop Now</Link>
    </div>
  );

  const place = (e: React.FormEvent) => {
    e.preventDefault(); setErr("");
    let address: Address | undefined = s.state.addresses.find((a) => a.id === selected);
    if (!address) {
      if (form.name.trim().length < 3) return setErr("Enter full name");
      if (!/^[6-9]\d{9}$/.test(form.phone)) return setErr("Enter valid 10-digit mobile number");
      if (!/^\d{6}$/.test(form.pin)) return setErr("Enter valid 6-digit PIN code");
      if (form.line.trim().length < 8) return setErr("Enter complete address (house no, street, landmark)");
      address = s.addAddress(form);
    }
    if (pay === "online" && upi && !/^[\w.\-]{2,}@[a-zA-Z]{2,}$/.test(upi)) return setErr("Enter a valid UPI ID like name@okbank, or leave it blank for demo");
    setPlacing(true);
    setTimeout(() => {
      const order = s.placeOrder(address!, pay === "cod" ? "Cash on Delivery" : `Online Payment · ${payMode} (Razorpay Test Mode)`);
      router.push(`/orders/${order.id}?placed=1`);
    }, 900);
  };

  return (
    <div className="mx-auto max-w-7xl px-3 py-4 sm:px-6">
      <h1 className="text-2xl font-black">Checkout</h1>
      <div className="mt-2 flex gap-2 text-xs font-black">
        <span className="rounded-full bg-green-600 px-3 py-1 text-white">1 · Cart ✓</span>
        <span className="rounded-full bg-accent-600 px-3 py-1 text-white">2 · Address &amp; Payment</span>
        <span className="rounded-full bg-stone-200 px-3 py-1 text-stone-600 dark:bg-stone-800 dark:text-stone-300">3 · Order Placed</span>
      </div>

      <form onSubmit={place} className="mt-4 grid gap-5 lg:grid-cols-[1fr_380px]">
        <div className="space-y-5">
          <section className="rounded-3xl bg-white p-5 shadow-sm dark:bg-stone-900">
            <h2 className="font-black">Delivery Address</h2>
            {s.state.addresses.length > 0 && (
              <div className="mt-3 grid gap-2 sm:grid-cols-2">
                {s.state.addresses.map((a) => (
                  <button type="button" key={a.id} onClick={() => setSelected(selected === a.id ? "" : a.id)}
                    className={`rounded-2xl p-3 text-left text-sm ring-2 ${selected === a.id ? "bg-blue-50 ring-brand-600 dark:bg-stone-800" : "bg-stone-50 ring-transparent dark:bg-stone-800"}`}>
                    <p className="font-black">{a.name} · +91 {a.phone}</p>
                    <p className="text-stone-600 dark:text-stone-300">{a.line}, {a.city} — {a.pin}</p>
                  </button>
                ))}
              </div>
            )}
            {!selected && (
              <div className="mt-3 grid gap-2 sm:grid-cols-2">
                <input className={input} placeholder="Full name *" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
                <input className={input} placeholder="Mobile number *" inputMode="numeric" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value.replace(/\D/g, "").slice(0, 10) })} />
                <input className={input} placeholder="PIN code *" inputMode="numeric" value={form.pin} onChange={(e) => setForm({ ...form, pin: e.target.value.replace(/\D/g, "").slice(0, 6) })} />
                <input className={input} placeholder="City *" value={form.city} onChange={(e) => setForm({ ...form, city: e.target.value })} />
                <input className={`${input} sm:col-span-2`} placeholder="House no, street, area, landmark *" value={form.line} onChange={(e) => setForm({ ...form, line: e.target.value })} />
              </div>
            )}
          </section>

          {!s.state.user && (
            <section className="rounded-3xl bg-white p-5 shadow-sm dark:bg-stone-900">
              <h2 className="font-black">Login for faster checkout</h2>
              <p className="mt-1 text-sm text-stone-500">Phone number par OTP aayega (demo OTP: <b>123456</b>)</p>
              {!otpSent ? (
                <div className="mt-3 flex gap-2">
                  <span className="grid place-items-center rounded-xl bg-stone-100 px-3 font-black dark:bg-stone-800">+91</span>
                  <input className={input} placeholder="Mobile number" inputMode="numeric" value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value.replace(/\D/g, "").slice(0, 10) })} />
                  <button type="button" onClick={() => /^[6-9]\d{9}$/.test(form.phone) ? setOtpSent(true) : setErr("Enter valid 10-digit mobile number for OTP")}
                    className="shrink-0 rounded-xl bg-brand-700 px-5 py-2.5 font-black text-white">Send OTP</button>
                </div>
              ) : verified ? (
                <p className="mt-3 rounded-xl bg-green-50 px-4 py-3 font-black text-green-700 dark:bg-stone-800">✓ Phone verified — guest checkout ready</p>
              ) : (
                <div className="mt-3 flex gap-2">
                  <input className={input} placeholder="Enter OTP (123456)" inputMode="numeric" value={otp} onChange={(e) => setOtp(e.target.value.replace(/\D/g, "").slice(0, 6))} />
                  <button type="button" onClick={() => otp === "123456" ? (setVerified(true), setErr("")) : setErr("Galat OTP hai — demo OTP 123456 hai")}
                    className="shrink-0 rounded-xl bg-green-600 px-5 py-2.5 font-black text-white">Verify</button>
                </div>
              )}
              <p className="mt-2 text-xs text-stone-400">Ya <Link href="/login" className="font-black text-brand-700 underline">email se login karo</Link> — guest checkout bhi chalega.</p>
            </section>
          )}
          <section className="rounded-3xl bg-white p-5 shadow-sm dark:bg-stone-900">
            <h2 className="font-black">Payment Method</h2>
            <div className="mt-3 grid gap-2 sm:grid-cols-2">
              <button type="button" onClick={() => setPay("cod")}
                className={`rounded-2xl p-4 text-left ring-2 ${pay === "cod" ? "bg-green-50 ring-green-600 dark:bg-stone-800" : "bg-stone-50 ring-transparent dark:bg-stone-800"}`}>
                <p className="font-black">Cash on Delivery</p>
                <p className="mt-1 text-xs text-stone-500">Pay {inr(s.total)} when your order arrives</p>
              </button>
              <button type="button" onClick={() => setPay("online")}
                className={`rounded-2xl p-4 text-left ring-2 ${pay === "online" ? "bg-blue-50 ring-brand-600 dark:bg-stone-800" : "bg-stone-50 ring-transparent dark:bg-stone-800"}`}>
                <p className="font-black">Online Payment</p>
                <p className="mt-1 text-xs text-stone-500">UPI, cards &amp; netbanking via Razorpay</p>
              </button>
            </div>
            {pay === "online" && (
              <div className="mt-3 rounded-2xl bg-blue-50 p-4 dark:bg-stone-800">
                <div className="flex flex-wrap gap-2">
                  {["UPI", "Card", "Net Banking", "Wallet", "EMI", "Gift Card", "ShopCoins"].map((m) => (
                    <button type="button" key={m} onClick={() => setPayMode(m)}
                      className={`rounded-full px-3.5 py-1.5 text-xs font-black ${payMode === m ? "bg-brand-700 text-white" : "bg-white ring-1 ring-stone-200 dark:bg-stone-900 dark:ring-stone-700"}`}>{m}</button>
                  ))}
                </div>
                {payMode === "UPI" && <input className={`${input} mt-3`} placeholder="UPI ID (optional in demo) — e.g. vikas@okhdfc" value={upi} onChange={(e) => setUpi(e.target.value)} />}
                {payMode === "Card" && <input className={`${input} mt-3`} placeholder="Card number (demo — asli card mat daalo)" inputMode="numeric" maxLength={19} />}
                {payMode === "EMI" && <p className="mt-3 text-sm font-bold">No-cost EMI: {inr(Math.ceil(s.total / 12))}/month × 12 months</p>}
                {payMode === "Gift Card" && <p className="mt-3 text-sm font-bold">Gift card balance: {inr(s.state.giftBalance)} — checkout par use hoga</p>}
                {payMode === "ShopCoins" && <p className="mt-3 text-sm font-bold">{s.state.orders.length * 50} coins available = {inr(s.state.orders.length * 5)} off</p>}
                <p className="mt-2 text-xs font-semibold text-stone-500">Razorpay <b>test mode</b> demo hai — asli paisa nahi katega. Live keys baad ke module mein judengi.</p>
              </div>
            )}
          </section>
          {err && <p className="rounded-2xl bg-red-50 px-4 py-3 text-sm font-bold text-accent-600 dark:bg-stone-900">{err}</p>}
        </div>

        <aside className="h-fit rounded-3xl bg-white p-5 shadow dark:bg-stone-900 lg:sticky lg:top-48">
          <h2 className="font-black">Order Summary ({s.cartCount} items)</h2>
          <div className="mt-3 max-h-56 space-y-2 overflow-y-auto pr-1">
            {s.cartDetailed.map(({ line, product: p }) => (
              <div key={line.slug + line.variant} className="flex items-center gap-2 text-sm">
                <Img src={p.image} alt="" className="h-11 w-11 rounded-lg object-cover" />
                <p className="min-w-0 flex-1 truncate font-semibold">{p.name} <span className="text-stone-400">× {line.qty}</span></p>
                <p className="font-bold">{inr(p.price * line.qty)}</p>
              </div>
            ))}
          </div>
          <dl className="mt-4 space-y-2 border-t border-dashed border-stone-200 pt-3 text-sm dark:border-stone-700">
            <div className="flex justify-between"><dt>Subtotal</dt><dd className="font-semibold">{inr(s.subtotal)}</dd></div>
            {s.discount > 0 && <div className="flex justify-between text-green-600"><dt>Coupon ({s.state.coupon})</dt><dd className="font-semibold">− {inr(s.discount)}</dd></div>}
            <div className="flex justify-between"><dt>Delivery</dt><dd className="font-semibold">{s.shipping === 0 ? <span className="text-green-600">FREE</span> : inr(s.shipping)}</dd></div>
            <div className="flex justify-between text-lg font-black"><dt>Total</dt><dd>{inr(s.total)}</dd></div>
          </dl>
          <button disabled={placing} className="mt-4 w-full rounded-2xl bg-accent-600 py-3.5 font-black text-white shadow hover:bg-accent-500 disabled:bg-stone-300">
            {placing ? "Placing your order…" : pay === "cod" ? `Place Order · ${inr(s.total)}` : `Pay ${inr(s.total)} & Place Order`}
          </button>
          <p className="mt-2 text-center text-xs text-stone-400">Safe &amp; secure · Easy 7-day returns</p>
        </aside>
      </form>
    </div>
  );
}
