"use client";
import Link from "next/link";
import { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { SITE, fmt, loadOrders, type Order } from "@/lib/site";

function TrackInner() {
  const params = useSearchParams();
  const [ref, setRef] = useState(params.get("ref") ?? "");
  const [order, setOrder] = useState<Order | null>(null);
  const [searched, setSearched] = useState(false);

  useEffect(() => {
    const r = params.get("ref");
    if (r) { setRef(r); setOrder(loadOrders().find((o) => o.id === r) ?? null); setSearched(true); }
  }, [params]);

  const search = (e: React.FormEvent) => {
    e.preventDefault();
    const r = ref.trim().toUpperCase();
    setOrder(loadOrders().find((o) => o.id === r) ?? null);
    setSearched(true);
  };

  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
      <h1 className="rise font-display text-4xl font-black text-plum-900">Track Your Order</h1>
      <p className="rise rise-1 mt-2 text-ink-muted">Enter your order number (e.g. YC-2026-1234). Orders are saved in this browser only.</p>

      <form onSubmit={search} className="rise rise-2 mt-8 flex flex-col gap-3 rounded-2xl border border-plum-100 bg-white p-6 shadow-sm sm:flex-row">
        <label htmlFor="ref" className="sr-only">Order number</label>
        <input id="ref" value={ref} onChange={(e) => setRef(e.target.value)} placeholder="YC-2026-XXXX" className="flex-1 rounded-xl border-2 border-plum-100 px-4 py-3.5 font-bold tracking-wide transition-colors focus:border-gold-500" />
        <button type="submit" className="rounded-full bg-plum-900 px-8 py-3.5 font-bold text-white transition-all duration-300 hover:scale-105">Search</button>
      </form>

      {searched && !order && (
        <div role="alert" className="mt-6 rounded-2xl bg-red-50 p-6 text-red-700">
          <p className="font-bold">Order not found.</p>
          <p className="mt-1 text-sm">Please check the order number. Orders only exist in the browser where they were placed. To confirm an order, call the shop: {SITE.phoneDisplay}</p>
        </div>
      )}

      {order && (
        <div className="page-enter mt-6 rounded-2xl border border-plum-100 bg-white p-6 shadow-sm sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="font-display text-2xl font-bold text-plum-900">{order.id}</h2>
            <span className="rounded-full bg-gold-300/40 px-4 py-1.5 text-sm font-bold text-plum-900">Demo Order — Saved in Browser</span>
          </div>
          <p className="mt-2 text-sm text-ink-muted">Order date: {new Date(order.date).toLocaleString("en-GB", { dateStyle: "medium", timeStyle: "short" })}</p>

          <ol className="mt-6 space-y-0">
            {["Order placed", "Saved in your browser", "Shop confirmation"].map((step, i) => (
              <li key={step} className="relative flex gap-4 pb-6 last:pb-0">
                <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full font-bold ${i === 0 ? "bg-plum-900 text-white" : "border-2 border-plum-100 bg-ivory text-plum-900"}`}>{i + 1}</span>
                <div>
                  <p className="font-bold text-plum-900">{step}</p>
                  <p className="text-sm text-ink-muted">
                    {i === 0 && "Your order has been placed on this site."}
                    {i === 1 && "The order is saved only in this browser — it does not reach the shop."}
                    {i === 2 && "This is a demo store, so the shop does not confirm orders from here. Call the shop to confirm your order."}
                  </p>
                </div>
              </li>
            ))}
          </ol>

          <div className="mt-6 rounded-2xl bg-ivory-deep p-5">
            <h3 className="font-bold text-plum-900">Ordered Products</h3>
            <ul className="mt-3 space-y-2 text-sm text-ink-soft">
              {order.items.map((it, i) => (
                <li key={i} className="flex justify-between gap-3"><span>{it.name} ({it.size}) × {it.qty}</span><span className="font-bold text-plum-900">{fmt(it.price * it.qty)}</span></li>
              ))}
            </ul>
            <p className="mt-3 flex justify-between border-t border-plum-100 pt-3 font-bold text-plum-900"><span>Total (Demo Price)</span><span>{fmt(order.total)}</span></p>
            <p className="mt-2 text-sm text-ink-muted">Name: {order.customer.name} · Phone: {order.customer.phone} · {order.customer.address}, {order.customer.district}</p>
          </div>
          <Link href="/collection" className="mt-6 inline-block rounded-full bg-plum-900 px-7 py-3 font-bold text-white transition-all duration-300 hover:scale-105">Shop More →</Link>
        </div>
      )}
    </div>
  );
}

export default function TrackPage() {
  return (
    <Suspense fallback={<div className="mx-auto max-w-3xl px-4 py-20 text-center text-ink-muted">Loading…</div>}>
      <TrackInner />
    </Suspense>
  );
}
