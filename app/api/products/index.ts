import { apiClient } from '../client';
import { ProductsResponse } from './types';

export async function getProductsByStore(storeId: string, page: number = 1, limit: number = 10): Promise<ProductsResponse> {
  return apiClient<ProductsResponse>(`/products/store/${storeId}?page=${page}&limit=${limit}`);
}