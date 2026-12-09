import type { Metadata } from "next";
import { Container } from "@/components/layout/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { ProductGrid } from "@/components/products/product-grid";
import { getAllProducts } from "@/lib/products";
import { siteConfig } from "@/lib/site";

const products = getAllProducts();

export const metadata: Metadata = {
  title: "Products",
  description: `${products.length} products from ${siteConfig.brand} for everyday work, from running a store to managing a community.`,
  alternates: { canonical: "/products" },
};

export default function ProductsPage() {
  return (
    <Container className="py-12 sm:py-16">
      <SectionHeading
        as="h1"
        index="01"
        eyebrow="The product suite"
        title={siteConfig.brand}
        highlight="Products"
        description={`${products.length} products for everyday work, from running a store to managing a community.`}
      />

      <div className="mt-10">
        <ProductGrid products={products} />
      </div>
    </Container>
  );
}
