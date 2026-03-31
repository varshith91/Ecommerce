"use client";
import Link from "next/link";
import { useCart } from "@/lib/cart-context";
import { useTheme } from "@/lib/theme-context";

export default function Navbar() {
  const { count } = useCart();
  const { dark, toggle } = useTheme();
  return (
    <nav className="sticky top-0 z-50 backdrop-blur-md bg-[var(--bg)]/80 border-b border-[var(--border)]">
      <div className="max-w-6xl mx-auto px-4 h-14 flex items-center justify-between">
        <Link href="/" className="text-xl font-bold tracking-tight">Shop<span className="text-brand">AI</span></Link>
        <div className="flex items-center gap-4">
          <button onClick={toggle} className="text-sm px-3 py-1.5 rounded-lg border border-[var(--border)] hover:bg-[var(--card)] transition">{dark ? "☀️" : "🌙"}</button>
          <Link href="/cart" className="relative text-sm px-3 py-1.5 rounded-lg bg-brand text-white hover:bg-brand-dark transition">
            Cart {count > 0 && <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">{count}</span>}
          </Link>
        </div>
      </div>
    </nav>
  );
}
