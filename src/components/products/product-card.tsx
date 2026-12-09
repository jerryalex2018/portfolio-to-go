import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { ProductIcon } from "./product-icon";
import { CATEGORY_LABELS, type Product } from "@/schemas/product";

type ProductCardProps = {
  product: Product;
  index: number; // 0-based position in the full list
  total: number;
};

export function ProductCard({ product, index, total }: ProductCardProps) {
  const number = String(index + 1).padStart(2, "0");

  return (
    <article className="group relative flex h-full flex-col rounded-2xl border border-border bg-surface p-6 transition-colors hover:border-accent-text has-[a:focus-visible]:ring-2 has-[a:focus-visible]:ring-accent-text">
      <div className="flex items-start justify-between">
        <span className="grid size-11 place-items-center rounded-lg border border-border bg-bg text-accent-text">
          <ProductIcon slug={product.slug} className="size-5" />
        </span>
        <span className="font-mono text-xs text-muted">
          {number} / {total}
        </span>
      </div>

      <h3 className="mt-6 font-display text-xl font-semibold">
        <Link
          href={`/products/${product.slug}`}
          className="after:absolute after:inset-0 after:rounded-2xl focus-visible:outline-none"
        >
          {product.name}
        </Link>
      </h3>

      <p className="mt-2 flex-1 text-sm text-muted">{product.summary}</p>

      <p className="mt-6 flex items-center justify-between text-sm font-medium text-accent-text">
        {CATEGORY_LABELS[product.category]}
        <ArrowUpRight
          className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
          aria-hidden
        />
      </p>
    </article>
  );
}
