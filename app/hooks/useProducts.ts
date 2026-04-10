import { useQuery } from "@tanstack/react-query";
import { getProductsByStore } from "../api/products";
import { ProductsResponse } from "../api/products/types";

export function useProducts(
  storeId: string,
  page: number = 1,
  limit: number = 12,
) {
  return useQuery<ProductsResponse>({
    queryKey: ["products", storeId, page, limit],
    queryFn: () => getProductsByStore(storeId, page, limit),
    enabled: !!storeId,
  });
}
