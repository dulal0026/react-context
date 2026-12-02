import {  apiClient} from "@/services/api-client";

import type { Product } from "@/types/Product";
import type { ApiResponse } from "@/types/api";

export async function getProducts():
  Promise<Product[]> {
  const response =
    await apiClient<ApiResponse<Product[]>>(
      "/products"
    );

  return response.data;
}

export async function getProductById(
  productId: number
): Promise<Product> {
  const response =
    await apiClient<ApiResponse<Product>>(
      `/products/${productId}`
    );

  return response.data;
}