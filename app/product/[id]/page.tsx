"use client";
import { useParams } from "next/navigation";
import { products } from "@/data/products";
import { useCart } from "@/lib/cart-context";
import Link from "next/link";

export default function ProductPage() {
  const { id } = useParams();
  const { add } = useCart();
  const product = products.find(p => p.id === id);
  if (!product) return <div className="max-w-6xl mx-auto px-4 py-20 text-center"><h1 className="text-2xl font-bold">Product not found</h1><Link href="/" className="text-brand mt-4 inline-block">← Back home</Link></div>;

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <Link href="/" className="text-[var(--muted)] hover:text-brand transition mb-6 inline-block">← Back to products</Link>
      <div className="grid md:grid-cols-2 gap-8">
        <img src={product.image} alt={product.name} className="w-full rounded-xl" />
        <div>
          <span className="text-sm text-[var(--muted)] uppercase tracking-wider">{product.category}</span>
          <h1 className="text-3xl font-bold mt-2">{product.name}</h1>
          <p className="text-3xl font-bold text-brand mt-4">${product.price}</p>
          <p className="text-[var(--muted)] mt-4 leading-relaxed">{product.description}</p>
          <div className="flex flex-wrap gap-2 mt-4">{product.tags.map(t => <span key={t} className="text-xs px-3 py-1 rounded-full bg-[var(--card)] border border-[var(--border)]">{t}</span>)}</div>
          <button onClick={() => add(product)} className="mt-8 w-full py-3 rounded-lg bg-brand text-white text-lg font-semibold hover:bg-brand-dark transition">Add to Cart</button>
        </div>
      </div>
    </div>
  );
}
