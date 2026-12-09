import { ProductCard } from "./product-card";
import type { Product } from "@/schemas/product";

export function ProductGrid({ products }: { products: Product[] }) {
  if (products.length === 0) {
    return (
      <p className="rounded-2xl border border-dashed border-border p-10 text-center text-muted">
        No products here yet.
      </p>
    );
  }

  return (
    <ul
      role="list"
      className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
    >
      {products.map((product, i) => (
        <li key={product.slug}>
          <ProductCard product={product} index={i} total={products.length} />
        </li>
      ))}
    </ul>
  );
}
