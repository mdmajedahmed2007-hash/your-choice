import Link from "next/link";

export default function ReturnsPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
      <p className="rise inline-block rounded-full bg-gold-300/40 px-4 py-1.5 text-xs font-bold text-plum-900">Draft terms — not final without the shop owner&apos;s approval</p>
      <h1 className="rise rise-1 mt-4 font-display text-4xl font-black text-plum-900">Returns &amp; Exchange Policy</h1>
      <p className="rise rise-2 mt-3 text-ink-muted">The shop has not shared any return or refund policy yet. The terms below are drafts — they must be confirmed with the owner before pitching.</p>
      <div className="rise rise-3 mt-6 space-y-6 rounded-[2rem] border border-plum-100 bg-white p-8 shadow-sm">
        <div>
          <h2 className="font-display text-xl font-bold text-plum-900">Draft Term 1 — Wrong Size or Defect</h2>
          <p className="mt-2 leading-relaxed text-ink-soft">If a product arrives defective or in the wrong size, contact the shop within 48 hours of delivery with photos. Whether the shop arranges an exchange is the shop&apos;s decision.</p>
        </div>
        <div className="border-t border-plum-100 pt-6">
          <h2 className="font-display text-xl font-bold text-plum-900">Draft Term 2 — Used Products</h2>
          <p className="mt-2 leading-relaxed text-ink-soft">Used, washed, or tag-removed products cannot be exchanged.</p>
        </div>
        <div className="border-t border-plum-100 pt-6">
          <h2 className="font-display text-xl font-bold text-plum-900">Draft Term 3 — Refunds</h2>
          <p className="mt-2 leading-relaxed text-ink-soft">The shop has not shared any refund rules yet. Please confirm with the shop before ordering.</p>
        </div>
      </div>
      <div className="mt-6 text-center">
        <Link href="/contact" className="font-bold text-plum-900 underline transition-colors hover:text-gold-600">Contact Us →</Link>
      </div>
    </div>
  );
}
