export const SITE = {
  name: "Your Choice",
  tagline: "Men's Fashion — Sonargaon, Narayanganj",
  facebook: "https://www.facebook.com/profile.php?id=61558031150223",
  phoneDisplay: "01621-224520",
  phoneIntl: "8801621224520",
  address: "Anowara Super Market, 2nd Floor, Nayapur Bazar, Sonargaon, Narayanganj",
  addressShort: "Sonargaon, Narayanganj",
  followers: "34K",
  deliveryFee: 150, // DEMO delivery charge — the shop has not published a delivery fee
};

export type Product = {
  slug: string;
  name: string;
  category: string;
  colour: string;
  colourHex: string;
  price: number; // DEMO price in BDT — must be replaced with real prices before pitching
  image: string;
  images?: string[]; // extra views, e.g. front + back
  hiRes: boolean;
  featured?: boolean;
  collection: string;
};

export const PRODUCTS: Product[] = [
  { slug: "floral-print-shirt-black-white", name: "Floral Print Shirt", category: "Printed Shirt", colour: "Black & White", colourHex: "#26221F", price: 750, image: "/images/floral-black-white.webp", hiRes: false, collection: "Printed Shirt Collection 2026" },
  { slug: "graphic-stripe-shirt-sky-blue", name: "Graphic Stripe Shirt — London", category: "Printed Shirt", colour: "Sky Blue", colourHex: "#7FB6D9", price: 750, image: "/images/graphic-sky-blue-front.webp", images: ["/images/graphic-sky-blue-front.webp", "/images/graphic-sky-blue-back.webp"], hiRes: false, collection: "Printed Shirt Collection 2026" },
  { slug: "floral-stripe-shirt-navy", name: "Floral Stripe Shirt", category: "Printed Shirt", colour: "Navy", colourHex: "#1F2A44", price: 750, image: "/images/floral-navy.webp", hiRes: false, collection: "Printed Shirt Collection 2026" },
  { slug: "floral-stripe-shirt-white", name: "Floral Stripe Shirt", category: "Printed Shirt", colour: "White", colourHex: "#F2EFE6", price: 750, image: "/images/floral-white-stripe.webp", hiRes: false, collection: "Printed Shirt Collection 2026" },
  { slug: "botanical-print-shirt-white", name: "Botanical Print Shirt", category: "Printed Shirt", colour: "White", colourHex: "#F2EFE6", price: 750, image: "/images/botanical-white.webp", hiRes: false, collection: "Printed Shirt Collection 2026" },
  { slug: "graphic-long-sleeve-maroon", name: "Graphic Long-Sleeve Shirt", category: "Long-Sleeve", colour: "Maroon", colourHex: "#7A2436", price: 850, image: "/images/graphic-maroon.webp", hiRes: false, collection: "Graphic Shirt Collection 2026" },
  { slug: "graphic-long-sleeve-white-pink", name: "Graphic Long-Sleeve Shirt", category: "Long-Sleeve", colour: "White & Pink", colourHex: "#F5EFEA", price: 850, image: "/images/graphic-white-pink.webp", hiRes: false, collection: "Graphic Shirt Collection 2026" },
  { slug: "patterned-shirt-charcoal", name: "Patterned Shirt", category: "Printed Shirt", colour: "Charcoal", colourHex: "#3A332E", price: 750, image: "/images/patterned-charcoal.webp", hiRes: false, collection: "Printed Shirt Collection 2026" },
  { slug: "henley-long-sleeve-navy", name: "Henley Long-Sleeve", category: "Henley", colour: "Navy", colourHex: "#1E2A4A", price: 650, image: "/images/henley-navy.webp", hiRes: true, featured: true, collection: "Henley Collection 2026" },
  { slug: "vintage-racing-jacket", name: "Vintage Racing Jacket", category: "Jacket", colour: "White & Black", colourHex: "#E8E4DC", price: 1850, image: "/images/racing-jacket.webp", hiRes: true, featured: true, collection: "Jacket Collection 2026" },
];

export const CATEGORIES = ["All", "Printed Shirt", "Long-Sleeve", "Henley", "Jacket"];
export const SIZES = ["M", "L", "XL"];

export const fmt = (n: number) => `৳${n.toLocaleString("en-IN")}`;

export type CartItem = { slug: string; size: string; qty: number };

export function productBySlug(slug: string): Product | undefined {
  return PRODUCTS.find((p) => p.slug === slug);
}

export function itemPrice(item: CartItem): number {
  return productBySlug(item.slug)?.price ?? 0;
}

export function itemName(item: CartItem): string {
  const p = productBySlug(item.slug);
  return p ? `${p.name} — ${p.colour}` : item.slug;
}

export function itemImage(item: CartItem): string {
  return productBySlug(item.slug)?.image ?? "/images/logo.webp";
}

export type Order = {
  id: string;
  items: { slug: string; name: string; size: string; qty: number; price: number; image: string }[];
  subtotal: number;
  discount: number;
  delivery: number;
  total: number;
  customer: { name: string; phone: string; address: string; district: string; note: string };
  date: string;
  via: "onsite";
};

const CART_KEY = "yourchoice-cart";
const ORDERS_KEY = "yourchoice-orders";

export function loadCart(): CartItem[] {
  if (typeof window === "undefined") return [];
  try { return JSON.parse(localStorage.getItem(CART_KEY) || "[]"); } catch { return []; }
}
export function saveCart(items: CartItem[]) {
  try { localStorage.setItem(CART_KEY, JSON.stringify(items)); } catch { /* ignore */ }
}
export function loadOrders(): Order[] {
  if (typeof window === "undefined") return [];
  try { return JSON.parse(localStorage.getItem(ORDERS_KEY) || "[]"); } catch { return []; }
}
export function saveOrder(order: Order) {
  const all = loadOrders();
  all.unshift(order);
  try { localStorage.setItem(ORDERS_KEY, JSON.stringify(all.slice(0, 20))); } catch { /* ignore */ }
}
export function newOrderId(): string {
  return `YC-2026-${String(Math.floor(1000 + Math.random() * 9000))}`;
}
