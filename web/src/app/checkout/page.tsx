"use client";

import { useState } from "react";
import { useCart } from "@/contexts/CartContext";
import { products, formatPrice } from "@/data/products";

export default function CheckoutPage() {
  const { items, clear } = useCart();
  const [submitted, setSubmitted] = useState(false);

  const totalCents = items.reduce((sum, i) => {
    const p = products.find((p) => p.id === i.productId);
    return sum + (p ? p.priceCents * i.quantity : 0);
  }, 0);

  if (submitted) {
    return (
      <div className="mx-auto max-w-xl px-4 py-16 text-center">
        <h1 className="text-2xl font-semibold">Thank you!</h1>
        <p className="mt-2 text-zinc-600 dark:text-zinc-400">
          Your order has been placed. A confirmation email is on its way.
        </p>
      </div>
    );
  }

  return (
    <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 md:grid-cols-[1fr_360px]">
      <form
        className="grid gap-4"
        onSubmit={(e) => {
          e.preventDefault();
          clear();
          setSubmitted(true);
        }}
      >
        <h1 className="mb-2 text-2xl font-semibold">Checkout</h1>
        <div className="grid gap-1">
          <label className="text-sm">Full name</label>
          <input className="rounded-md border border-black/10 p-2 dark:border-white/10" required />
        </div>
        <div className="grid gap-1">
          <label className="text-sm">Email</label>
          <input type="email" className="rounded-md border border-black/10 p-2 dark:border-white/10" required />
        </div>
        <div className="grid gap-1">
          <label className="text-sm">Address</label>
          <input className="rounded-md border border-black/10 p-2 dark:border-white/10" required />
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div className="grid gap-1">
            <label className="text-sm">City</label>
            <input className="rounded-md border border-black/10 p-2 dark:border-white/10" required />
          </div>
          <div className="grid gap-1">
            <label className="text-sm">Postal code</label>
            <input className="rounded-md border border-black/10 p-2 dark:border-white/10" required />
          </div>
        </div>
        <button type="submit" className="mt-2 rounded-full bg-emerald-600 px-5 py-3 font-medium text-white">
          Place order
        </button>
      </form>

      <aside className="h-fit rounded-lg border border-black/10 p-4 dark:border-white/10">
        <p className="mb-3 font-medium">Order summary</p>
        <div className="space-y-1 text-sm text-zinc-600 dark:text-zinc-400">
          {items.map((i) => {
            const p = products.find((p) => p.id === i.productId)!;
            return (
              <div key={`${i.productId}-${i.size ?? "_"}`} className="flex items-center justify-between">
                <span>
                  {p.name}
                  {i.size ? ` (Size ${i.size})` : ""} ? {i.quantity}
                </span>
                <span>{formatPrice(i.quantity * p.priceCents)}</span>
              </div>
            );
          })}
        </div>
        <div className="mt-3 flex items-center justify-between">
          <span className="text-sm">Total</span>
          <span className="font-semibold">{formatPrice(totalCents)}</span>
        </div>
      </aside>
    </div>
  );
}
