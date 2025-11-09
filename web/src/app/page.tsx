import Link from "next/link";
import ProductCard from "@/components/ProductCard";
import { products } from "@/data/products";

export default function Home() {
  const featured = products.slice(0, 3);
  return (
    <div className="font-sans">
      <section className="relative isolate overflow-hidden bg-gradient-to-b from-emerald-50 to-white dark:from-emerald-950/30 dark:to-black">
        <div className="mx-auto max-w-6xl px-4 py-20">
          <div className="max-w-2xl">
            <p className="mb-3 inline-flex items-center gap-2 rounded-full bg-emerald-600/10 px-3 py-1 text-xs font-medium text-emerald-700 ring-1 ring-emerald-600/20 dark:text-emerald-300">
              New collection
            </p>
            <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">
              Original organic shoes for planet-first living
            </h1>
            <p className="mt-4 text-lg text-zinc-600 dark:text-zinc-400">
              Natural materials. Timeless design. Everyday comfort. Step lightly with Verdant Steps.
            </p>
            <div className="mt-8 flex gap-4">
              <Link
                href="/products"
                className="rounded-full bg-emerald-600 px-5 py-3 text-white shadow hover:bg-emerald-700"
              >
                Shop the collection
              </Link>
              <Link
                href="#sustainability"
                className="rounded-full border border-black/10 px-5 py-3 hover:bg-black/5 dark:border-white/10 dark:hover:bg-white/5"
              >
                Our materials
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-14">
        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-xl font-semibold">Featured</h2>
          <Link href="/products" className="text-sm hover:underline">
            View all
          </Link>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((p) => (
            <ProductCard key={p.id} product={p} />)
          )}
        </div>
      </section>

      <section id="sustainability" className="bg-zinc-50 py-16 dark:bg-zinc-900/30">
        <div className="mx-auto max-w-6xl px-4">
          <div className="grid items-center gap-8 sm:grid-cols-2">
            <div>
              <h3 className="text-xl font-semibold">Earth-kind by design</h3>
              <p className="mt-3 text-zinc-600 dark:text-zinc-400">
                We craft with GOTS-certified textiles, natural rubbers, algae foams, and recycled hardware.
                Every pair is made in audited workshops with living wages and traceable supply chains.
              </p>
            </div>
            <ul className="grid gap-3 text-sm text-zinc-700 dark:text-zinc-300">
              <li>? Organic & plant-based materials</li>
              <li>? Low-impact dyes and glues</li>
              <li>? Plastic-free packaging</li>
              <li>? Carbon-offset shipping</li>
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
}
