import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  addToCart,
  getCart,
  removeCartItem,
  updateCartItem,
} from "../api/cart";
import {
  AddToCartDto,
  CartResponse,
  SuccessResponse,
  UpdateCartItemDto,
} from "../api/cart/types";
import { toast } from "sonner";

export function useGetCart(storeSlug: string) {
  return useQuery<CartResponse, Error>({
    queryKey: ["cart", storeSlug],
    queryFn: () => getCart(storeSlug),
    enabled: !!storeSlug,
  });
}

export function useCart(storeSlug: string) {
  const queryClient = useQueryClient();
  const { mutate, isPending, isError, isSuccess } = useMutation<
    CartResponse,
    Error,
    AddToCartDto
  >({
    mutationFn: addToCart,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["cart", storeSlug] });
      toast.success("Added to cart!");
    },
  });

  return { addToCart: mutate, isPending, isError, isSuccess };
}

export function useRemoveCartItem(storeSlug: string) {
  const queryClient = useQueryClient();
  return useMutation<
    SuccessResponse,
    Error,
    { cartId: string; itemId: string }
  >({
    mutationFn: ({ cartId, itemId }) => removeCartItem(cartId, itemId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["cart", storeSlug] });
      toast.success("Item removed.");
    },
  });
}

export function useUpdateCartQuantity(storeSlug: string) {
  const queryClient = useQueryClient();
  return useMutation<SuccessResponse, Error, UpdateCartItemDto>({
    mutationFn: updateCartItem,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["cart", storeSlug] });
    },
  });
}
