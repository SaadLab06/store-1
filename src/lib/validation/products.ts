import { z } from "zod";

export const productSchema = z.object({
  name: z.string().min(1, "Name is required"),
  slug: z.string().min(1, "Slug is required"),
  description: z.string().default(""),
  price_dzd: z.number().int().positive("Price must be positive"),
  category_id: z.string().uuid("Invalid category"),
  specs: z.record(z.string(), z.string()).default({}),
  images: z.array(z.string().url()).default([]),
  stock_quantity: z.number().int().min(0, "Stock cannot be negative"),
  is_active: z.boolean().default(true),
});

export type ProductInput = z.infer<typeof productSchema>;
