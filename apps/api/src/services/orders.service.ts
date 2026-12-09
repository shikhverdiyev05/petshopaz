import type { CreateOrderInput, Order, OrderItem } from "@petshop/shared";
import { HttpError } from "../lib/http-error";
import { supabase } from "../lib/supabase";

interface RawProductRow {
  id: string;
  name: string;
  price: string | number;
  stock: number;
  is_active: boolean;
}

export async function createOrder(input: CreateOrderInput): Promise<Order> {
  const productIds = [...new Set(input.items.map((item) => item.productId))];

  const { data: products, error: productsError } = await supabase
    .from("products")
    .select("id, name, price, stock, is_active")
    .in("id", productIds);

  if (productsError) {
    throw new HttpError(500, "DATABASE_ERROR", productsError.message);
  }

  const rows = (products ?? []) as unknown as RawProductRow[];
  const productById = new Map(rows.map((row) => [row.id, row]));

  let total = 0;
  const itemsToInsert = input.items.map((item) => {
    const product = productById.get(item.productId);

    if (!product || !product.is_active) {
      throw new HttpError(
        400,
        "PRODUCT_NOT_AVAILABLE",
        `Product ${item.productId} is not available.`,
      );
    }

    if (product.stock < item.quantity) {
      throw new HttpError(
        409,
        "INSUFFICIENT_STOCK",
        `Not enough stock for "${product.name}".`,
      );
    }

    const unitPrice = Number(product.price);
    total += unitPrice * item.quantity;

    return {
      product_id: product.id,
      product_name: product.name,
      unit_price: unitPrice,
      quantity: item.quantity,
    };
  });

  const { data: order, error: orderError } = await supabase
    .from("orders")
    .insert({
      customer_name: input.customerName,
      phone: input.phone,
      email: input.email ?? null,
      address: input.address,
      note: input.note ?? null,
      total,
    })
    .select("id, status, customer_name, phone, email, address, note, total, created_at")
    .single();

  if (orderError || !order) {
    throw new HttpError(500, "DATABASE_ERROR", orderError?.message ?? "Order was not saved.");
  }

  const { data: items, error: itemsError } = await supabase
    .from("order_items")
    .insert(itemsToInsert.map((item) => ({ ...item, order_id: order.id })))
    .select("id, order_id, product_id, product_name, unit_price, quantity");

  if (itemsError) {
    // Keep the database consistent: remove the order without items.
    await supabase.from("orders").delete().eq("id", order.id);
    throw new HttpError(500, "DATABASE_ERROR", itemsError.message);
  }

  return {
    ...(order as Omit<Order, "items" | "user_id">),
    user_id: null,
    total: Number(order.total),
    items: ((items ?? []) as unknown as OrderItem[]).map((item) => ({
      ...item,
      unit_price: Number(item.unit_price),
    })),
  };
}
