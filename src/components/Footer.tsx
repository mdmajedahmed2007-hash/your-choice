import Link from "next/link";
import { SITE } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="bg-plum-950 text-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:grid-cols-2 sm:px-6 lg:grid-cols-4">
        <div>
          <div className="flex items-center gap-3">
            <img src="/images/logo.webp" alt="Your Choice logo" width={48} height={48} className="h-12 w-12 rounded-full border-2 border-gold-400 object-cover" />
            <p className="font-display text-lg font-bold tracking-wide">YOUR CHOICE</p>
          </div>
          <p className="mt-4 text-sm leading-relaxed text-white/70">Men&apos;s Fashion — Sonargaon, Narayanganj<br />Printed shirts, jackets &amp; more<br />Your style, your choice.</p>
          <p className="mt-3 text-sm text-gold-300">{SITE.followers} followers — follow us on Facebook</p>
        </div>
        <div>
          <h3 className="font-display text-base font-bold text-gold-300">Quick Links</h3>
          <ul className="mt-4 space-y-2 text-sm text-white/75">
            <li><Link href="/collection" className="transition-colors hover:text-white">All Collections</Link></li>
            <li><Link href="/track" className="transition-colors hover:text-white">Track Your Order</Link></li>
            <li><Link href="/about" className="transition-colors hover:text-white">About Us</Link></li>
            <li><Link href="/cart" className="transition-colors hover:text-white">Your Cart</Link></li>
          </ul>
        </div>
        <div>
          <h3 className="font-display text-base font-bold text-gold-300">Rules &amp; Policies</h3>
          <ul className="mt-4 space-y-2 text-sm text-white/75">
            <li><Link href="/delivery" className="transition-colors hover:text-white">Delivery Info</Link></li>
            <li><Link href="/returns" className="transition-colors hover:text-white">Returns Policy (Draft)</Link></li>
            <li><Link href="/privacy" className="transition-colors hover:text-white">Privacy Policy (Draft)</Link></li>
            <li><Link href="/contact" className="transition-colors hover:text-white">Contact</Link></li>
          </ul>
          <p className="mt-4 text-xs leading-relaxed text-white/50">Policy pages are draft terms — not final without the shop owner&apos;s approval.</p>
        </div>
        <div>
          <h3 className="font-display text-base font-bold text-gold-300">Contact</h3>
          <address className="mt-4 space-y-2 text-sm not-italic leading-relaxed text-white/75">
            <p>{SITE.address}</p>
            <p>Phone: <a href={`tel:+${SITE.phoneIntl}`} className="font-bold text-white">{SITE.phoneDisplay}</a></p>
            <p>Facebook: <a href={SITE.facebook} target="_blank" rel="noopener noreferrer" className="font-bold text-white underline">Your.choice</a></p>
          </address>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 py-4 text-xs text-white/50 sm:flex-row sm:px-6">
          <p>© 2026 Your Choice, Sonargaon, Narayanganj</p>
          <p>All prices on this site are demo prices — real prices must be set before pitching.</p>
        </div>
      </div>
    </footer>
  );
}
