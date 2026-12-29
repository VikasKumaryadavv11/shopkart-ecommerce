import { ProductSkeleton } from "@/components/States";
export default function Loading() {
  return <div className="mx-auto grid max-w-7xl gap-5 px-4 py-10 sm:grid-cols-2 sm:px-6 lg:grid-cols-4">{[1,2,3,4].map((i) => <ProductSkeleton key={i} />)}</div>;
}
