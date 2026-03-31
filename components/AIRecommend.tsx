"use client";
import { useState } from "react";
import { Product } from "@/data/products";
import ProductCard from "./ProductCard";

export default function AIRecommend() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<Product[]>([]);
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);

  const search = async () => {
    if (!query.trim()) return;
    setLoading(true);
    const res = await fetch(`/api/recommend?q=${encodeURIComponent(query)}`);
    const data = await res.json();
    setResults(data.recommendations);
    setSearched(true);
    setLoading(false);
  };

  return (
    <section className="max-w-6xl mx-auto px-4 py-12">
      <h2 className="text-2xl font-bold mb-2">🤖 AI Recommendations</h2>
      <p className="text-[var(--muted)] mb-6">Tell us what you&apos;re looking for and we&apos;ll find the best match.</p>
      <div className="flex gap-3 max-w-xl">
        <input
          value={query} onChange={e => setQuery(e.target.value)} onKeyDown={e => e.key === "Enter" && search()}
          placeholder='e.g. "budget shoes for gym"'
          className="flex-1 px-4 py-3 rounded-lg border border-[var(--border)] bg-[var(--bg)] focus:outline-none focus:ring-2 focus:ring-brand/50 transition"
        />
        <button onClick={search} disabled={loading} className="px-6 py-3 rounded-lg bg-brand text-white hover:bg-brand-dark transition disabled:opacity-50">
          {loading ? "..." : "Find"}
        </button>
      </div>
      {searched && (
        <div className="mt-8">
          {results.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">{results.map(p => <ProductCard key={p.id} product={p} />)}</div>
          ) : (
            <p className="text-[var(--muted)]">No matches found. Try different keywords!</p>
          )}
        </div>
      )}
    </section>
  );
}
