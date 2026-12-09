import { z } from "zod";

export const PRODUCT_CATEGORIES = [
  "web",
  "business",
  "operations",
  "community",
] as const;

export const productCategorySchema = z.enum(PRODUCT_CATEGORIES);
export type ProductCategory = z.infer<typeof productCategorySchema>;

export const CATEGORY_LABELS: Record<ProductCategory, string> = {
  web: "Web",
  business: "Business",
  operations: "Operations",
  community: "Community",
};

export const productStatusSchema = z.enum(["live", "in-progress", "planned"]);
export type ProductStatus = z.infer<typeof productStatusSchema>;

export const productSchema = z.object({
  slug: z
    .string()
    .regex(
      /^[a-z0-9]+(?:-[a-z0-9]+)*$/,
      "Use lowercase letters, numbers and dashes",
    ),
  name: z.string().min(1),
  category: productCategorySchema,
  summary: z.string().min(1),
  status: productStatusSchema.optional(),
  problem: z.string().optional(),
  audience: z.string().optional(),
  features: z.array(z.string()).optional(),
});

export type Product = z.infer<typeof productSchema>;
