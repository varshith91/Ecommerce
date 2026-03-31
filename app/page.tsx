import { products } from "@/data/products";
import ProductCard from "@/components/ProductCard";
import AIRecommend from "@/components/AIRecommend";

export default function Home() {
  return (
    <>
      <section className="max-w-6xl mx-auto px-4 pt-16 pb-8 text-center">
        <h1 className="text-4xl sm:text-5xl font-bold tracking-tight">Smart Shopping with <span className="text-brand">AI</span></h1>
        <p className="text-[var(--muted)] text-lg mt-4 max-w-2xl mx-auto">Discover products tailored to your needs with our intelligent recommendation engine.</p>
      </section>
      <AIRecommend />
      <section className="max-w-6xl mx-auto px-4 py-12">
        <h2 className="text-2xl font-bold mb-6">All Products</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.map(p => <ProductCard key={p.id} product={p} />)}
        </div>
      </section>
    </>
  );
}
