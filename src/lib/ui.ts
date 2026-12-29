export const statusColor = (st: string) =>
  st === "Delivered" ? "bg-green-600 text-white" : st === "Cancelled" ? "bg-accent-600 text-white" :
  st === "Shipped" ? "bg-brand-600 text-white" : "bg-yellow-400 text-stone-900";
