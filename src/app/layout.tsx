import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import StickyCartBar from "@/components/StickyCartBar";
import { CartProvider } from "@/components/CartProvider";

export const metadata: Metadata = {
  title: { default: "Your Choice — Men's Fashion | Sonargaon, Narayanganj", template: "%s | Your Choice" },
  description: "Your Choice — men's fashion from Sonargaon, Narayanganj. Printed shirts, graphic long-sleeves, henley and racing jacket. Order on-site and track your order. Anowara Super Market, 2nd Floor, Nayapur Bazar.",
  openGraph: {
    title: "Your Choice — Men's Fashion, Sonargaon",
    description: "New collection 2026 — printed shirts, henley, racing jacket. Sizes M–XL.",
    type: "website",
  },
  icons: { icon: "/images/logo.webp" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <CartProvider>
          <Navbar />
          <main className="page-enter">{children}</main>
          <Footer />
          <StickyCartBar />
        </CartProvider>
      </body>
    </html>
  );
}
