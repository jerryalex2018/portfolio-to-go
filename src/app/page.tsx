import { Container } from "@/components/layout/container";
import { Badge } from "@/components/ui/badge";
import { getAllProducts, getProductsByCategory } from "@/lib/products";
import { PRODUCT_CATEGORIES, CATEGORY_LABELS } from "@/schemas/product";

export default function Home() {
  const all = getAllProducts();

  return (
    <Container className="space-y-8 py-16">
      <h1 className="font-display text-4xl font-bold">
        Data preview: {all.length} products
      </h1>

      <ul className="flex flex-wrap gap-2">
        {PRODUCT_CATEGORIES.map((c) => (
          <li key={c}>
            <Badge tone="accent">
              {CATEGORY_LABELS[c]}: {getProductsByCategory(c).length}
            </Badge>
          </li>
        ))}
      </ul>

      <ol className="space-y-2">
        {all.map((p, i) => (
          <li key={p.slug} className="flex items-center gap-3">
            <span className="w-8 font-mono text-xs text-muted">
              {String(i + 1).padStart(2, "0")}
            </span>
            <span className="font-medium">{p.name}</span>
            <Badge>{CATEGORY_LABELS[p.category]}</Badge>
          </li>
        ))}
      </ol>
    </Container>
  );
}
