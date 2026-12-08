import Link from "next/link";

export default function NotFound() {
  return (
    <div className="page-enter mx-auto max-w-3xl px-4 py-20 text-center sm:px-6">
      <p className="font-display text-7xl font-black text-plum-900">404</p>
      <h1 className="mt-4 font-display text-3xl font-black text-plum-900">Page Not Found</h1>
      <p className="mt-3 text-ink-muted">The link may be wrong, or the page may have been removed.</p>
      <Link href="/" className="mt-8 inline-block rounded-full bg-plum-900 px-8 py-3.5 font-bold text-white transition-all duration-300 hover:scale-105">Back to Home →</Link>
    </div>
  );
}
