import { notFound } from "next/navigation";
import { PRODUCTS, productBySlug } from "@/lib/site";
import ProductDetail from "@/components/ProductDetail";

export function generateStaticParams() {
  return PRODUCTS.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }) {
  const p = productBySlug(params.slug);
  if (!p) return { title: "Product Not Found" };
  return { title: `${p.name} — ${p.colour} | Your Choice`, description: `${p.name} (${p.colour}) — ${p.collection}. Demo price ৳${p.price}. Sizes M–XL. Sonargaon, Narayanganj.` };
}

export default function ProductPage({ params }: { params: { slug: string } }) {
  const p = productBySlug(params.slug);
  if (!p) notFound();
  const related = PRODUCTS.filter((x) => x.slug !== p.slug && x.category === p.category).slice(0, 4);
  const more = related.length ? related : PRODUCTS.filter((x) => x.slug !== p.slug).slice(0, 4);
  return <ProductDetail p={p} related={more} />;
}
