"use client";
import Link from "next/link";
import { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { SITE, fmt, loadOrders, type Order } from "@/lib/site";

function SuccessInner() {
  const params = useSearchParams();
  const ref = params.get("ref") ?? "";
  const [order, setOrder] = useState<Order | null>(null);

  useEffect(() => {
    if (ref) setOrder(loadOrders().find((o) => o.id === ref) ?? null);
  }, [ref]);

  return (
    <div className="mx-auto max-w-3xl px-4 py-14 sm:px-6">
      <div className="page-enter rounded-[2rem] border border-plum-100 bg-white p-8 text-center shadow-sm sm:p-12">
        <p className="pop mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-green-100 text-4xl" aria-hidden>✓</p>
        <h1 className="mt-6 font-display text-4xl font-black text-plum-900">Order Placed!</h1>
        <p className="mt-3 text-lg text-ink-muted">
          Your order number: <span className="font-display text-2xl font-black text-plum-900">{ref || "—"}</span>
        </p>
        <p className="mx-auto mt-5 max-w-xl rounded-2xl border-2 border-gold-400/70 bg-gold-300/10 px-5 py-4 text-sm font-bold leading-relaxed text-plum-900">
          Demo store: your order is saved only in this browser and does not reach the shop.
        </p>

        {order && (
          <div className="mt-8 rounded-2xl bg-ivory-deep p-6 text-left">
            <h2 className="font-display text-lg font-bold text-plum-900">Order Summary</h2>
            <ul className="mt-3 space-y-2 text-sm text-ink-soft">
              {order.items.map((it, i) => (
                <li key={i} className="flex justify-between gap-3">
                  <span>{it.name} ({it.size}) × {it.qty}</span>
                  <span className="font-bold text-plum-900">{fmt(it.price * it.qty)}</span>
                </li>
              ))}
            </ul>
            <dl className="mt-4 space-y-1 border-t border-plum-100 pt-3 text-sm">
              <div className="flex justify-between"><dt>Products Total</dt><dd className="font-bold">{fmt(order.subtotal)}</dd></div>
              <div className="flex justify-between"><dt>Delivery Charge</dt><dd className="font-bold">{fmt(order.delivery)}</dd></div>
              <div className="flex justify-between text-base"><dt className="font-bold text-plum-900">Total</dt><dd className="font-display font-black text-plum-900">{fmt(order.total)}</dd></div>
            </dl>
            <p className="mt-3 text-xs text-ink-muted">All prices are demo prices — real prices must be set before pitching. Name: {order.customer.name} · Phone: {order.customer.phone}</p>
            <p className="mt-2 text-xs text-ink-muted">
              Questions about your order? Call the shop: <a href={`tel:+${SITE.phoneIntl}`} className="font-bold text-plum-900 underline">{SITE.phoneDisplay}</a>.
            </p>
          </div>
        )}

        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
          <Link href={`/track?ref=${encodeURIComponent(ref)}`} className="rounded-full bg-plum-900 px-7 py-3.5 font-bold text-white transition-all duration-300 hover:scale-105">Track Your Order</Link>
          <Link href="/collection" className="rounded-full border-2 border-plum-900 px-7 py-3.5 font-bold text-plum-900 transition-colors duration-300 hover:bg-plum-900 hover:text-white">Shop More</Link>
        </div>
      </div>
    </div>
  );
}

export default function SuccessPage() {
  return (
    <Suspense fallback={<div className="mx-auto max-w-3xl px-4 py-20 text-center text-ink-muted">Loading…</div>}>
      <SuccessInner />
    </Suspense>
  );
}
