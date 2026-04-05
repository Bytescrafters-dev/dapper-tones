import { Product, ProductVariant } from "../products/types";

export interface AddToCartDto {
  storeSlug: string;
  variantId: string;
  productId: string;
  currency: string;
  quantity: number;
}

export interface UpdateCartItemDto {
  itemId: string;
  cartId: string;
  quantity: number;
}

export interface CartItem {
  id: string;
  cartId: string;
  productId: string;
  variantId: string;
  quantity: number;
  unitPrice: number;
  product: Product;
  variant: ProductVariant;
}

export interface CartResponse {
  id: string;
  storeId: string;
  currency: string;
  expiresAt: string;
  sessionId: string | null;
  userId: string | null;
  items: CartItem[];
}

export interface SuccessResponse {
  success: boolean;
}
