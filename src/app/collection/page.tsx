"use client";
import { useMemo, useState } from "react";
import ProductCard from "@/components/ProductCard";
import { CATEGORIES, PRODUCTS, SITE } from "@/lib/site";

type Sort = "featured" | "low" | "high" | "name";

export default function CollectionPage() {
  const [cat, setCat] = useState("All");
  const [sort, setSort] = useState<Sort>("featured");

  const list = useMemo(() => {
    let l = cat === "All" ? [...PRODUCTS] : PRODUCTS.filter((p) => p.category === cat);
    if (sort === "low") l.sort((a, b) => a.price - b.price);
    if (sort === "high") l.sort((a, b) => b.price - a.price);
    if (sort === "name") l.sort((a, b) => a.name.localeCompare(b.name));
    return l;
  }, [cat, sort]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      <p className="rise text-xs font-bold uppercase tracking-[0.3em] text-gold-600">NEW COLLECTION 2026</p>
      <h1 className="rise rise-1 mt-2 font-display text-4xl font-black text-plum-900 sm:text-5xl">All Collections</h1>
      <p className="rise rise-2 mt-3 max-w-2xl text-ink-muted">10 new outfits. Pick a category, sort by price. All prices are demo prices.</p>

      <div className="rise rise-3 mt-8 flex flex-wrap items-center gap-3">
        <div className="flex flex-wrap gap-2" role="group" aria-label="Category">
          {CATEGORIES.map((c) => (
            <button key={c} type="button" onClick={() => setCat(c)} aria-pressed={cat === c} className={`rounded-full px-4 py-2 text-sm font-bold transition-all duration-300 ${cat === c ? "bg-plum-900 text-white shadow-md" : "border border-plum-100 bg-white text-plum-900 hover:border-plum-900 hover:-translate-y-0.5"}`}>{c}</button>
          ))}
        </div>
        <label className="ml-auto flex items-center gap-2 text-sm font-semibold text-ink-soft">
          Sort:
          <select value={sort} onChange={(e) => setSort(e.target.value as Sort)} className="rounded-full border border-plum-100 bg-white px-4 py-2 text-sm font-bold text-plum-900 transition-colors focus:border-gold-500">
            <option value="featured">Featured</option>
            <option value="low">Price: Low to High</option>
            <option value="high">Price: High to Low</option>
            <option value="name">By Name</option>
          </select>
        </label>
      </div>

      <p className="mt-6 text-sm text-ink-muted" aria-live="polite">Showing {list.length} products</p>
      <div className="mt-4 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
        {list.map((p) => <ProductCard key={p.slug} p={p} />)}
      </div>

      <div className="reveal mt-12 rounded-3xl bg-plum-900 p-8 text-center text-white">
        <h2 className="font-display text-2xl font-bold sm:text-3xl">Visit the Shop in Sonargaon</h2>
        <p className="mx-auto mt-2 max-w-xl text-white/75">Anowara Super Market, 2nd Floor, Nayapur Bazar, Sonargaon, Narayanganj. Or order here on the site — delivery charge ৳150 (demo charge).</p>
        <a href={`tel:+${SITE.phoneIntl}`} className="btn-shine mt-6 inline-block rounded-full bg-gold-400 px-7 py-3.5 font-bold text-plum-950 transition-all duration-300 hover:scale-105 active:scale-[0.98]">Call the Shop →</a>
      </div>
    </div>
  );
}
