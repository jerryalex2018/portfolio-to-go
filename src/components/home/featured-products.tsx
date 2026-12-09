import { ArrowRight } from "lucide-react";
import { Container } from "@/components/layout/container";
import { ButtonLink } from "@/components/ui/button";
import { SectionHeading } from "@/components/ui/section-heading";
import { ProductCard } from "@/components/products/product-card";
import { getAllProducts, getFeaturedProducts } from "@/lib/products";
import { siteConfig } from "@/lib/site";

export function FeaturedProducts() {
  const all = getAllProducts();
  const featured = getFeaturedProducts();

  return (
    <section aria-label="Featured products" className="border-b border-border">
      <Container className="py-16 sm:py-20">
        <SectionHeading
          index="01"
          eyebrow="The product suite"
          title={siteConfig.brand}
          highlight="Products"
          description={`${all.length} products for everyday work, from running a store to managing a community.`}
        />

        <ul
          role="list"
          className="mt-10 grid gap-4 sm:grid-cols-2 xl:grid-cols-4"
        >
          {featured.map((product) => (
            <li key={product.slug}>
              <ProductCard
                product={product}
                index={all.findIndex((p) => p.slug === product.slug)}
                total={all.length}
              />
            </li>
          ))}
        </ul>

        <div className="mt-8">
          <ButtonLink href="/products" variant="outline" size="lg">
            View all {all.length} products
            <ArrowRight className="size-4" aria-hidden />
          </ButtonLink>
        </div>
      </Container>
    </section>
  );
}
