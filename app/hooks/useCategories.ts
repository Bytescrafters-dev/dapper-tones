import { useQuery } from "@tanstack/react-query";
import { getCategoriesByStoreSlug } from "../api/categories";
import { CategoriesResponse } from "../api/categories/types";

export function useCategories(storeSlug: string) {
  return useQuery<CategoriesResponse>({
    queryKey: ["categories", storeSlug],
    queryFn: () => getCategoriesByStoreSlug(storeSlug),
    enabled: !!storeSlug,
  });
}
