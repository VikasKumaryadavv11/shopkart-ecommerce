"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useStore } from "@/lib/store";
import { Img } from "./ProductCard";

export default function CompareBar() {
  const { state, catalogue, toggleCompare } = useStore();
  const pathname = usePathname();
  const items = state.compare.map((s) => catalogue.find((p) => p.slug === s)).filter(Boolean);
  if (items.length === 0 || pathname === "/compare") return null;
  return (
    <div className="fixed bottom-20 left-1/2 z-40 flex -translate-x-1/2 items-center gap-2 rounded-2xl bg-brand-900/95 px-3 py-2 text-white shadow-2xl">
      {items.map((p) => p && (
        <span key={p.slug} className="relative">
          <Img src={p.image} alt={p.name} className="h-11 w-11 rounded-lg object-cover" />
          <button aria-label={`Remove ${p.name} from compare`} onClick={() => toggleCompare(p.slug)}
            className="absolute -right-1.5 -top-1.5 grid h-5 w-5 place-items-center rounded-full bg-accent-600 text-[10px] font-black">✕</button>
        </span>
      ))}
      <Link href="/compare" className="rounded-xl bg-yellow-400 px-4 py-2 text-sm font-black text-stone-900">Compare ({items.length})</Link>
    </div>
  );
}
