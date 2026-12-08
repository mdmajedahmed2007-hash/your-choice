import { SITE } from "@/lib/site";

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
      <p className="rise text-xs font-bold uppercase tracking-[0.3em] text-gold-600">Contact</p>
      <h1 className="rise rise-1 mt-2 font-display text-4xl font-black text-plum-900 sm:text-5xl">Talk to Us</h1>
      <p className="rise rise-2 mt-3 max-w-2xl text-ink-muted">Questions about orders, sizes, prices or delivery? Call us, or visit the shop in person.</p>

      <div className="mt-10 grid gap-6 md:grid-cols-2">
        <div className="rise rise-2 rounded-[2rem] bg-plum-900 p-8 text-white">
          <h2 className="font-display text-2xl font-bold text-gold-300">Call the Shop</h2>
          <p className="mt-3 text-white/75">The fastest way to reach us is by phone.</p>
          <a href={`tel:+${SITE.phoneIntl}`} className="mt-6 inline-block rounded-full bg-gold-400 px-7 py-3.5 font-bold text-plum-950 shadow-lg transition-all duration-300 hover:scale-105">Call: {SITE.phoneDisplay} →</a>
          <p className="mt-4 text-sm text-white/70">Facebook: <a href={SITE.facebook} target="_blank" rel="noopener noreferrer" className="font-bold text-white underline">Your.choice</a></p>
        </div>
        <div className="rise rise-3 rounded-[2rem] border border-plum-100 bg-white p-8 shadow-sm">
          <h2 className="font-display text-2xl font-bold text-plum-900">Shop Address</h2>
          <address className="mt-4 space-y-2 not-italic leading-relaxed text-ink-soft">
            <p className="font-bold text-plum-900">{SITE.address}</p>
            <p>Phone: <a href={`tel:+${SITE.phoneIntl}`} className="font-bold text-plum-900">{SITE.phoneDisplay}</a></p>
            <p>Facebook: <a href={SITE.facebook} target="_blank" rel="noopener noreferrer" className="font-bold text-plum-900 underline">Your.choice ({SITE.followers} followers)</a></p>
          </address>
        </div>
      </div>

      <div className="rise rise-3 mt-8 rounded-2xl border border-plum-100 bg-ivory-deep p-6">
        <h2 className="font-bold text-plum-900">How to Order</h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-ink-soft">
          <li>Pick your favourite outfits from the collection and choose a size.</li>
          <li>Checkout from your cart — you will get an order number.</li>
          <li>Track your order anytime from the Track page using the order number.</li>
          <li>Call the shop to confirm your order and delivery details.</li>
        </ol>
        <p className="mt-3 text-sm text-ink-muted">The shop has not confirmed cash on delivery — please confirm with the shop before ordering.</p>
      </div>
    </div>
  );
}
