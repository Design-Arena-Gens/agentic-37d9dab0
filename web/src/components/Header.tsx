"use client";

import Link from "next/link";
import { useCart } from "@/contexts/CartContext";

export default function Header() {
  const { count } = useCart();
  return (
    <header className="sticky top-0 z-40 border-b border-black/10 bg-white/80 backdrop-blur dark:border-white/10 dark:bg-black/60">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
        <Link href="/" className="text-xl font-semibold tracking-tight">Verdant Steps</Link>
        <nav className="flex items-center gap-6 text-sm">
          <Link href="/products" className="hover:underline">Shop</Link>
          <Link href="/about" className="hover:underline">About</Link>
          <Link href="/cart" className="relative">
            Cart
            {count > 0 && (
              <span className="absolute -right-3 -top-2 rounded-full bg-emerald-600 px-2 text-xs text-white">
                {count}
              </span>
            )}
          </Link>
        </nav>
      </div>
    </header>
  );
}
