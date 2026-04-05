import { apiClient } from "../client";
import {
  AddToCartDto,
  CartResponse,
  UpdateCartItemDto,
  SuccessResponse,
} from "./types";

export async function addToCart(dto: AddToCartDto): Promise<CartResponse> {
  return apiClient<CartResponse>("/cart/items", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(dto),
  });
}

export async function updateCartItem(
  dto: UpdateCartItemDto,
): Promise<SuccessResponse> {
  return apiClient<SuccessResponse>("/cart/items", {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(dto),
  });
}

export async function getCart(storeSlug: string): Promise<CartResponse> {
  return apiClient<CartResponse>(`/cart?storeSlug=${storeSlug}`);
}

export async function removeCartItem(
  cartId: string,
  itemId: string,
): Promise<SuccessResponse> {
  return apiClient<SuccessResponse>(`/cart/${cartId}/items/${itemId}`, {
    method: "DELETE",
  });
}
