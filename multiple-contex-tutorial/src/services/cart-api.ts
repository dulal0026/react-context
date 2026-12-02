import { apiClient } from "./api-client";

import type { CartItem } from "@/types/cart";
import type { ApiResponse } from "@/types/api";

export async function getCart():
  Promise<CartItem[]> {
  const response =
    await apiClient<ApiResponse<CartItem[]>>(
      "/cart"
    );

  return response.data;
}

export async function addCartItem(
  productId: number
): Promise<CartItem[]> {
  const response =
    await apiClient<ApiResponse<CartItem[]>>(
      "/cart/items",
      {
        method: "POST",

        body: JSON.stringify({
          productId,
        }),
      }
    );

  return response.data;
}

export async function updateCartItem(
  productId: number,
  quantity: number
): Promise<CartItem[]> {
  const response =
    await apiClient<ApiResponse<CartItem[]>>(
      `/cart/items/${productId}`,
      {
        method: "PATCH",

        body: JSON.stringify({
          quantity,
        }),
      }
    );

  return response.data;
}

export async function removeCartItem(
  productId: number
): Promise<CartItem[]> {
  const response =
    await apiClient<ApiResponse<CartItem[]>>(
      `/cart/items/${productId}`,
      {
        method: "DELETE",
      }
    );

  return response.data;
}

export async function clearServerCart():
  Promise<CartItem[]> {
  const response =
    await apiClient<ApiResponse<CartItem[]>>(
      "/cart",
      {
        method: "DELETE",
      }
    );

  return response.data;
}