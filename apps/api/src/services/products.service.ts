import type { Category, Product, ProductImage, ProductListQuery } from "@petshop/shared";
import { HttpError } from "../lib/http-error";
import { supabase } from "../lib/supabase";

const PRODUCT_SELECT = `
  id, name, slug, description, price, stock, is_active, category_id, created_at,
  category:categories ( id, name, slug ),
  images:product_images ( id, url, alt, position )
`;

interface RawProduct {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  price: string | number;
  stock: number;
  is_active: boolean;
  category_id: string | null;
  created_at: string;
  category: Pick<Category, "id" | "name" | "slug"> | null;
  images: ProductImage[] | null;
}

function toProduct(row: RawProduct): Product {
  return {
    ...row,
    price: Number(row.price),
    images: [...(row.images ?? [])].sort((a, b) => a.position - b.position),
  };
}

async function getCategoryIdBySlug(slug: string): Promise<string> {
  const { data, error } = await supabase
    .from("categories")
    .select("id")
    .eq("slug", slug)
    .maybeSingle();

  if (error) {
    throw new HttpError(500, "DATABASE_ERROR", error.message);
  }

  if (!data) {
    throw new HttpError(404, "CATEGORY_NOT_FOUND", `Category "${slug}" does not exist.`);
  }

  return data.id as string;
}

export async function listProducts(query: ProductListQuery) {
  const page = query.page ?? 1;
  const limit = query.limit ?? 20;
  const from = (page - 1) * limit;

  let builder = supabase
    .from("products")
    .select(PRODUCT_SELECT, { count: "exact" })
    .eq("is_active", true)
    .order("created_at", { ascending: false })
    .range(from, from + limit - 1);

  if (query.search) {
    builder = builder.ilike("name", `%${query.search}%`);
  }

  if (query.category) {
    const categoryId = await getCategoryIdBySlug(query.category);
    builder = builder.eq("category_id", categoryId);
  }

  const { data, error, count } = await builder;

  if (error) {
    throw new HttpError(500, "DATABASE_ERROR", error.message);
  }

  const total = count ?? 0;

  return {
    data: ((data ?? []) as unknown as RawProduct[]).map(toProduct),
    meta: {
      page,
      limit,
      total,
      totalPages: Math.max(1, Math.ceil(total / limit)),
    },
  };
}

export async function getProductBySlug(slug: string): Promise<Product> {
  const { data, error } = await supabase
    .from("products")
    .select(PRODUCT_SELECT)
    .eq("slug", slug)
    .eq("is_active", true)
    .maybeSingle();

  if (error) {
    throw new HttpError(500, "DATABASE_ERROR", error.message);
  }

  if (!data) {
    throw new HttpError(404, "PRODUCT_NOT_FOUND", `Product "${slug}" does not exist.`);
  }

  return toProduct(data as unknown as RawProduct);
}
