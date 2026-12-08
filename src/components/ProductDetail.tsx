"use client";
import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { useCart } from "@/components/CartProvider";
import ProductCard from "@/components/ProductCard";
import { SIZES, SITE, fmt, type Product } from "@/lib/site";

export default function ProductDetail({ p, related }: { p: Product; related: Product[] }) {
  const { add } = useCart();
  const router = useRouter();
  const [size, setSize] = useState<string>("");
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);
  const [error, setError] = useState("");
  const gallery = p.images && p.images.length > 1 ? p.images : [p.image];
  const [activeImg, setActiveImg] = useState(0);

  const handleAdd = () => {
    if (!size) { setError("Please choose a size first."); return; }
    setError("");
    add({ slug: p.slug, size, qty });
    setAdded(true);
    window.setTimeout(() => setAdded(false), 2500);
  };
  const buyNow = () => {
    if (!size) { setError("Please choose a size first."); return; }
    add({ slug: p.slug, size, qty });
    router.push("/checkout");
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      <nav aria-label="Breadcrumb" className="text-sm text-ink-muted">
        <Link href="/" className="transition-colors hover:text-plum-900">Home</Link> &nbsp;/&nbsp; <Link href="/collection" className="transition-colors hover:text-plum-900">Collection</Link> &nbsp;/&nbsp; <span className="font-semibold text-plum-900">{p.name}</span>
      </nav>

      <div className="mt-6 grid gap-10 lg:grid-cols-2">
        <div className="page-enter">
          <div className="overflow-hidden rounded-[2rem] border border-plum-100 bg-plum-50 shadow-sm">
            <img src={gallery[activeImg]} alt={`${p.name} — ${p.colour}`} width={p.hiRes ? 675 : 360} height={p.hiRes ? 900 : 360} className={`mx-auto w-full object-cover transition-transform duration-700 hover:scale-[1.05] ${p.hiRes ? "aspect-[3/4] max-w-[540px]" : "aspect-square max-w-[420px]"}`} />
          </div>
          {gallery.length > 1 && (
            <div className="mt-3 flex justify-center gap-3" role="group" aria-label="Product photos">
              {gallery.map((src, i) => (
                <button key={src} type="button" onClick={() => setActiveImg(i)} aria-label={i === 0 ? "Front view" : "Back view"} aria-pressed={activeImg === i} className={`overflow-hidden rounded-xl border-2 transition-all duration-300 ${activeImg === i ? "border-gold-500 shadow-md" : "border-plum-100 opacity-80 hover:opacity-100"}`}>
                  <img src={src} alt={i === 0 ? "Front view" : "Back view"} width={72} height={72} className="h-[72px] w-[72px] object-cover" />
                </button>
              ))}
            </div>
          )}
          <p className="mt-3 text-center text-xs text-ink-muted">Photo: the shop&apos;s real product photo</p>
        </div>

        <div className="page-enter">
          <p className="text-xs font-bold uppercase tracking-[0.3em] text-gold-600">{p.collection}</p>
          <h1 className="mt-2 font-display text-4xl font-black leading-tight text-plum-900 sm:text-5xl">{p.name}</h1>
          <p className="mt-2 text-lg text-ink-muted">{p.name} — {p.colour}</p>

          <div className="mt-5 flex items-end gap-3">
            <p className="font-display text-4xl font-black text-plum-900">{fmt(p.price)}</p>
            <span className="mb-1 whitespace-nowrap rounded-full bg-gold-300/40 px-3 py-1 text-xs font-bold text-plum-900">Demo Price</span>
          </div>
          <p className="mt-2 text-sm text-ink-muted">This is a demo price — the real price must be confirmed with the shop owner before pitching.</p>

          <div className="mt-7">
            <div className="flex items-center justify-between">
              <label id="size-label" className="text-sm font-bold text-plum-900">Choose a Size <span className="text-red-600">*</span></label>
              <span className="text-xs text-ink-muted">Sizes: M – XL</span>
            </div>
            <div className="mt-3 flex flex-wrap gap-2" role="group" aria-labelledby="size-label">
              {SIZES.map((s) => (
                <button key={s} type="button" onClick={() => { setSize(s); setError(""); }} aria-pressed={size === s} className={`h-12 min-w-12 rounded-xl border-2 px-4 text-base font-bold transition-all duration-300 ${size === s ? "scale-105 border-plum-900 bg-plum-900 text-white shadow-md" : "border-plum-100 bg-white text-plum-900 hover:-translate-y-0.5 hover:border-plum-900"}`}>{s}</button>
              ))}
            </div>
            {error && <p role="alert" className="mt-2 text-sm font-bold text-red-600">{error}</p>}
            <details className="mt-3 text-sm text-ink-muted">
              <summary className="cursor-pointer font-semibold text-plum-900 transition-colors hover:text-gold-600">View Size Guide</summary>
              <table className="mt-3 w-full border-collapse text-left text-sm">
                <thead><tr className="border-b-2 border-plum-100"><th className="py-2 pr-2">Size</th><th className="py-2 pr-2">Chest (inch)</th><th className="py-2">Length (inch)</th></tr></thead>
                <tbody>
                  {[["M", "38", "27"], ["L", "40", "28"], ["XL", "42", "29"]].map(([a, b, c]) => (
                    <tr key={a} className="border-b border-plum-50"><td className="py-2 pr-2 font-bold">{a}</td><td className="py-2 pr-2">{b}</td><td className="py-2">{c}</td></tr>
                  ))}
                </tbody>
              </table>
              <p className="mt-2 text-xs">Sizes are a general guide — please confirm the real measurements with the shop.</p>
            </details>
          </div>

          <div className="mt-7 flex items-center gap-3">
            <label htmlFor="qty" className="text-sm font-bold text-plum-900">Quantity</label>
            <div className="flex items-center rounded-full border-2 border-plum-100">
              <button type="button" aria-label="Decrease quantity" onClick={() => setQty(Math.max(1, qty - 1))} className="h-12 w-12 text-xl font-bold text-plum-900 transition-colors hover:text-gold-600">−</button>
              <input id="qty" type="text" inputMode="numeric" value={qty} readOnly className="w-10 text-center text-base font-bold" aria-label="Quantity" />
              <button type="button" aria-label="Increase quantity" onClick={() => setQty(Math.min(10, qty + 1))} className="h-12 w-12 text-xl font-bold text-plum-900 transition-colors hover:text-gold-600">+</button>
            </div>
            <p className="text-sm text-ink-muted">Total: <strong className="text-plum-900">{fmt(p.price * qty)}</strong> (Demo Price)</p>
          </div>

          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <button type="button" onClick={handleAdd} className="flex-1 whitespace-nowrap rounded-full border-2 border-plum-900 py-4 text-base font-bold text-plum-900 transition-all duration-300 hover:scale-[1.01] hover:bg-plum-900 hover:text-white active:scale-[0.98]">
              {added ? "✓ Added to Cart" : "Add to Cart"}
            </button>
            <button type="button" onClick={buyNow} className="btn-shine glow-pulse flex-1 whitespace-nowrap rounded-full bg-gold-400 py-4 text-base font-bold text-plum-950 shadow-lg transition-all duration-300 hover:scale-[1.02] hover:shadow-xl active:scale-[0.98]">Buy Now →</button>
          </div>
          {added && <p className="pop mt-3 text-sm font-bold text-green-700" role="status">Added to your cart. <Link href="/cart" className="underline">View Cart →</Link></p>}

          <ul className="mt-8 space-y-3 border-t border-plum-100 pt-6 text-sm text-ink-soft">
            <li>✓ <strong className="text-plum-900">New collection</strong> — fresh styles from the shop&apos;s latest posts.</li>
            <li>✓ <strong className="text-plum-900">Sizes M – XL</strong> — as shown in the shop&apos;s posts.</li>
            <li>✓ <strong className="text-plum-900">Easy On-Site Order</strong> — checkout here and track your order by its order number.</li>
            <li>✓ <strong className="text-plum-900">Shop:</strong> {SITE.address}.</li>
          </ul>
        </div>
      </div>

      <section className="mt-16">
        <h2 className="reveal font-display text-3xl font-black text-plum-900">More Like This</h2>
        <div className="mt-6 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
          {related.map((r) => <ProductCard key={r.slug} p={r} />)}
        </div>
      </section>
    </div>
  );
}
