import { apiClient } from "../client";
import { CategoriesResponse } from "./types";

export async function getCategoriesByStoreSlug(
  storeSlug: string,
): Promise<CategoriesResponse> {
  return apiClient<CategoriesResponse>(`/categories/stores/${storeSlug}/slug`);
}
