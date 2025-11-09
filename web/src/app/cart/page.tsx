"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo } from "react";
import { products, formatPrice } from "@/data/products";
import { useCart } from "@/contexts/CartContext";

export default function CartPage() {
  const { items, removeItem, updateQuantity } = useCart();

  const enriched = useMemo(() => {
    return items
      .map((i) => ({
        ...i,
        product: products.find((p) => p.id === i.productId)!,
      }))
      .filter((i) => !!i.product);
  }, [items]);

  const subtotalCents = enriched.reduce((sum, i) => sum + i.quantity * i.product.priceCents, 0);

  if (enriched.length === 0) {
    return (
      <div className="mx-auto max-w-6xl px-4 py-12 text-center">
        <p className="text-lg">Your cart is empty.</p>
        <Link href="/products" className="mt-4 inline-block rounded-full bg-emerald-600 px-5 py-3 text-white">
          Shop now
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <h1 className="mb-6 text-2xl font-semibold">Cart</h1>
      <div className="grid gap-10 md:grid-cols-[1fr_320px]">
        <div className="grid gap-6">
          {enriched.map((i) => (
            <div key={`${i.productId}-${i.size ?? "_"}`} className="flex gap-4 rounded-lg border border-black/10 p-3 dark:border-white/10">
              <div className="relative h-28 w-36 overflow-hidden rounded">
                <Image src={i.product.images[0]} alt={i.product.name} fill className="object-cover" />
              </div>
              <div className="flex flex-1 items-start justify-between gap-4">
                <div>
                  <p className="font-medium">{i.product.name}</p>
                  {i.size && <p className="text-sm text-zinc-500">Size {i.size}</p>}
                  <p className="mt-1 text-sm">{formatPrice(i.product.priceCents)}</p>
                  <div className="mt-2 flex items-center gap-2 text-sm">
                    <label>
                      Qty
                      <input
                        className="ml-2 w-16 rounded border border-black/10 p-1 dark:border-white/10"
                        type="number"
                        min={1}
                        value={i.quantity}
                        onChange={(e) => updateQuantity(i.productId, i.size, Math.max(1, Number(e.target.value)))}
                      />
                    </label>
                    <button
                      className="text-red-600 hover:underline"
                      onClick={() => removeItem(i.productId, i.size)}
                    >
                      Remove
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <aside className="h-fit rounded-lg border border-black/10 p-4 dark:border-white/10">
          <p className="flex items-center justify-between text-sm">
            <span>Subtotal</span>
            <span className="font-medium">{formatPrice(subtotalCents)}</span>
          </p>
          <p className="mt-2 text-xs text-zinc-500">Taxes and shipping calculated at checkout.</p>
          <Link href="/checkout" className="mt-4 block rounded-full bg-emerald-600 px-5 py-3 text-center font-medium text-white">
            Checkout
          </Link>
        </aside>
      </div>
    </div>
  );
}
