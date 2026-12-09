import { Suspense } from "react";
import type { Metadata } from "next";
import { Container } from "@/components/layout/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { ProductBrowser } from "@/components/products/product-browser";
import { getAllProducts } from "@/lib/products";
import { siteConfig } from "@/lib/site";
import { productCategorySchema, type ProductCategory } from "@/schemas/product";

const total = getAllProducts().length;

export const metadata: Metadata = {
  title: "Products",
  description: `${total} products from ${siteConfig.brand} for everyday work, from running a store to managing a community.`,
  alternates: { canonical: "/products" },
};

type SearchParams = Promise<{ category?: string | string[] }>;

/** Anything unrecognised (or missing) falls back to "all" instead of erroring. */
function parseCategory(
  value: string | string[] | undefined,
): ProductCategory | "all" {
  const raw = Array.isArray(value) ? value[0] : value;
  const parsed = productCategorySchema.safeParse(raw);
  return parsed.success ? parsed.data : "all";
}

async function FilteredBrowser({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  const { category } = await searchParams;
  return <ProductBrowser category={parseCategory(category)} />;
}

export default function ProductsPage({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  return (
    <Container className="py-12 sm:py-16">
      <SectionHeading
        as="h1"
        index="01"
        eyebrow="The product suite"
        title={siteConfig.brand}
        highlight="Products"
        description={`${total} products for everyday work, from running a store to managing a community.`}
      />

      <Suspense fallback={<ProductBrowser category="all" />}>
        <FilteredBrowser searchParams={searchParams} />
      </Suspense>
    </Container>
  );
}
