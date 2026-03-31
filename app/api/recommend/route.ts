import { NextRequest, NextResponse } from "next/server";
import { products } from "@/data/products";

export async function GET(req: NextRequest) {
  const q = req.nextUrl.searchParams.get("q")?.toLowerCase() || "";
  const words = q.split(/\s+/).filter(Boolean);
  const scored = products.map(p => {
    const haystack = `${p.name} ${p.category} ${p.tags.join(" ")} ${p.description}`.toLowerCase();
    const score = words.reduce((s, w) => s + (haystack.includes(w) ? 1 : 0), 0);
    return { product: p, score };
  }).filter(s => s.score > 0).sort((a, b) => b.score - a.score).slice(0, 3);
  return NextResponse.json({ recommendations: scored.map(s => s.product) });
}
