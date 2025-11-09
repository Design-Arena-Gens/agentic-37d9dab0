import Image from "next/image";
import { notFound } from "next/navigation";
import { formatPrice, getProductBySlug } from "@/data/products";
import AddToCartForm from "@/components/AddToCartForm";

export async function generateMetadata({ params }: { params: { slug: string } }) {
  const product = getProductBySlug(params.slug);
  if (!product) return {};
  return {
    title: product.name,
    description: product.description,
  };
}

export default function ProductDetailPage({ params }: { params: { slug: string } }) {
  const product = getProductBySlug(params.slug);
  if (!product) return notFound();

  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <div className="grid gap-8 md:grid-cols-2">
        <div className="grid gap-4">
          {product.images.map((src, i) => (
            <div key={i} className="relative aspect-[4/3] overflow-hidden rounded-lg border border-black/10 dark:border-white/10">
              <Image src={src} alt={`${product.name} ${i + 1}`} fill className="object-cover" />
            </div>
          ))}
        </div>
        <div>
          <h1 className="text-2xl font-semibold">{product.name}</h1>
          <p className="mt-2 text-lg font-medium">{formatPrice(product.priceCents)}</p>
          <p className="mt-4 text-zinc-600 dark:text-zinc-400">{product.description}</p>

          <AddToCartForm product={product} />

          <div className="mt-8 text-sm text-zinc-600 dark:text-zinc-400">
            <p className="font-medium text-zinc-800 dark:text-zinc-200">Materials</p>
            <ul className="mt-2 grid grid-cols-2 gap-2">
              {product.materials.map((m) => (
                <li key={m}>? {m}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
