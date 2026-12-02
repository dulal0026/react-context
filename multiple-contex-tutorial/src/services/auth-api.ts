import { apiClient } from "./api-client";

import type { User } from "@/types/user";
import type { ApiResponse } from "@/types/api";

export async function loginUser(
  email: string,
  password: string
): Promise<User> {
  const response =
    await apiClient<ApiResponse<User>>(
      "/auth/login",
      {
        method: "POST",

        body: JSON.stringify({
          email,
          password,
        }),
      }
    );

  return response.data;
}

export async function getCurrentUser():
  Promise<User> {
  const response =
    await apiClient<ApiResponse<User>>(
      "/auth/me"
    );

  return response.data;
}

export async function logoutUser():
  Promise<void> {
  await apiClient<ApiResponse<null>>(
    "/auth/logout",
    {
      method: "POST",
    }
  );
}