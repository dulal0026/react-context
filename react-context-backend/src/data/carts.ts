import type { Product } from "./products.js";

export interface CartItem {
  product: Product;
  quantity: number;
}

export const carts =
  new Map<number, CartItem[]>();

export function getUserCart(
  userId: number
): CartItem[] {
  return carts.get(userId) ?? [];
}

export function saveUserCart(
  userId: number,
  items: CartItem[]
): CartItem[] {
  carts.set(userId, items);

  return items;
}