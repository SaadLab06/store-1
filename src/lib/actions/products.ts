"use server";

import { createClient } from "@/lib/supabase/server";
import { revalidatePath } from "next/cache";
import { productSchema } from "@/lib/validation/products";
import type { OrderStatus } from "@/types/database";

function parseFormDataProduct(formData: FormData) {
  const specsRaw = formData.get("specs") as string;
  const imagesRaw = formData.get("images") as string;

  let specs: Record<string, string> = {};
  let images: string[] = [];

  try {
    specs = specsRaw ? JSON.parse(specsRaw) : {};
  } catch {
    specs = {};
  }

  try {
    images = imagesRaw ? JSON.parse(imagesRaw) : [];
  } catch {
    images = [];
  }

  return {
    name: formData.get("name") as string,
    slug: formData.get("slug") as string,
    description: (formData.get("description") as string) ?? "",
    price_dzd: parseInt(formData.get("price_dzd") as string, 10),
    category_id: formData.get("category_id") as string,
    specs,
    images,
    stock_quantity: parseInt(formData.get("stock_quantity") as string, 10),
    is_active: formData.get("is_active") === "true",
  };
}

export async function createProduct(
  formData: FormData
): Promise<{ success: boolean; error?: string; data?: { id: string } }> {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) {
    return { success: false, error: "Unauthorized" };
  }

  const raw = parseFormDataProduct(formData);
  const result = productSchema.safeParse(raw);

  if (!result.success) {
    const firstError = result.error.issues[0]?.message ?? "Validation error";
    return { success: false, error: firstError };
  }

  const { data: product, error } = await supabase
    .from("products")
    .insert(result.data)
    .select("id")
    .single();

  if (error) {
    return { success: false, error: error.message };
  }

  revalidatePath("/");
  revalidatePath("/products");
  revalidatePath("/admin/products");

  return { success: true, data: { id: product.id } };
}

export async function updateProduct(
  id: string,
  formData: FormData
): Promise<{ success: boolean; error?: string }> {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) {
    return { success: false, error: "Unauthorized" };
  }

  const raw = parseFormDataProduct(formData);
  const result = productSchema.safeParse(raw);

  if (!result.success) {
    const firstError = result.error.issues[0]?.message ?? "Validation error";
    return { success: false, error: firstError };
  }

  const { error } = await supabase
    .from("products")
    .update(result.data)
    .eq("id", id);

  if (error) {
    return { success: false, error: error.message };
  }

  revalidatePath("/");
  revalidatePath("/products");
  revalidatePath(`/products/${result.data.slug}`);
  revalidatePath("/admin/products");

  return { success: true };
}

export async function deleteProduct(
  id: string
): Promise<{ success: boolean; error?: string }> {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) {
    return { success: false, error: "Unauthorized" };
  }

  const { error } = await supabase.from("products").delete().eq("id", id);

  if (error) {
    return { success: false, error: error.message };
  }

  revalidatePath("/");
  revalidatePath("/products");
  revalidatePath("/admin/products");

  return { success: true };
}

export async function updateOrderStatus(
  orderId: string,
  status: string
): Promise<{ success: boolean; error?: string }> {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) {
    return { success: false, error: "Unauthorized" };
  }

  const validStatuses: OrderStatus[] = [
    "pending",
    "confirmed",
    "shipped",
    "delivered",
  ];
  if (!validStatuses.includes(status as OrderStatus)) {
    return { success: false, error: "Invalid status" };
  }

  const { error } = await supabase
    .from("orders")
    .update({ status: status as OrderStatus })
    .eq("id", orderId);

  if (error) {
    return { success: false, error: error.message };
  }

  revalidatePath("/admin/orders");
  revalidatePath(`/admin/orders/${orderId}`);

  return { success: true };
}
