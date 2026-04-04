import { createClient } from "@/lib/supabase/server";
import type { Wilaya } from "@/types/database";

export async function getWilayas(): Promise<Wilaya[]> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("wilayas")
    .select("*")
    .order("code");

  if (error) {
    console.error("Failed to fetch wilayas:", error.message);
    return [];
  }

  return data ?? [];
}
