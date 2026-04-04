import { createClient } from "@/lib/supabase/server";
import type { Product } from "@/types/database";

export async function getProducts(categorySlug?: string): Promise<Product[]> {
  const supabase = await createClient();
  let query = supabase
    .from("products")
    .select("*, category:categories(*)")
    .eq("is_active", true)
    .order("created_at", { ascending: false });

  if (categorySlug) {
    query = query.eq("categories.slug", categorySlug);
  }

  const { data, error } = await query;
  if (error) {
    console.error("getProducts error:", error);
    return [];
  }
  return (data as Product[]) ?? [];
}

export async function getProductBySlug(slug: string): Promise<Product | null> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("products")
    .select("*, category:categories(*)")
    .eq("slug", slug)
    .eq("is_active", true)
    .single();

  if (error) {
    return null;
  }
  return data as Product;
}

export async function getFeaturedProducts(): Promise<Product[]> {
  const supabase = await createClient();
  const { data: categories, error: catError } = await supabase
    .from("categories")
    .select("id")
    .order("sort_order", { ascending: true });

  if (catError || !categories) return [];

  const results: Product[] = [];
  for (const cat of categories) {
    const { data } = await supabase
      .from("products")
      .select("*, category:categories(*)")
      .eq("is_active", true)
      .eq("category_id", cat.id)
      .order("created_at", { ascending: false })
      .limit(4);

    if (data) {
      results.push(...(data as Product[]));
    }
  }
  return results;
}

export async function getProductsByCategory(categoryId: string): Promise<Product[]> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("products")
    .select("*, category:categories(*)")
    .eq("is_active", true)
    .eq("category_id", categoryId)
    .order("created_at", { ascending: false });

  if (error) {
    console.error("getProductsByCategory error:", error);
    return [];
  }
  return (data as Product[]) ?? [];
}
