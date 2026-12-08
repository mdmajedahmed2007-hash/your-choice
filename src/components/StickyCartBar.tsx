"use client";
import Link from "next/link";
import { useCart } from "@/components/CartProvider";
import { fmt } from "@/lib/site";

export default function StickyCartBar() {
  const { count, subtotal } = useCart();
  if (count === 0) return null;
  return (
    <>
      {/* Spacer so the fixed bar never covers footer content or buttons. */}
      <div className="h-[68px] md:hidden" aria-hidden="true" />
      <div className="bar-enter fixed inset-x-0 bottom-0 z-40 border-t-2 border-gold-400 bg-plum-950 px-3 py-3 text-white shadow-2xl md:hidden">
        <div className="flex items-center justify-between gap-2">
          <div className="min-w-0 leading-tight">
            <p className="truncate text-sm font-bold">{count} {count === 1 ? "item" : "items"} in cart</p>
            <p className="truncate text-xs text-gold-300">Total {fmt(subtotal)} <span className="text-white/60">(Demo Price)</span></p>
          </div>
          <div className="flex shrink-0 gap-2">
            <Link href="/cart" className="whitespace-nowrap rounded-full bg-white px-3 py-2.5 text-xs font-bold text-plum-950 transition-all duration-300 hover:scale-105 active:scale-95 sm:px-4 sm:text-sm">View Cart</Link>
            <Link href="/checkout" className="btn-shine whitespace-nowrap rounded-full bg-gold-400 px-3 py-2.5 text-xs font-bold text-plum-950 transition-all duration-300 hover:scale-105 active:scale-95 sm:px-4 sm:text-sm">Checkout</Link>
          </div>
        </div>
      </div>
    </>
  );
}
