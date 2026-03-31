"use client";
import { useCart } from "@/lib/cart-context";
import Link from "next/link";

export default function CartPage() {
  const { items, remove, total } = useCart();
  if (items.length === 0) return (
    <div className="max-w-4xl mx-auto px-4 py-20 text-center">
      <h1 className="text-3xl font-bold">Your cart is empty</h1>
      <p className="text-[var(--muted)] mt-2">Add some products to get started!</p>
      <Link href="/" className="inline-block mt-6 px-6 py-3 rounded-lg bg-brand text-white hover:bg-brand-dark transition">Browse Products</Link>
    </div>
  );
  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold mb-8">Shopping Cart</h1>
      <div className="space-y-4">
        {items.map(({ product: p, qty }) => (
          <div key={p.id} className="flex items-center gap-4 p-4 rounded-xl border border-[var(--border)] bg-[var(--card)]">
            <img src={p.image} alt={p.name} className="w-20 h-20 object-cover rounded-lg" />
            <div className="flex-1">
              <h3 className="font-semibold">{p.name}</h3>
              <p className="text-[var(--muted)] text-sm">Qty: {qty}</p>
            </div>
            <span className="font-bold text-lg">${(p.price * qty).toFixed(2)}</span>
            <button onClick={() => remove(p.id)} className="text-red-500 hover:text-red-700 text-sm transition">Remove</button>
          </div>
        ))}
      </div>
      <div className="mt-8 p-6 rounded-xl border border-[var(--border)] bg-[var(--card)]">
        <div className="flex justify-between text-xl font-bold"><span>Total</span><span>${total.toFixed(2)}</span></div>
        <button className="mt-4 w-full py-3 rounded-lg bg-brand text-white text-lg font-semibold hover:bg-brand-dark transition">Checkout</button>
      </div>
    </div>
  );
}
