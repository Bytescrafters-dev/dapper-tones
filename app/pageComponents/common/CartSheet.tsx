"use client";

import Image from "next/image";
import { Minus, Plus, Trash2 } from "lucide-react";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetFooter,
} from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import {
  useGetCart,
  useRemoveCartItem,
  useUpdateCartQuantity,
} from "@/app/hooks/useCart";
import Link from "next/link";
import { env } from "@/lib/env";

const STORE_SLUG = env.STORE_SLUG;
interface CartSheetProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export default function CartSheet({ open, onOpenChange }: CartSheetProps) {
  const { data, isLoading } = useGetCart(STORE_SLUG);
  const { mutate: removeItem, isPending: removing } =
    useRemoveCartItem(STORE_SLUG);
  const { mutate: updateQty } = useUpdateCartQuantity(STORE_SLUG);

  const items = data?.items ?? [];
  const cartId = data?.id ?? "";

  const total = items.reduce(
    (sum, item) => sum + item.unitPrice * item.quantity,
    0,
  );

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent
        side="right"
        className="flex flex-col w-full sm:max-w-md px-4 py-2"
      >
        <SheetHeader>
          <SheetTitle>Your Cart ({items.length})</SheetTitle>
        </SheetHeader>

        <div className="flex-1 overflow-y-auto py-4 space-y-4">
          {isLoading && (
            <div className="space-y-4">
              {[1, 2, 3].map((i) => (
                <div
                  key={i}
                  className="h-20 bg-gray-100 rounded animate-pulse"
                />
              ))}
            </div>
          )}

          {!isLoading && items.length === 0 && (
            <p className="text-center text-gray-500 mt-10">
              Your cart is empty.
            </p>
          )}

          {items.map((item) => (
            <div key={item.id} className="flex gap-3 items-center">
              {item.product.images && item.product.images.length > 0 ? (
                <div className="relative w-16 h-16 shrink-0 rounded overflow-hidden bg-gray-100">
                  <Image
                    src={item.product.images[0].url}
                    alt={item.product.title ?? "Product"}
                    fill
                    className="object-cover"
                  />
                </div>
              ) : (
                <div className="w-16 h-16 shrink-0 rounded bg-gray-100" />
              )}

              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium truncate">
                  {item.product.title}
                </p>
                <p className="text-xs font-medium truncate text-gray-400">
                  {item.variant.title}
                </p>
                <p className="text-xs text-gray-500">
                  {data?.currency ?? "$"}
                  {(item.unitPrice / 100.0).toFixed(2)}
                </p>
              </div>

              <div className="flex items-center gap-1">
                <button
                  className="p-1 rounded hover:bg-gray-100 disabled:opacity-40"
                  disabled={item.quantity <= 1}
                  onClick={() =>
                    updateQty({
                      itemId: item.id,
                      cartId: data?.id || "",
                      quantity: item.quantity - 1,
                    })
                  }
                >
                  <Minus size={14} />
                </button>
                <span className="w-6 text-center text-sm">{item.quantity}</span>
                <button
                  className="p-1 rounded hover:bg-gray-100"
                  onClick={() =>
                    updateQty({
                      itemId: item.id,
                      cartId: data?.id || "",
                      quantity: item.quantity + 1,
                    })
                  }
                >
                  <Plus size={14} />
                </button>
              </div>

              <button
                className="p-1 text-red-500 hover:text-red-700 disabled:opacity-40"
                disabled={removing}
                onClick={() => removeItem({ cartId, itemId: item.id })}
              >
                <Trash2 size={16} />
              </button>
            </div>
          ))}
        </div>

        {items.length > 0 && (
          <SheetFooter className="flex-col gap-3 border-t pt-4">
            <div className="flex justify-between text-sm font-medium">
              <span>Total</span>
              <span>${(total / 100).toFixed(2)}</span>
            </div>
            <Button
              asChild
              className="w-full"
              onClick={() => onOpenChange(false)}
            >
              <Link href="/checkout">Checkout</Link>
            </Button>
          </SheetFooter>
        )}
      </SheetContent>
    </Sheet>
  );
}
