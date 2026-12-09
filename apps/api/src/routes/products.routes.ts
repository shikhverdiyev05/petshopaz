import { productListQuerySchema } from "@petshop/shared";
import { Router } from "express";
import { getProductBySlug, listProducts } from "../services/products.service";

export const productsRouter = Router();

productsRouter.get("/", async (req, res) => {
  const query = productListQuerySchema.parse(req.query);
  const result = await listProducts(query);
  res.json(result);
});

productsRouter.get("/:slug", async (req, res) => {
  const product = await getProductBySlug(req.params.slug);
  res.json({ data: product });
});
