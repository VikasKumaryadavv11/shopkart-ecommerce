"use client";
import { ErrorState } from "@/components/States";
export default function ErrorPage() {
  return <div className="mx-auto max-w-3xl px-4 py-16"><ErrorState message="Page load nahi ho paya. Please refresh karke dobara try karein." /></div>;
}
