"use server";

import { createClient } from "@/lib/supabase/server";
import { checkoutSchema } from "@/lib/validation/checkout";

export async function createOrder(data: {
  customer_name: string;
  phone: string;
  email: string | null;
  wilaya_code: string;
  commune: string;
  address: string;
  items: Array<{ product_id: string; quantity: number; unit_price_dzd: number }>;
}): Promise<{ success: boolean; error?: string; data?: { orderId: string } }> {
  // Validate input
  const validation = checkoutSchema.safeParse({
    customer_name: data.customer_name,
    phone: data.phone,
    email: data.email ?? "",
    wilaya_code: data.wilaya_code,
    commune: data.commune,
    address: data.address,
  });

  if (!validation.success) {
    const firstError = validation.error.issues[0]?.message ?? "Validation failed";
    return { success: false, error: firstError };
  }

  if (!data.items || data.items.length === 0) {
    return { success: false, error: "Your cart is empty" };
  }

  const supabase = await createClient();

  // Look up wilaya shipping rate
  const { data: wilaya, error: wilayaError } = await supabase
    .from("wilayas")
    .select("shipping_rate_dzd")
    .eq("code", data.wilaya_code)
    .single();

  if (wilayaError || !wilaya) {
    return { success: false, error: "Invalid wilaya selected" };
  }

  const shipping_dzd = wilaya.shipping_rate_dzd;
  const subtotal = data.items.reduce(
    (sum, item) => sum + item.unit_price_dzd * item.quantity,
    0
  );
  const total_dzd = subtotal + shipping_dzd;

  // Get current user if logged in
  const { data: { user } } = await supabase.auth.getUser();
  const user_id = user?.id ?? null;

  // Call the RPC
  const { data: orderId, error: rpcError } = await supabase.rpc(
    "create_order_with_items",
    {
      p_customer_name: data.customer_name,
      p_phone: data.phone,
      p_email: data.email,
      p_wilaya_code: data.wilaya_code,
      p_commune: data.commune,
      p_address: data.address,
      p_total_dzd: total_dzd,
      p_shipping_dzd: shipping_dzd,
      p_user_id: user_id,
      p_items: data.items,
    }
  );

  if (rpcError) {
    if (rpcError.message.toLowerCase().includes("stock")) {
      return { success: false, error: "Some items are out of stock. Please update your cart." };
    }
    return { success: false, error: "Failed to place order. Please try again." };
  }

  return { success: true, data: { orderId: orderId as string } };
}
