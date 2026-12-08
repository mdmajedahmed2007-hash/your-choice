import Link from "next/link";
import Marquee from "@/components/Marquee";
import ProductCard from "@/components/ProductCard";
import { PRODUCTS, SITE, fmt } from "@/lib/site";

const FEATURED = PRODUCTS.filter((p) => p.featured);

export default function Home() {
  return (
    <div>
      {/* HERO — editorial */}
      <section className="relative overflow-hidden bg-plum-950 text-white">
        <p className="pointer-events-none absolute -right-6 top-2 select-none font-display text-[26vw] font-black leading-none text-white/[0.04]">YC</p>
        <div className="relative mx-auto grid max-w-7xl gap-10 px-4 pb-14 pt-12 sm:px-6 lg:grid-cols-12 lg:pb-20 lg:pt-16">
          <div className="lg:col-span-7">
            <p className="rise rise-1 inline-flex items-center gap-2 rounded-full border border-gold-400/60 px-4 py-1.5 text-xs font-bold tracking-widest text-gold-300">
              ✦ NEW COLLECTION 2026 &middot; SONARGAON
            </p>
            <h1 className="rise rise-2 mt-6 font-display text-5xl font-black leading-[0.95] sm:text-7xl lg:text-8xl">
              Your Style,<br />
              <span className="text-gradient-anim">Your</span><br />
              Choice<span className="text-gold-400">.</span>
            </h1>
            <p className="rise rise-3 mt-6 max-w-xl text-lg leading-relaxed text-white/75">
              Your Choice — men&apos;s fashion from Sonargaon, Narayanganj.
              Printed shirts, graphic long-sleeves, henley and racing jacket — order right here on the site.
            </p>
            <div className="rise rise-4 mt-8 flex flex-wrap gap-3">
              <Link href="/collection" className="btn-arrow btn-shine shine-auto glow-pulse rounded-full bg-gold-400 px-7 py-3.5 text-base font-bold text-plum-950 shadow-lg transition-all duration-300 hover:scale-105 hover:shadow-xl active:scale-[0.98]">
                Shop the Collection →
              </Link>
              <Link href="/about" className="rounded-full border-2 border-white/40 px-7 py-3.5 text-base font-bold text-white transition-colors duration-300 hover:border-gold-400 hover:text-gold-300">
                Visit the Shop
              </Link>
            </div>
            <div className="rise rise-5 mt-10 flex flex-wrap gap-x-8 gap-y-3 text-sm text-white/70">
              <p><span className="font-display text-2xl font-bold text-white">{SITE.followers}</span><br />Facebook Followers</p>
              <p><span className="font-display text-2xl font-bold text-white">10</span><br />New Products</p>
              <p><span className="font-display text-2xl font-bold text-white">৳150</span><br />Demo Delivery</p>
              <p><span className="font-display text-2xl font-bold text-white">M–XL</span><br />All Sizes</p>
            </div>
          </div>
          <div className="relative lg:col-span-5">
            <div className="floaty relative mx-auto max-w-sm overflow-hidden rounded-[2rem] border-4 border-gold-400/70 shadow-2xl">
              <img src="/images/racing-jacket.webp" alt="Vintage Racing Jacket — White & Black" width={675} height={900} className="aspect-[3/4] w-full object-cover" />
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-plum-950/90 to-transparent p-5 pt-16">
                <p className="text-xs font-bold tracking-widest text-gold-300">MOST WANTED</p>
                <p className="font-display text-xl font-bold">Vintage Racing Jacket</p>
                <p className="mt-1 text-sm text-white/80">{fmt(1850)} <span className="rounded-full bg-white/20 px-2 py-0.5 text-[11px] font-bold">Demo Price</span></p>
              </div>
            </div>
            <div className="bob absolute -left-2 top-6 rotate-[-6deg] rounded-xl bg-white px-4 py-2 text-sm font-bold text-plum-900 shadow-xl sm:-left-6">
              ✦ NEW IN
            </div>
          </div>
        </div>
      </section>

      <Marquee items={["MEN'S FASHION", "NEW COLLECTION 2026", "PRINTED SHIRTS", "YOUR STYLE, YOUR CHOICE", "SONARGAON • NARAYANGANJ", "SIZES M – XL"]} />

      {/* FEATURED — big hi-res images */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <div className="reveal flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.3em] text-gold-600">01 — Featured</p>
            <h2 className="mt-2 font-display text-4xl font-black text-plum-900 sm:text-5xl">The Statement Pieces<span className="text-gold-500">.</span></h2>
            <p className="mt-3 max-w-lg text-ink-muted">The two pieces everyone asks about — the navy henley and the vintage racing jacket, photographed in full detail.</p>
          </div>
          <Link href="/collection" className="btn-arrow rounded-full border-2 border-plum-900 px-6 py-3 text-sm font-bold text-plum-900 transition-all duration-300 hover:bg-plum-900 hover:text-white">See All →</Link>
        </div>
        <div className="mt-10 grid gap-5 sm:grid-cols-2">
          {FEATURED.map((p) => (
            <Link key={p.slug} href={`/product/${p.slug}`} className="reveal card-lift group relative block overflow-hidden rounded-3xl shadow-md">
              <img src={p.image} alt={`${p.name} — ${p.colour}`} width={540} height={720} loading="lazy" className="aspect-[3/4] w-full object-cover transition-transform duration-500 group-hover:scale-105" />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-plum-950/95 via-plum-950/40 to-transparent p-5 pt-20 text-white">
                <p className="text-xs font-bold tracking-widest text-gold-300">{p.colour.toUpperCase()}</p>
                <p className="font-display text-lg font-bold leading-tight">{p.name}</p>
                <p className="mt-1 text-sm">{fmt(p.price)} <span className="text-xs text-white/70">· Demo Price</span></p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* STATS BAND */}
      <section className="bg-plum-900 text-white">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-8 px-4 py-12 text-center sm:px-6 lg:grid-cols-4">
          <div><p className="font-display text-5xl font-black text-gold-400">34K</p><p className="mt-2 text-sm text-white/70">Facebook Followers</p></div>
          <div><p className="font-display text-5xl font-black text-gold-400">10</p><p className="mt-2 text-sm text-white/70">New Products</p></div>
          <div><p className="font-display text-5xl font-black text-gold-400">৳150</p><p className="mt-2 text-sm text-white/70">Demo Delivery</p></div>
          <div><p className="font-display text-5xl font-black text-gold-400">M–XL</p><p className="mt-2 text-sm text-white/70">All Sizes Available</p></div>
        </div>
      </section>

      {/* ALL PRODUCTS */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <div className="reveal flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.3em] text-gold-600">02 — Full Collection</p>
            <h2 className="mt-2 font-display text-4xl font-black text-plum-900 sm:text-5xl">The New Collection<span className="text-gold-500">.</span></h2>
            <p className="mt-3 max-w-lg text-ink-muted">Printed shirts, graphic long-sleeves, henley and jacket — all in one place. Tap a product for details.</p>
          </div>
          <Link href="/collection" className="btn-arrow rounded-full border-2 border-plum-900 px-6 py-3 text-sm font-bold text-plum-900 transition-all duration-300 hover:bg-plum-900 hover:text-white">View All →</Link>
        </div>
        <div className="mt-10 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
          {PRODUCTS.map((p) => <ProductCard key={p.slug} p={p} />)}
        </div>
        <p className="mt-6 text-center text-sm text-ink-muted">All prices on this site are <span className="font-bold text-plum-900">demo prices</span> — real prices must be confirmed with the shop owner before pitching.</p>
      </section>

      {/* TRUST */}
      <section className="mx-auto grid max-w-7xl gap-6 px-4 pb-16 sm:px-6 lg:grid-cols-2">
        <blockquote className="reveal flex flex-col justify-center rounded-[2rem] border-2 border-gold-400/60 bg-white p-8 shadow-sm sm:p-10">
          <p className="font-display text-6xl leading-none text-gold-400">&ldquo;</p>
          <p className="font-display text-3xl font-bold leading-snug text-plum-900">Your style, your choice.</p>
          <p className="mt-4 text-lg text-ink-muted">Fresh prints, bold graphics and classic fits — picked for men who dress their own way.</p>
          <footer className="mt-6 text-sm font-bold text-gold-600">— Your Choice, Sonargaon</footer>
        </blockquote>
        <div className="reveal rounded-[2rem] bg-ivory-deep p-8 sm:p-10">
          <h3 className="font-display text-2xl font-bold text-plum-900">Why Buy From Us?</h3>
          <ul className="mt-6 space-y-4 text-ink-soft">
            <li className="flex gap-3"><span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-plum-900 text-sm text-gold-300">✓</span><span><strong className="text-plum-900">Verified address and phone</strong> — Anowara Super Market, 2nd Floor, Nayapur Bazar, Sonargaon. Phone {SITE.phoneDisplay}.</span></li>
            <li className="flex gap-3"><span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-plum-900 text-sm text-gold-300">✓</span><span><strong className="text-plum-900">Easy on-site ordering</strong> — checkout here and track your order by its order number.</span></li>
            <li className="flex gap-3"><span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-plum-900 text-sm text-gold-300">✓</span><span><strong className="text-plum-900">34K followers</strong> — new collections arrive on Facebook every day.</span></li>
            <li className="flex gap-3"><span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-plum-900 text-sm text-gold-300">✓</span><span><strong className="text-plum-900">Sizes M – XL</strong> — the sizes the shop sells, as shown in its posts.</span></li>
          </ul>
        </div>
      </section>

      {/* BANNER */}
      <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6">
        <img src="/images/banner.webp" alt="Crafted With Love — the shop's banner" width={1600} height={614} loading="lazy" className="kenburns w-full rounded-[2rem] object-cover shadow-md" />
      </section>
    </div>
  );
}
