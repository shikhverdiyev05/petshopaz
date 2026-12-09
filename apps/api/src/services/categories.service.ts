import type { Category } from "@petshop/shared";
import { HttpError } from "../lib/http-error";
import { supabase } from "../lib/supabase";

export async function listCategories(): Promise<Category[]> {
  const { data, error } = await supabase
    .from("categories")
    .select("id, name, slug, description, created_at")
    .order("name", { ascending: true });

  if (error) {
    throw new HttpError(500, "DATABASE_ERROR", error.message);
  }

  return (data ?? []) as unknown as Category[];
}
