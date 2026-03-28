export interface AddToCartDto {
  storeSlug: string;
  variantId: string;
  productId: string;
  currency: string;
  quantity: number;
}

export interface CartItem {
  id: string;
  cartId: string;
  productId: string;
  variantId: string;
  quantity: number;
  unitPrice: number;
}

export interface CartResponse {
  cartId: string;
  items: CartItem[];
}
