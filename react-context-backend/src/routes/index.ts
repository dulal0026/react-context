import { Router } from "express";

import { productRouter } from
  "../modules/products/product.routes.js";
  import { authRouter } from
  "../modules/auth/auth.routes.js";
  import { cartRouter } from 
  "../modules/cart/cart.routes.js";

export const apiRouter = Router();

// Health check
apiRouter.get("/health", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Backend is running",
    data: {
      status: "ok",
    },
  });
});

// Product routes
apiRouter.use("/products", productRouter);
apiRouter.use("/auth", authRouter);
apiRouter.use("/cart", cartRouter);