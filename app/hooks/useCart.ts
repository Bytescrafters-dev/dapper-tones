import { useMutation } from "@tanstack/react-query";
import { addToCart } from "../api/cart";
import { AddToCartDto, CartResponse } from "../api/cart/types";
import { toast } from "sonner";

export function useCart() {
  const { mutate, isPending, isError, isSuccess } = useMutation<
    CartResponse,
    Error,
    AddToCartDto
  >({
    mutationFn: addToCart,
    onSuccess: () => toast.success("Added to cart!"),
  });

  return { addToCart: mutate, isPending, isError, isSuccess };
}
