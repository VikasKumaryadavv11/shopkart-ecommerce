"use client";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useStore } from "@/lib/store";

export default function LoginPage() {
  const router = useRouter(); const { login, showToast } = useStore();
  const [mode, setMode] = useState<"login" | "signup" | "reset">("login");
  const [name, setName] = useState("Vikas Kumar");
  const [email, setEmail] = useState("vikas@shopkart.in");
  const [phone, setPhone] = useState("9580411027");
  const [password, setPassword] = useState("shopkart123");
  const [err, setErr] = useState(""); const [sent, setSent] = useState(false);

  const submit = (e: React.FormEvent) => {
    e.preventDefault(); setErr("");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return setErr("Enter a valid email address");
    if (mode === "reset") { setSent(true); return; }
    if (password.length < 6) return setErr("Password must be at least 6 characters");
    if (mode === "signup") {
      if (name.trim().length < 3) return setErr("Enter your full name");
      if (!/^[6-9]\d{9}$/.test(phone)) return setErr("Enter a valid 10-digit mobile number");
    }
    const isAdmin = email.toLowerCase() === "admin@shopkart.in";
    login({ name: isAdmin ? "ShopKart Admin" : (name.trim() || "Vikas Kumar"), email, phone, role: isAdmin ? "admin" : "customer" });
    showToast(isAdmin ? "Welcome, Admin" : `Welcome, ${name.split(" ")[0] || "Vikas"}`);
    router.push(isAdmin ? "/admin" : "/account");
  };
  const input = "w-full rounded-2xl border border-stone-200 px-4 py-3 text-sm outline-none focus:border-brand-600 dark:border-stone-700 dark:bg-stone-800";

  return (
    <div className="mx-auto max-w-md px-4 py-8">
      <div className="web-pattern rounded-t-3xl bg-gradient-to-r from-accent-600 to-brand-900 p-6 text-white">
        <p className="text-3xl font-black">Shop<span className="text-yellow-300">Kart</span></p>
        <p className="mt-1 text-sm text-white/85">{mode === "signup" ? "Create your account in seconds" : mode === "reset" ? "Reset your password" : "Login for faster checkout & orders"}</p>
      </div>
      <div className="rounded-b-3xl bg-white p-6 shadow dark:bg-stone-900">
        {sent ? (
          <div className="text-center">
            <p className="text-lg font-black text-green-600">Reset link sent</p>
            <p className="mt-2 text-sm text-stone-500">Demo mode: password reset link would go to {email}. Use the demo login below to continue.</p>
            <button onClick={() => { setSent(false); setMode("login"); }} className="mt-4 rounded-2xl bg-accent-600 px-6 py-3 font-black text-white">Back to Login</button>
          </div>
        ) : (
          <form onSubmit={submit} className="space-y-3">
            {mode === "signup" && <>
              <input className={input} value={name} onChange={(e) => setName(e.target.value)} placeholder="Full name" required />
              <input className={input} value={phone} onChange={(e) => setPhone(e.target.value.replace(/\D/g, "").slice(0, 10))} placeholder="Mobile number" inputMode="numeric" required />
            </>}
            <input className={input} value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email address" type="email" required />
            {mode !== "reset" && <input className={input} value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Password" type="password" required />}
            {err && <p className="rounded-xl bg-red-50 px-3 py-2 text-sm font-bold text-accent-600 dark:bg-stone-800">{err}</p>}
            <button className="w-full rounded-2xl bg-accent-600 py-3.5 font-black text-white shadow hover:bg-accent-500">
              {mode === "signup" ? "Create Account" : mode === "reset" ? "Send Reset Link" : "Login — One Tap Demo"}
            </button>
            <div className="flex justify-between text-sm font-bold text-brand-700">
              {mode !== "signup" ? <button type="button" onClick={() => setMode("signup")}>New here? Sign up</button>
                : <button type="button" onClick={() => setMode("login")}>Already have an account? Login</button>}
              {mode !== "reset" && <button type="button" onClick={() => setMode("reset")}>Forgot password?</button>}
            </div>
          </form>
        )}
        <div className="mt-5 rounded-2xl bg-stone-50 p-4 text-xs leading-relaxed text-stone-600 dark:bg-stone-800 dark:text-stone-300">
          <p className="font-black text-stone-800 dark:text-white">Demo accounts (pre-filled, one tap):</p>
          <p>Customer: vikas@shopkart.in / shopkart123</p>
          <p>Admin: admin@shopkart.in / admin123 — <button className="font-black text-brand-700 underline"
            onClick={() => { setEmail("admin@shopkart.in"); setPassword("admin123"); setMode("login"); }}>fill admin login</button></p>
          <p className="mt-1">Demo mode hai — asli database login baad ke module mein connect hoga.</p>
        </div>
      </div>
    </div>
  );
}
