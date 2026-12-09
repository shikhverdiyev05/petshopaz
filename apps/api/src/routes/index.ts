import { Router } from "express";
import { categoriesRouter } from "./categories.routes";
import { healthRouter } from "./health.routes";
import { ordersRouter } from "./orders.routes";
import { productsRouter } from "./products.routes";

export const apiRouter = Router();

apiRouter.use("/health", healthRouter);
apiRouter.use("/products", productsRouter);
apiRouter.use("/categories", categoriesRouter);
apiRouter.use("/orders", ordersRouter);
