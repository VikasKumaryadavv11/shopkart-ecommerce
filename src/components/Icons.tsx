import type { ComponentType } from "react";
type P = { className?: string };
const base = (className = "h-6 w-6") => ({
  className, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor",
  strokeWidth: 1.9, strokeLinecap: "round" as const, strokeLinejoin: "round" as const, "aria-hidden": true,
});

export const BagIcon = ({ className }: P) => (
  <svg {...base(className)}><path d="M5 8h14l-1.2 12a2 2 0 0 1-2 1.8H8.2a2 2 0 0 1-2-1.8L5 8Z" fill="currentColor" fillOpacity=".18"/><path d="M8.5 10V6.5a3.5 3.5 0 0 1 7 0V10"/></svg>
);
export const ShirtIcon = ({ className }: P) => (
  <svg {...base(className)}><path d="M8.5 4 3 7.5l2 3.5 2-1v9h10v-9l2 1 2-3.5L15.5 4a3.5 3.5 0 0 1-7 0Z" fill="currentColor" fillOpacity=".18"/></svg>
);
export const PhoneIcon = ({ className }: P) => (
  <svg {...base(className)}><rect x="7" y="2.5" width="10" height="19" rx="2.5" fill="currentColor" fillOpacity=".18"/><path d="M10.5 5h3M12 18.6h.01"/></svg>
);
export const HeadphoneIcon = ({ className }: P) => (
  <svg {...base(className)}><path d="M4 15v-2a8 8 0 0 1 16 0v2"/><rect x="3" y="14" width="4" height="7" rx="2" fill="currentColor" fillOpacity=".25"/><rect x="17" y="14" width="4" height="7" rx="2" fill="currentColor" fillOpacity=".25"/><path d="M19 21a3 3 0 0 1-3 1h-2"/></svg>
);
export const LipstickIcon = ({ className }: P) => (
  <svg {...base(className)}><path d="M10 3.5c1.8-.8 3.2.4 3.2 2.4V10H10V3.5Z" fill="currentColor" fillOpacity=".35"/><path d="M8.8 10h5.6v3H8.8zM8 13h7.2v8H8z" fill="currentColor" fillOpacity=".15"/><path d="M16.5 5.5l.6 1.6 1.6.6-1.6.6-.6 1.6-.6-1.6-1.6-.6 1.6-.6.6-1.6Z" fill="currentColor" stroke="none"/></svg>
);
export const SofaIcon = ({ className }: P) => (
  <svg {...base(className)}><path d="M6 11V8a3 3 0 0 1 3-3h6a3 3 0 0 1 3 3v3"/><path d="M4 13a2 2 0 0 1 4 0v1h8v-1a2 2 0 0 1 4 0v3a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-3Z" fill="currentColor" fillOpacity=".18"/><path d="M6 20v1.5M18 20v1.5"/></svg>
);
export const FridgeIcon = ({ className }: P) => (
  <svg {...base(className)}><rect x="6" y="2.5" width="12" height="19" rx="2" fill="currentColor" fillOpacity=".15"/><path d="M6 9.5h12M15.5 5.5v2M15.5 12v3"/></svg>
);
export const BasketIcon = ({ className }: P) => (
  <svg {...base(className)}><path d="M4 10h16l-1.6 9a2 2 0 0 1-2 1.6H7.6a2 2 0 0 1-2-1.6L4 10Z" fill="currentColor" fillOpacity=".18"/><path d="M8 10l3.5-6M16 10l-3.5-6M8.5 14v3M12 14v3M15.5 14v3"/></svg>
);
export const TeddyIcon = ({ className }: P) => (
  <svg {...base(className)}><circle cx="6" cy="6" r="2.6" fill="currentColor" fillOpacity=".2"/><circle cx="18" cy="6" r="2.6" fill="currentColor" fillOpacity=".2"/><circle cx="12" cy="11" r="6" fill="currentColor" fillOpacity=".15"/><circle cx="10" cy="10" r=".4" fill="currentColor"/><circle cx="14" cy="10" r=".4" fill="currentColor"/><ellipse cx="12" cy="13.5" rx="2.2" ry="1.6"/><path d="M8 19.5c1 1.4 7 1.4 8 0"/></svg>
);
export const BallIcon = ({ className }: P) => (
  <svg {...base(className)}><circle cx="12" cy="12" r="9" fill="currentColor" fillOpacity=".15"/><path d="M12 3v18M3.5 9h17M3.5 15h17M6 5.5c3 2.5 3 10.5 0 13M18 5.5c-3 2.5-3 10.5 0 13"/></svg>
);
export const ChairIcon = ({ className }: P) => (
  <svg {...base(className)}><path d="M7 3v9h10V3M7 12v9M17 12v9M7 16h10" /><path d="M7 3h10v5H7z" fill="currentColor" fillOpacity=".18"/></svg>
);
export const PlaneIcon = ({ className }: P) => (
  <svg {...base(className)}><path d="M21 3 10.5 13.5M21 3l-6.8 18-3.7-7.5L3 9.8 21 3Z" fill="currentColor" fillOpacity=".18"/></svg>
);
export const HomeIcon = ({ className }: P) => (
  <svg {...base(className)}><path d="M4 11.5 12 4l8 7.5" /><path d="M6 10v10h12V10" fill="currentColor" fillOpacity=".15"/><path d="M10 20v-5h4v5"/></svg>
);
export const GridIcon = ({ className }: P) => (
  <svg {...base(className)}><rect x="4" y="4" width="7" height="7" rx="2" fill="currentColor" fillOpacity=".25"/><rect x="13" y="4" width="7" height="7" rx="2"/><rect x="4" y="13" width="7" height="7" rx="2"/><rect x="13" y="13" width="7" height="7" rx="2" fill="currentColor" fillOpacity=".25"/></svg>
);
export const UserIcon = ({ className }: P) => (
  <svg {...base(className)}><circle cx="12" cy="8" r="4" fill="currentColor" fillOpacity=".2"/><path d="M4.5 20.5a7.5 7.5 0 0 1 15 0"/></svg>
);
export const CartIcon = ({ className }: P) => (
  <svg {...base(className)}><path d="M3 4h2.2l2.3 11.2a2 2 0 0 0 2 1.6h8.2a2 2 0 0 0 2-1.6L21.5 8H6"/><circle cx="10" cy="20.5" r="1.3" fill="currentColor"/><circle cx="17.5" cy="20.5" r="1.3" fill="currentColor"/></svg>
);
export const SearchIcon = ({ className }: P) => (
  <svg {...base(className)}><circle cx="11" cy="11" r="6.5"/><path d="m20 20-4-4"/></svg>
);
export const MicIcon = ({ className }: P) => (
  <svg {...base(className)}><rect x="9" y="3" width="6" height="11" rx="3" fill="currentColor" fillOpacity=".2"/><path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21"/></svg>
);
export const PinIcon = ({ className }: P) => (
  <svg {...base(className)}><path d="M12 21s-6.5-5.6-6.5-10.5a6.5 6.5 0 0 1 13 0C18.5 15.4 12 21 12 21Z" fill="currentColor" fillOpacity=".25"/><circle cx="12" cy="10.5" r="2.3"/></svg>
);
export const CoinIcon = ({ className }: P) => (
  <svg {...base(className)}><circle cx="12" cy="12" r="8.5" fill="currentColor" fillOpacity=".3"/><path d="M12 7.5v9M9.8 9.6c.6-.8 3.8-.8 4.4.4.5 1-.4 1.7-2.2 2s-2.7 1-2.2 2c.6 1.2 3.8 1.2 4.4.4"/></svg>
);
export const BoltIcon = ({ className }: P) => (
  <svg {...base(className)}><path d="M13 2.5 5 13.5h5L9.5 21.5 19 10h-5.5L13 2.5Z" fill="currentColor" fillOpacity=".3"/></svg>
);
export const TagIcon = ({ className }: P) => (
  <svg {...base(className)}><path d="M3.5 12.5v-9h9L21 12l-8.5 8.5-9-8Z" fill="currentColor" fillOpacity=".18"/><circle cx="8" cy="8" r="1.4" fill="currentColor"/></svg>
);
export const HeartIcon = ({ className }: P) => (
  <svg {...base(className)}><path d="M12 20.5S4 15.5 4 9.8A4.3 4.3 0 0 1 12 7a4.3 4.3 0 0 1 8 2.8c0 5.7-8 10.7-8 10.7Z" fill="currentColor" fillOpacity=".2"/></svg>
);
export const BoxIcon = ({ className }: P) => (
  <svg {...base(className)}><path d="M4 8l8-4 8 4v8l-8 4-8-4V8Z" fill="currentColor" fillOpacity=".15"/><path d="M4 8l8 4 8-4M12 12v8"/></svg>
);
export const StarIcon = ({ className }: P) => (
  <svg {...base(className)}><path d="m12 3.5 2.6 5.3 5.9.9-4.2 4.1 1 5.8-5.3-2.8-5.3 2.8 1-5.8L3.5 9.7l5.9-.9L12 3.5Z" fill="currentColor" fillOpacity=".3"/></svg>
);
export const GiftIcon = ({ className }: P) => (
  <svg {...base(className)}><rect x="4" y="10" width="16" height="4" /><path d="M6 14v7h12v-7M12 10v11M12 10a3 3 0 1 1 3-3c0 2-3 3-3 3Zm0 0a3 3 0 1 0-3-3c0 2 3 3 3 3Z"/></svg>
);
export const BellIcon = ({ className }: P) => (
  <svg {...base(className)}><path d="M6 16v-5a6 6 0 0 1 12 0v5l1.5 3h-15L6 16Z" fill="currentColor" fillOpacity=".18"/><path d="M10 21a2.2 2.2 0 0 0 4 0"/></svg>
);
export const GearIcon = ({ className }: P) => (
  <svg {...base(className)}><circle cx="12" cy="12" r="3.2"/><path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M18.4 5.6l-2.1 2.1M7.7 16.3l-2.1 2.1"/></svg>
);
export const SunIcon = ({ className }: P) => (
  <svg {...base(className)}><circle cx="12" cy="12" r="4" fill="currentColor" fillOpacity=".3"/><path d="M12 2.5v2.5M12 19v2.5M2.5 12H5M19 12h2.5M5 5l1.8 1.8M17.2 17.2 19 19M19 5l-1.8 1.8M6.8 17.2 5 19"/></svg>
);
export const MoonIcon = ({ className }: P) => (
  <svg {...base(className)}><path d="M20 14.5A8.5 8.5 0 1 1 9.5 4a7 7 0 0 0 10.5 10.5Z" fill="currentColor" fillOpacity=".25"/></svg>
);
export const HeadsetIcon = ({ className }: P) => (
  <svg {...base(className)}><path d="M4 14v-2a8 8 0 0 1 16 0v2"/><rect x="3" y="13" width="4" height="6" rx="2" fill="currentColor" fillOpacity=".25"/><rect x="17" y="13" width="4" height="6" rx="2" fill="currentColor" fillOpacity=".25"/><path d="M19 19a3.5 3.5 0 0 1-3.5 2.5H12"/></svg>
);

