import { apiClient } from "../client";
import { ProductsResponse, ProductDetail } from "./types";

export async function getProductsByStore(
  storeSlug: string,
  page: number = 1,
  limit: number = 12,
): Promise<ProductsResponse> {
  return apiClient<ProductsResponse>(
    `/products/store/${storeSlug}?page=${page}&limit=${limit}`,
  );
}

export async function getProductBySlug(
  storeSlug: string,
  productSlug: string,
): Promise<ProductDetail> {
  return apiClient<ProductDetail>(`/products/${storeSlug}/${productSlug}`);
}
