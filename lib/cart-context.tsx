"use client";
import { createContext, useContext, useState, ReactNode } from "react";
import { Product } from "@/data/products";

interface CartItem { product: Product; qty: number; }
interface CartCtx { items: CartItem[]; add: (p: Product) => void; remove: (id: string) => void; total: number; count: number; }

const Ctx = createContext<CartCtx>({ items: [], add: () => {}, remove: () => {}, total: 0, count: 0 });
export const useCart = () => useContext(Ctx);

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const add = (p: Product) => setItems(prev => {
    const idx = prev.findIndex(i => i.product.id === p.id);
    if (idx >= 0) { const n = [...prev]; n[idx] = { ...n[idx], qty: n[idx].qty + 1 }; return n; }
    return [...prev, { product: p, qty: 1 }];
  });
  const remove = (id: string) => setItems(prev => prev.filter(i => i.product.id !== id));
  const total = items.reduce((s, i) => s + i.product.price * i.qty, 0);
  const count = items.reduce((s, i) => s + i.qty, 0);
  return <Ctx.Provider value={{ items, add, remove, total, count }}>{children}</Ctx.Provider>;
}
