import Link from "next/link";

export default function DeliveryPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
      <p className="rise text-xs font-bold uppercase tracking-[0.3em] text-gold-600">Delivery Info</p>
      <h1 className="rise rise-1 mt-2 font-display text-4xl font-black text-plum-900">Delivery</h1>
      <div className="rise rise-2 mt-6 space-y-6 rounded-[2rem] border border-plum-100 bg-white p-8 shadow-sm">
        <div>
          <h2 className="font-display text-xl font-bold text-plum-900">Delivery Charge: ৳150 (Demo)</h2>
          <p className="mt-2 leading-relaxed text-ink-soft">The shop has not published a delivery fee or delivery areas yet. The ৳150 shown at checkout is a demo charge — please confirm the real delivery charge and area with the shop before ordering.</p>
        </div>
        <div className="border-t border-plum-100 pt-6">
          <h2 className="font-display text-xl font-bold text-plum-900">How to Order</h2>
          <ol className="mt-2 list-decimal space-y-2 pl-5 text-ink-soft">
            <li>Order from the site — you will get an order number (e.g. YC-2026-XXXX).</li>
            <li>Track your order anytime from the Track page using the order number.</li>
            <li>Call the shop to confirm your order and delivery details.</li>
          </ol>
        </div>
        <div className="border-t border-plum-100 pt-6">
          <h2 className="font-display text-xl font-bold text-plum-900">Payment</h2>
          <p className="mt-2 leading-relaxed text-ink-soft">The shop has not confirmed cash on delivery — please confirm with the shop before ordering.</p>
        </div>
      </div>
      <div className="mt-6 text-center">
        <Link href="/collection" className="font-bold text-plum-900 underline transition-colors hover:text-gold-600">Shop the Collection →</Link>
      </div>
    </div>
  );
}
