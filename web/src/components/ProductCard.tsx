import Image from "next/image";
import Link from "next/link";
import { formatPrice, Product } from "@/data/products";

export default function ProductCard({ product }: { product: Product }) {
  const image = product.images[0];
  return (
    <Link
      href={`/products/${product.slug}`}
      className="group block overflow-hidden rounded-xl border border-black/10 bg-white shadow-sm transition hover:shadow-md dark:border-white/10 dark:bg-black"
    >
      <div className="relative aspect-[4/3] w-full">
        <Image
          src={image}
          alt={product.name}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover transition will-change-transform group-hover:scale-[1.03]"
        />
      </div>
      <div className="flex items-center justify-between p-4">
        <div>
          <p className="font-medium">{product.name}</p>
          <p className="text-xs text-zinc-500">{product.materials.join(" ? ")}</p>
        </div>
        <p className="font-semibold">{formatPrice(product.priceCents)}</p>
      </div>
    </Link>
  );
}
