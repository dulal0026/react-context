"use client";

import type { CartItem } from "@/types/cart";

import { useCart } from "@/contex/CartContext";

interface CartItemCardProps {
  item: CartItem;
}

export default function CartItemCard({
  item,
}: CartItemCardProps) {
  const {
    increaseQuantity,
    decreaseQuantity,
    removeFromCart,
    isLoading,
    isUpdating,
  } = useCart();

  const { product, quantity } = item;

  const disabled = isLoading || isUpdating;

  return (
    <div className="space-y-4 rounded-lg border p-4">

      <div className="flex items-center justify-between">

        <div>
          <h2 className="font-bold">
            {product.name}
          </h2>

          <p>৳{product.price}</p>
        </div>

        <button
          disabled={disabled}
          onClick={() =>
            void removeFromCart(product.id)
          }
          className="text-red-500 disabled:opacity-50"
        >
          Remove
        </button>

      </div>

      <div className="flex items-center justify-between">

        <div className="flex items-center gap-3">

          <button
            disabled={disabled}
            aria-label="Decrease quantity"
            onClick={() =>
              void decreaseQuantity(product.id)
            }
            className="rounded border px-3 py-1
                       disabled:opacity-50"
          >
            −
          </button>

          <span>{quantity}</span>

          <button
            disabled={disabled}
            aria-label="Increase quantity"
            onClick={() =>
              void increaseQuantity(product.id)
            }
            className="rounded border px-3 py-1
                       disabled:opacity-50"
          >
            +
          </button>

        </div>

        <p className="font-bold">
          ৳{product.price * quantity}
        </p>

      </div>

    </div>
  );
}