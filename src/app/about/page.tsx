import Link from "next/link";
import { SITE } from "@/lib/site";

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      <div className="grid gap-10 lg:grid-cols-2">
        <div>
          <p className="rise text-xs font-bold uppercase tracking-[0.3em] text-gold-600">About Us</p>
          <h1 className="rise rise-1 mt-2 font-display text-4xl font-black leading-tight text-plum-900 sm:text-5xl">Your Choice<span className="text-gold-500">.</span></h1>
          <p className="rise rise-2 mt-4 text-lg leading-relaxed text-ink-soft">
            A men&apos;s fashion shop in Sonargaon, Narayanganj. Printed shirts, graphic
            long-sleeves, henley and racing jacket — fresh styles from the shop&apos;s
            new collection, so you dress your own way.
          </p>
          <blockquote className="rise rise-3 mt-8 rounded-3xl border-2 border-gold-400/60 bg-white p-8 shadow-sm">
            <p className="font-display text-3xl font-bold text-plum-900">Your style, your choice.</p>
            <p className="mt-3 text-ink-muted">Fresh prints, bold graphics and classic fits — picked for men who dress their own way.</p>
          </blockquote>
          <div className="rise rise-4 mt-8 grid grid-cols-3 gap-4 text-center">
            <div className="card-lift rounded-2xl bg-plum-50 p-4"><p className="font-display text-3xl font-black text-plum-900">34K</p><p className="mt-1 text-xs text-ink-muted">Facebook Followers</p></div>
            <div className="card-lift rounded-2xl bg-plum-50 p-4"><p className="font-display text-3xl font-black text-plum-900">10</p><p className="mt-1 text-xs text-ink-muted">New Products</p></div>
            <div className="card-lift rounded-2xl bg-plum-50 p-4"><p className="font-display text-3xl font-black text-plum-900">M–XL</p><p className="mt-1 text-xs text-ink-muted">All Sizes</p></div>
          </div>
        </div>
        <div>
          <img src="/images/banner.webp" alt="The shop's banner" width={1600} height={614} className="w-full rounded-[2rem] object-cover shadow-md transition-transform duration-500 hover:scale-[1.01]" />
          <div className="mt-6 overflow-hidden rounded-[2rem] border border-plum-100 bg-white shadow-sm">
            <img src="/images/racing-jacket.webp" alt="Vintage Racing Jacket — White & Black" width={540} height={720} loading="lazy" className="aspect-[3/4] w-full object-cover transition-transform duration-500 hover:scale-[1.02]" />
          </div>
        </div>
      </div>

      <section className="reveal mt-14 rounded-[2rem] bg-plum-900 p-8 text-white sm:p-12">
        <h2 className="font-display text-3xl font-black">Our Promise</h2>
        <ul className="mt-6 grid gap-4 sm:grid-cols-3">
          <li className="rounded-2xl bg-white/10 p-6 transition-all duration-300 hover:bg-white/15"><p className="font-display text-xl font-bold text-gold-300">New Collections</p><p className="mt-2 text-sm text-white/75">Fresh styles in line with the latest trends — new on Facebook every day.</p></li>
          <li className="rounded-2xl bg-white/10 p-6 transition-all duration-300 hover:bg-white/15"><p className="font-display text-xl font-bold text-gold-300">Quality First</p><p className="mt-2 text-sm text-white/75">What you see in the photo is what you get in hand.</p></li>
          <li className="rounded-2xl bg-white/10 p-6 transition-all duration-300 hover:bg-white/15"><p className="font-display text-xl font-bold text-gold-300">Easy Ordering</p><p className="mt-2 text-sm text-white/75">Order right here on the site and track it by your order number.</p></li>
        </ul>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/collection" className="rounded-full bg-gold-400 px-7 py-3.5 font-bold text-plum-950 transition-all duration-300 hover:scale-105">Shop the Collection →</Link>
          <Link href="/contact" className="rounded-full border-2 border-white/40 px-7 py-3.5 font-bold text-white transition-colors duration-300 hover:border-gold-400 hover:text-gold-300">Contact Us</Link>
        </div>
      </section>
    </div>
  );
}
