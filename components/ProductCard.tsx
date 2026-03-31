"use client";
import Link from "next/link";
import { Product } from "@/data/products";
import { useCart } from "@/lib/cart-context";

export default function ProductCard({ product }: { product: Product }) {
  const { add } = useCart();
  return (
    <div className="group rounded-xl border border-[var(--border)] bg-[var(--card)] overflow-hidden hover:shadow-lg transition-all duration-300">
      <Link href={`/product/${product.id}`}>
        <img src={product.image} alt={product.name} className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300" />
      </Link>
      <div className="p-4">
        <Link href={`/product/${product.id}`}><h3 className="font-semibold text-lg hover:text-brand transition">{product.name}</h3></Link>
        <p className="text-[var(--muted)] text-sm mt-1">{product.category}</p>
        <div className="flex items-center justify-between mt-3">
          <span className="text-xl font-bold">${product.price}</span>
          <button onClick={() => add(product)} className="text-sm px-4 py-2 rounded-lg bg-brand text-white hover:bg-brand-dark transition">Add to Cart</button>
        </div>
      </div>
    </div>
  );
}
