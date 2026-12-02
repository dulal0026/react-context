import { Router } from "express";

import { products } from "../../data/products.js";

export const productRouter = Router();

// Get all products
productRouter.get("/", async (req, res) => {
  // Simulate network or database delay
  await new Promise<void>((resolve) =>
    setTimeout(resolve, 1000)
  );

  res.status(200).json({
    success: true,
    message: "Products retrieved successfully",
    data: products,
  });
});

// Get single product
productRouter.get("/:id", (req, res) => {
  const productId = Number(req.params.id);

  const product = products.find(
    (item) => item.id === productId
  );

  if (!product) {
    res.status(404).json({
      success: false,
      message: "Product not found",
      code: "PRODUCT_NOT_FOUND",
    });

    return;
  }

  res.status(200).json({
    success: true,
    message: "Product retrieved successfully",
    data: product,
  });
});