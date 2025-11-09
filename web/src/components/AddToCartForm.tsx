"use client";

import { useState } from "react";
import { useCart } from "@/contexts/CartContext";
import type { Product } from "@/data/products";

export default function AddToCartForm({ product }: { product: Product }) {
  const { addItem } = useCart();
  const [size, setSize] = useState<number | undefined>(product.sizes[0]);
  const [quantity, setQuantity] = useState<number>(1);

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        addItem({ productId: product.id, size, quantity });
      }}
      className="mt-6 flex flex-col gap-4"
    >
      {product.sizes.length > 0 && (
        <label className="text-sm">
          Size
          <select
            className="mt-1 w-full rounded-md border border-black/10 bg-white p-2 dark:border-white/10 dark:bg-black"
            value={size}
            onChange={(e) => setSize(Number(e.target.value))}
          >
            {product.sizes.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </label>
      )}

      <label className="text-sm">
        Quantity
        <input
          type="number"
          min={1}
          value={quantity}
          onChange={(e) => setQuantity(Math.max(1, Number(e.target.value)))}
          className="mt-1 w-full rounded-md border border-black/10 bg-white p-2 dark:border-white/10 dark:bg-black"
        />
      </label>

      <button
        type="submit"
        className="rounded-full bg-emerald-600 px-5 py-3 font-medium text-white shadow hover:bg-emerald-700"
      >
        Add to cart
      </button>
    </form>
  );
}
