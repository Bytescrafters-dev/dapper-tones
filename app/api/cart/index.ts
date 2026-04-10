import {
  AddToCartDto,
  CartResponse,
  UpdateCartItemDto,
  SuccessResponse,
} from "./types";

async function cartFetch<T>(url: string, options?: RequestInit): Promise<T> {
  const res = await fetch(url, {
    headers: { "Content-Type": "application/json" },
    ...options,
  });

  if (!res.ok) {
    const msg = await res.json().catch(() => ({ message: res.statusText }));
    throw new Error(msg.message ?? res.statusText);
  }

  return res.json();
}

export async function addToCart(dto: AddToCartDto): Promise<CartResponse> {
  return cartFetch<CartResponse>("/api/cart", {
    method: "POST",
    body: JSON.stringify(dto),
  });
}

export async function updateCartItem(
  dto: UpdateCartItemDto,
): Promise<SuccessResponse> {
  return cartFetch<SuccessResponse>("/api/cart/items", {
    method: "PUT",
    body: JSON.stringify(dto),
  });
}

export async function getCart(storeSlug: string): Promise<CartResponse> {
  return cartFetch<CartResponse>(`/api/cart?storeSlug=${storeSlug}`);
}

export async function removeCartItem(
  cartId: string,
  itemId: string,
): Promise<SuccessResponse> {
  return cartFetch<SuccessResponse>(`/api/cart/${cartId}/items/${itemId}`, {
    method: "DELETE",
  });
}
