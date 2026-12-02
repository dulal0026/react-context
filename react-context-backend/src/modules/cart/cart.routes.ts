import { Router } from "express";

import { products } from "../../data/products.js";

import {
  getUserCart,
  saveUserCart,
} from "../../data/carts.js";

import type { CartItem } from "../../data/carts.js";

import { getSessionUser } from "../auth/auth.routes.js";

export const cartRouter = Router();

// Authentication middleware
cartRouter.use((req, res, next) => {
  const user = getSessionUser(
    req.cookies?.session_id
  );

  if (!user) {
    res.status(401).json({
      success: false,
      message: "Authentication required",
    });

    return;
  }

  res.locals.userId = user.id;

  next();
});

// Simulate network delay
cartRouter.use((req, res, next) => {
  setTimeout(next, 500);
});

// Common cart response
function cartResponse(items: CartItem[]) {
  return {
    success: true,
    message: "Cart retrieved successfully",
    data: items,
  };
}

// GET: Retrieve cart
cartRouter.get("/", (req, res) => {
  const userId = res.locals.userId;

  const items = getUserCart(userId);

  res.json(cartResponse(items));
});

// POST: Add product
cartRouter.post("/items", (req, res) => {
  const userId = res.locals.userId;

  const { productId } = req.body ?? {};

  const product = products.find(
    (item) => item.id === productId
  );

  if (!product) {
    res.status(404).json({
      success: false,
      message: "Product not found",
    });

    return;
  }

  const items = getUserCart(userId);

  const existingItem = items.find(
    (item) => item.product.id === productId
  );

  let updatedItems: CartItem[];

  if (existingItem) {
    updatedItems = items.map((item) =>
      item.product.id === productId
        ? {
            ...item,
            quantity: item.quantity + 1,
          }
        : item
    );
  } else {
    updatedItems = [
      ...items,
      {
        product,
        quantity: 1,
      },
    ];
  }

  saveUserCart(userId, updatedItems);

  res.json(cartResponse(updatedItems));
});

// PATCH: Update quantity
cartRouter.patch(
  "/items/:productId",
  (req, res) => {
    const userId = res.locals.userId;

    const productId = Number(
      req.params.productId
    );

    const { quantity } = req.body ?? {};

    if (
      !Number.isSafeInteger(quantity) ||
      quantity < 0
    ) {
      res.status(400).json({
        success: false,
        message: "Invalid quantity",
      });

      return;
    }

    const items = getUserCart(userId);

    const exists = items.some(
      (item) => item.product.id === productId
    );

    if (!exists) {
      res.status(404).json({
        success: false,
        message: "Cart item not found",
      });

      return;
    }

    const updatedItems = items
      .map((item) =>
        item.product.id === productId
          ? { ...item, quantity }
          : item
      )
      .filter((item) => item.quantity > 0);

    saveUserCart(userId, updatedItems);

    res.json(cartResponse(updatedItems));
  }
);

// DELETE: Remove product
cartRouter.delete(
  "/items/:productId",
  (req, res) => {
    const userId = res.locals.userId;

    const productId = Number(
      req.params.productId
    );

    const updatedItems = getUserCart(userId)
      .filter(
        (item) => item.product.id !== productId
      );

    saveUserCart(userId, updatedItems);

    res.json(cartResponse(updatedItems));
  }
);

// DELETE: Clear cart
cartRouter.delete("/", (req, res) => {
  const userId = res.locals.userId;

  saveUserCart(userId, []);

  res.json(cartResponse([]));
});