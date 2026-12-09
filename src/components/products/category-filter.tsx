import Link from "next/link";
import { cn } from "@/lib/cn";
import { CATEGORY_LABELS, type ProductCategory } from "@/schemas/product";

type Filter = {
  value: ProductCategory | "all";
  label: string;
  href: string;
};

const FILTERS: Filter[] = [
  { value: "all", label: "All products", href: "/products" },
  ...(["business", "operations", "community", "web"] as const).map((c) => ({
    value: c,
    label: CATEGORY_LABELS[c],
    href: `/products?category=${c}`,
  })),
];

type CategoryFilterProps = {
  active: ProductCategory | "all";
  total: number;
  shown: number;
};

export function CategoryFilter({ active, total, shown }: CategoryFilterProps) {
  return (
    <div className="flex flex-col gap-4 border-b border-border pb-6 sm:flex-row sm:items-center sm:justify-between">
      <nav aria-label="Filter products by category">
        <ul className="flex flex-wrap gap-2">
          {FILTERS.map(({ value, label, href }) => {
            const isActive = value === active;
            return (
              <li key={value}>
                <Link
                  href={href}
                  scroll={false}
                  aria-current={isActive ? "true" : undefined}
                  className={cn(
                    "inline-flex h-10 items-center rounded-lg border px-4 text-sm font-medium transition-colors",
                    isActive
                      ? "border-accent bg-accent text-accent-fg"
                      : "border-border text-fg hover:bg-surface",
                  )}
                >
                  {label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      <p className="font-mono text-xs text-muted" aria-live="polite">
        {shown} / {total} products
      </p>
    </div>
  );
}
