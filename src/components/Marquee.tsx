export default function Marquee({ items }: { items: string[] }) {
  const row = [...items, ...items];
  return (
    <div className="overflow-hidden border-y-2 border-gold-400 bg-plum-900 py-3" aria-hidden="true">
      <div className="marquee-track flex w-max animate-marquee gap-0 whitespace-nowrap">
        {row.map((t, i) => (
          <span key={i} className="mx-6 flex items-center gap-6 text-sm font-bold tracking-widest text-gold-300">
            {t} <span className="text-gold-400">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}
