'use client';
import { createContext, useContext, useEffect, useMemo, useState } from "react";
import type { ReactNode } from "react";
import type { MenuItem } from "@/lib/menu";
type CartLine = { item: MenuItem; quantity: number };
type CartValue = { lines: CartLine[]; add: (item: MenuItem) => void; update: (id: string, quantity: number) => void; clear: () => void; count: number; subtotal: number };
const CartContext = createContext<CartValue | null>(null);
export function CartProvider({ children }: { children: ReactNode }) {
  const [lines, setLines] = useState<CartLine[]>([]);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    try { const raw = localStorage.getItem("mks-cart"); if (raw) setLines(JSON.parse(raw) as CartLine[]); }
    catch { localStorage.removeItem("mks-cart"); }
    setReady(true);
  }, []);
  useEffect(() => { if (ready) localStorage.setItem("mks-cart", JSON.stringify(lines)); }, [lines, ready]);
  const value = useMemo<CartValue>(() => ({
    lines,
    add: (item) => setLines(old => { const found = old.find(x => x.item.id === item.id); return found ? old.map(x => x.item.id === item.id ? { ...x, quantity: x.quantity + 1 } : x) : [...old, { item, quantity: 1 }]; }),
    update: (id, quantity) => setLines(old => quantity <= 0 ? old.filter(x => x.item.id !== id) : old.map(x => x.item.id === id ? { ...x, quantity } : x)),
    clear: () => setLines([]),
    count: lines.reduce((n, x) => n + x.quantity, 0),
    subtotal: lines.reduce((n, x) => n + x.item.price * x.quantity, 0)
  }), [lines]);
  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}
export function useCart() { const value = useContext(CartContext); if (!value) throw new Error("useCart must be used inside CartProvider"); return value; }
