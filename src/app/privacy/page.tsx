import Link from "next/link";

export default function PrivacyPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
      <p className="rise inline-block rounded-full bg-gold-300/40 px-4 py-1.5 text-xs font-bold text-plum-900">Draft terms — not final without the shop owner&apos;s approval</p>
      <h1 className="rise rise-1 mt-4 font-display text-4xl font-black text-plum-900">Privacy Policy</h1>
      <p className="rise rise-2 mt-3 text-ink-muted">This site is a frontend demo — it has no server or database. Here is how your information is stored.</p>
      <div className="rise rise-3 mt-6 space-y-6 rounded-[2rem] border border-plum-100 bg-white p-8 shadow-sm">
        <div>
          <h2 className="font-display text-xl font-bold text-plum-900">Where Your Information Lives</h2>
          <p className="mt-2 leading-relaxed text-ink-soft">Cart and order information is stored only in your own browser (localStorage). It is never sent to any of our servers — because there is no server.</p>
        </div>
        <div className="border-t border-plum-100 pt-6">
          <h2 className="font-display text-xl font-bold text-plum-900">Orders Placed Here</h2>
          <p className="mt-2 leading-relaxed text-ink-soft">Orders placed on this demo site stay in your browser and do not reach the shop. To confirm a real order, please call the shop directly.</p>
        </div>
        <div className="border-t border-plum-100 pt-6">
          <h2 className="font-display text-xl font-bold text-plum-900">Third Parties</h2>
          <p className="mt-2 leading-relaxed text-ink-soft">This site uses no analytics or advertising trackers.</p>
        </div>
      </div>
      <div className="mt-6 text-center">
        <Link href="/contact" className="font-bold text-plum-900 underline transition-colors hover:text-gold-600">Contact Us →</Link>
      </div>
    </div>
  );
}
