import { CategoryFilter } from "./category-filter";
import { ProductGrid } from "./product-grid";
import { getAllProducts, getProductsByCategory } from "@/lib/products";
import type { ProductCategory } from "@/schemas/product";

export function ProductBrowser({
  category,
}: {
  category: ProductCategory | "all";
}) {
  const all = getAllProducts();
  const shown = category === "all" ? all : getProductsByCategory(category);

  return (
    <section aria-labelledby="browse-heading" className="mt-10">
      <h2 id="browse-heading" className="sr-only">
        Browse products
      </h2>

      <CategoryFilter
        active={category}
        total={all.length}
        shown={shown.length}
      />

      <div className="mt-6">
        <ProductGrid products={shown} />
      </div>
    </section>
  );
}
