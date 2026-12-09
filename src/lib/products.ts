import { products as rawProducts } from "@/content/products";
import {
  productSchema,
  type Product,
  type ProductCategory,
} from "@/schemas/product";

// Validate once at startup: a typo in the content fails loudly, not silently.
const products: Product[] = productSchema.array().parse(rawProducts);

if (new Set(products.map((p) => p.slug)).size !== products.length) {
  throw new Error("Duplicate product slug in src/content/products.ts");
}

// Shown on the home page, in this order.
const FEATURED_SLUGS = [
  "website-development",
  "point-of-sale",
  "bulk-sms",
  "loans-management",
];

export function getAllProducts(): Product[] {
  return products;
}

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function getProductsByCategory(category: ProductCategory): Product[] {
  return products.filter((p) => p.category === category);
}

export function getAllProductSlugs(): string[] {
  return products.map((p) => p.slug);
}

export function getFeaturedProducts(): Product[] {
  return FEATURED_SLUGS.map((slug) => {
    const product = getProductBySlug(slug);
    if (!product) throw new Error(`Featured product not found: ${slug}`);
    return product;
  });
}