const categoryIcons: Record<string, ComponentType<P>> = {
  fashion: ShirtIcon, mobiles: PhoneIcon, electronics: HeadphoneIcon, beauty: LipstickIcon,
  home: SofaIcon, appliances: FridgeIcon, grocery: BasketIcon, toys: TeddyIcon,
  sports: BallIcon, furniture: ChairIcon, travel: PlaneIcon,
};
// Har category ka apna rang-daar gradient (Spider-Man red/navy family ke saath match)
const categoryColors: Record<string, string> = {
  fashion: "from-rose-500 to-red-700", mobiles: "from-sky-500 to-blue-800",
  electronics: "from-indigo-500 to-brand-900", beauty: "from-pink-500 to-rose-700",
  home: "from-amber-500 to-orange-700", appliances: "from-cyan-600 to-sky-800",
  grocery: "from-green-500 to-emerald-700", toys: "from-violet-500 to-purple-800",
  sports: "from-orange-500 to-red-700", furniture: "from-amber-700 to-yellow-900",
  travel: "from-blue-500 to-indigo-800",
};

export function CategoryIcon({ slug, className = "h-6 w-6" }: { slug: string; className?: string }) {
  const Icon = categoryIcons[slug] ?? BagIcon;
  return <Icon className={className} />;
}
export function CategoryBadge({ slug, size = "h-11 w-11", iconClass = "h-6 w-6" }: { slug: string; size?: string; iconClass?: string }) {
  return (
    <span className={`grid ${size} shrink-0 place-items-center rounded-full bg-gradient-to-br ${categoryColors[slug] ?? "from-accent-600 to-brand-900"} text-white shadow-md ring-2 ring-white/70`}>
      <CategoryIcon slug={slug} className={iconClass} />
    </span>
  );
}
