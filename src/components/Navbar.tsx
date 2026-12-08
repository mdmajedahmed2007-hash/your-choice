"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { useCart } from "@/components/CartProvider";
import { SITE } from "@/lib/site";

const LINKS = [
  { href: "/", label: "Home" },
  { href: "/collection", label: "Collection" },
  { href: "/about", label: "About Us" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const { count } = useCart();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <header className={`sticky top-0 z-50 border-b border-plum-100 bg-ivory/95 backdrop-blur transition-all duration-300 ${scrolled ? "shadow-lg shadow-plum-900/10" : "shadow-none"}`}>
      <div className={`mx-auto flex max-w-7xl items-center justify-between gap-2 px-3 transition-all duration-300 sm:gap-3 sm:px-6 ${scrolled ? "py-2" : "py-2.5 sm:py-3"}`}>
        <Link href="/" className="flex min-w-0 items-center gap-2 transition-transform duration-300 hover:scale-[1.02] sm:gap-3">
          <img src="/images/logo.webp" alt="Your Choice logo" width={40} height={40} className="h-10 w-10 shrink-0 rounded-full border-2 border-gold-400 object-cover transition-transform duration-500 hover:rotate-[8deg] sm:h-11 sm:w-11" />
          <span className="min-w-0 leading-tight">
            <span className="block whitespace-nowrap font-display text-base font-bold tracking-wide text-plum-900 sm:text-xl">YOUR CHOICE</span>
            <span className="block whitespace-nowrap text-[10px] font-medium tracking-[0.18em] text-gold-600 sm:text-[11px]">MEN&rsquo;S FASHION</span>
          </span>
        </Link>
        <nav className="hidden items-center gap-6 lg:flex" aria-label="Main menu">
          {LINKS.map((l) => (
            <Link key={l.href} href={l.href} className={`text-sm font-semibold transition-colors duration-300 ${pathname === l.href ? "text-plum-700 underline decoration-gold-400 decoration-2 underline-offset-8" : "text-ink-soft hover:text-plum-700"}`}>{l.label}</Link>
          ))}
        </nav>
        <div className="flex shrink-0 items-center gap-2">
          <a href={`tel:+${SITE.phoneIntl}`} className="hidden rounded-full bg-plum-900 px-4 py-2 text-sm font-bold text-white shadow transition-all duration-300 hover:scale-105 active:scale-95 sm:block">{SITE.phoneDisplay}</a>
          <Link href="/cart" aria-label={`Cart, ${count} items`} className="relative flex h-10 items-center gap-2 rounded-full border border-plum-100 bg-white px-3 text-sm font-bold text-plum-900 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md active:scale-95 sm:h-11 sm:px-4">
            <span aria-hidden>🛒</span><span className="hidden sm:inline">Cart</span>
            {count > 0 && <span className="pop absolute -right-1.5 -top-1.5 flex h-6 w-6 items-center justify-center rounded-full bg-gold-400 text-xs font-bold text-plum-950">{count}</span>}
          </Link>
          <button type="button" onClick={() => setOpen(!open)} aria-label="Open menu" aria-expanded={open} className="flex h-10 w-10 items-center justify-center rounded-full border border-plum-100 bg-white text-xl text-plum-900 transition-all duration-300 hover:border-plum-900 active:scale-95 sm:h-11 sm:w-11 lg:hidden">☰</button>
        </div>
      </div>
      {open && (
        <nav className="border-t border-plum-100 bg-ivory px-4 py-3 lg:hidden" aria-label="Mobile menu">
          <ul className="space-y-1">
            {LINKS.map((l) => (
              <li key={l.href}><Link href={l.href} onClick={() => setOpen(false)} className="block rounded-lg px-3 py-2.5 text-base font-semibold text-plum-900 transition-colors duration-300 hover:bg-plum-50">{l.label}</Link></li>
            ))}
            <li><a href={`tel:+${SITE.phoneIntl}`} className="block rounded-lg bg-plum-900 px-3 py-2.5 text-base font-bold text-white">Call: {SITE.phoneDisplay}</a></li>
          </ul>
        </nav>
      )}
    </header>
  );
}
