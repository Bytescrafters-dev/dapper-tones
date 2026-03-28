import { apiClient } from '../client';
import { AddToCartDto, CartResponse } from './types';

export async function addToCart(dto: AddToCartDto): Promise<CartResponse> {
  return apiClient<CartResponse>('/cart/items', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(dto),
  });
}
