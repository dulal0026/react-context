const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_BASE_URL;

export class ApiError extends Error {
  constructor(
    message: string,
    public status: number
  ) {
    super(message);

    this.name = "ApiError";
  }
}

export async function apiClient<T>(
  endpoint: string,
  options: RequestInit = {}
): Promise<T> {
  if (!API_BASE_URL) {
    throw new Error("API base URL is missing");
  }

  const headers = new Headers(options.headers);

  headers.set("Accept", "application/json");

  if (
    typeof options.body === "string" &&
    !headers.has("Content-Type")
  ) {
    headers.set(
      "Content-Type",
      "application/json"
    );
  }

  const response = await fetch(
    `${API_BASE_URL}${endpoint}`,
    {
      ...options,
      headers,
      credentials: "include",
      cache: "no-store",
    }
  );

  const data = await response.json().catch(
    () => null
  );

  if (!response.ok) {
    throw new ApiError(
      data?.message ??
        `Request failed (${response.status})`,
      response.status
    );
  }

  if (data === null) {
    throw new Error("Invalid API response");
  }

  return data as T;
}