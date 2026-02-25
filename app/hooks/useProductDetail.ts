import { useQuery } from "@tanstack/react-query";
import { getProductBySlug } from "../api/products";
import { ProductDetail } from "../api/products/types";

export function useProductDetail(storeSlug: string, productSlug: string) {
  return useQuery<ProductDetail>({
    queryKey: ["product-detail", storeSlug, productSlug],
    queryFn: () => getProductBySlug(storeSlug, productSlug),
    enabled: !!storeSlug && !!productSlug,
  });
}