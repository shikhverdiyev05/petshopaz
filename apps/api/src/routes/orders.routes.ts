import { createOrderSchema } from "@petshop/shared";
import { Router } from "express";
import { createOrder } from "../services/orders.service";

export const ordersRouter = Router();

ordersRouter.post("/", async (req, res) => {
  const input = createOrderSchema.parse(req.body);
  const order = await createOrder(input);
  res.status(201).json({ data: order });
});
