import type { MetadataRoute } from "next";
import { createClient } from "@/lib/supabase/server";

const baseUrl = "https://visualtech.store";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: "daily",
      priority: 1,
    },
  ];

  try {
    const supabase = await createClient();

    const [{ data: products }, { data: categories }] = await Promise.all([
      supabase
        .from("products")
        .select("slug")
        .eq("is_active", true),
      supabase
        .from("categories")
        .select("slug"),
    ]);

    const categoryUrls: MetadataRoute.Sitemap = (categories ?? []).map((cat) => ({
      url: `${baseUrl}/category/${cat.slug}`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.8,
    }));

    const productUrls: MetadataRoute.Sitemap = (products ?? []).map((product) => ({
      url: `${baseUrl}/product/${product.slug}`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.9,
    }));

    return [...staticRoutes, ...categoryUrls, ...productUrls];
  } catch {
    return staticRoutes;
  }
}
