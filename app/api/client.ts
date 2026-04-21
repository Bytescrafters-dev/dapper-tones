import { env } from "@/lib/env";
const API_BASE_URL = env.NEXT_PUBLIC_BACKEND_URL;

export class ApiError extends Error {
  constructor(
    public status: number,
    message: string,
  ) {
    super(message);
    this.name = "ApiError";
  }
}

export async function apiClient<T>(
  endpoint: string,
  options?: RequestInit,
): Promise<T> {
  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    credentials: "include",
    ...options,
  });

  if (!response.ok) {
    throw new ApiError(response.status, `API Error: ${response.statusText}`);
  }

  return response.json();
}

export async function serverApiClient(
  endpoint: string,
  options?: RequestInit & { token?: string | null; forwardCookies?: string },
): Promise<{ data: unknown; setCookieHeader: string | null }> {
  const { token, forwardCookies, ...fetchOptions } = options ?? {};

  const isFormData = fetchOptions.body instanceof FormData;
  const headers: HeadersInit = {
    ...(isFormData ? {} : { "Content-Type": "application/json" }),
    ...(fetchOptions.headers ?? {}),
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...(forwardCookies ? { Cookie: forwardCookies } : {}),
  };

  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    ...fetchOptions,
    headers,
  });

  if (!response.ok) {
    throw new ApiError(response.status, `API Error: ${response.statusText}`);
  }

  const text = await response.text();
  const data = text ? JSON.parse(text) : null;
  const setCookieHeader = response.headers.get("set-cookie");

  return { data, setCookieHeader };
}
