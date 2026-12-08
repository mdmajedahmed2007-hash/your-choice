"use client";
import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { loadCart, saveCart, itemPrice, type CartItem } from "@/lib/site";

type CartCtx = {
  items: CartItem[];
  count: number;
  subtotal: number;
  add: (item: CartItem) => void;
  remove: (slug: string, size: string) => void;
  setQty: (slug: string, size: string, qty: number) => void;
  clear: () => void;
};

const Ctx = createContext<CartCtx>({ items: [], count: 0, subtotal: 0, add: () => {}, remove: () => {}, setQty: () => {}, clear: () => {} });
export const useCart = () => useContext(Ctx);

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [ready, setReady] = useState(false);

  useEffect(() => { setItems(loadCart()); setReady(true); }, []);
  useEffect(() => { if (ready) saveCart(items); }, [items, ready]);

  const value = useMemo<CartCtx>(() => {
    const count = items.reduce((a, i) => a + i.qty, 0);
    const subtotal = items.reduce((a, i) => a + itemPrice(i) * i.qty, 0);
    return {
      items, count, subtotal,
      add: (item) => setItems((prev) => {
        const key = `${item.slug}|${item.size}`;
        const idx = prev.findIndex((p) => `${p.slug}|${p.size}` === key);
        if (idx >= 0) { const next = [...prev]; next[idx] = { ...next[idx], qty: next[idx].qty + item.qty }; return next; }
        return [...prev, item];
      }),
      remove: (slug, size) => setItems((prev) => prev.filter((p) => !(p.slug === slug && p.size === size))),
      setQty: (slug, size, qty) => setItems((prev) => qty <= 0 ? prev.filter((p) => !(p.slug === slug && p.size === size)) : prev.map((p) => (p.slug === slug && p.size === size ? { ...p, qty } : p))),
      clear: () => setItems([]),
    };
  }, [items]);

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}
