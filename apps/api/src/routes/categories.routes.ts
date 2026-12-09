import { Router } from "express";
import { listCategories } from "../services/categories.service";

export const categoriesRouter = Router();

categoriesRouter.get("/", async (_req, res) => {
  const categories = await listCategories();
  res.json({ data: categories });
});
