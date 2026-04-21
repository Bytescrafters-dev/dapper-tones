import { useQuery } from "@tanstack/react-query";
import { getProductsByStore } from "../api/products";
import { ProductsResponse } from "../api/products/types";

export function useProducts(
  storeSlug: string,
  page: number = 1,
  limit: number = 12,
) {
  return useQuery<ProductsResponse>({
    queryKey: ["products", storeSlug, page, limit],
    queryFn: () => getProductsByStore(storeSlug, page, limit),
    enabled: !!storeSlug,
  });
}
