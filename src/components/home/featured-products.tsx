
import { ArrowRight, Layers3, Sparkles } from "lucide-react";

import { Container } from "@/components/layout/container";
import { ButtonLink } from "@/components/ui/button";
import { SectionHeading } from "@/components/ui/section-heading";
import { ProductCard } from "@/components/products/product-card";
import {
  getAllProducts,
  getFeaturedProducts,
} from "@/lib/products";
import { siteConfig } from "@/lib/site";

export function FeaturedProducts() {
  const all = getAllProducts();
  const featured = getFeaturedProducts();

  const productIndexes = new Map(
    all.map((product, index) => [product.slug, index]),
  );

  return (
    <section
      aria-labelledby="featured-products-heading"
      className="relative isolate overflow-hidden border-b border-border"
    >
      {/* Background atmosphere */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 top-20 -z-10 size-96 rounded-full bg-accent/10 blur-[120px]"
      />

      <Container className="py-20 sm:py-24">
        {/* Section introduction */}
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-accent-text/20 bg-accent/10 px-4 py-2">
              <Sparkles
                className="size-3.5 text-accent-text"
                aria-hidden
              />
              <span className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-accent-text">
                Software built for real work
              </span>
            </div>

            <SectionHeading
              index="01"
              eyebrow="The product suite"
              title={siteConfig.brand}
              highlight="Products"
              description={`${all.length} products designed to simplify everyday work, support businesses and help communities operate more effectively.`}
            />
          </div>

          <div className="hidden shrink-0 items-center gap-3 rounded-2xl border border-border bg-surface px-5 py-4 sm:flex">
            <div className="grid size-11 place-items-center rounded-xl bg-accent text-accent-fg">
              <Layers3 className="size-5" aria-hidden />
            </div>

            <div>
              <p className="font-display text-2xl font-bold tabular-nums">
                {all.length}
              </p>
              <p className="text-xs text-muted">
                Products in our suite
              </p>
            </div>
          </div>
        </div>

        {/* Featured product cards */}
        {featured.length > 0 ? (
          <ul
            role="list"
            className="mt-12 grid gap-5 sm:grid-cols-2 xl:grid-cols-4"
          >
            {featured.map((product) => (
              <li key={product.slug} className="min-w-0">
                <ProductCard
                  product={product}
                  index={productIndexes.get(product.slug) ?? 0}
                  total={all.length}
                />
              </li>
            ))}
          </ul>
        ) : (
          <div className="mt-12 rounded-2xl border border-dashed border-border bg-surface/60 px-6 py-12 text-center">
            <Layers3
              className="mx-auto size-8 text-muted"
              aria-hidden
            />
            <p className="mt-4 font-display text-lg font-semibold">
              Products are being prepared
            </p>
            <p className="mt-2 text-sm text-muted">
              Check back soon to explore our software solutions.
            </p>
          </div>
        )}

        {/* Catalogue navigation */}
        <div className="mt-10 flex flex-col gap-4 border-t border-border pt-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-md text-sm leading-6 text-muted">
            Explore the complete GigCodeAfrica product collection and discover
            solutions built around different business needs.
          </p>

          <ButtonLink href="/products" variant="outline" size="lg">
            Explore all {all.length} products
            <ArrowRight className="ml-2 size-4" aria-hidden />
          </ButtonLink>
        </div>
      </Container>
    </section>
  );
}
