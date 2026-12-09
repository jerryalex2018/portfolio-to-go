import { z } from "zod";

export const storySchema = z.object({
  name: z.string().min(1),
  role: z.string().min(1),
  organisation: z.string().min(1),
  quote: z.string().min(20).max(400),
  avatar: z.string().optional(), // e.g. "/images/stories/jane.jpg"
  productSlug: z.string().optional(),
});

export type Story = z.infer<typeof storySchema>;
