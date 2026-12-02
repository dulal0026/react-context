"use client";

import Link from "next/link";

import CartItemCard from "@/components/CartItemCard";

import { useCart } from "@/contex/CartContext";
import { useAuth } from "@/contex/AuthContex";

export default function CartPage() {
  const { isAuthenticated } = useAuth();

  const {
    items,
    totalQuantity,
    totalPrice,
    isLoading,
    isUpdating,
    error,
    clearCart,
    refreshCart,
  } = useCart();

  if (isLoading) {
    return (
      <p className="p-6">
        Loading shopping cart...
      </p>
    );
  }

  return (
    <main className="mx-auto max-w-3xl
                     space-y-6 p-6">

      <div className="flex flex-wrap items-center
                      justify-between gap-3">

        <h1 className="text-3xl font-bold">
          Shopping Cart
        </h1>

        {isAuthenticated && (
          <button
            disabled={isUpdating}
            onClick={() => void refreshCart()}
            className="rounded border px-4 py-2
                       disabled:opacity-50"
          >
            Refresh
          </button>
        )}

      </div>

      <div className="rounded-lg border p-3">
        {isAuthenticated
          ? "Authenticated Cart — Backend API"
          : "Guest Cart — Local Storage"}
      </div>

      {error && (
        <div
          role="alert"
          className="rounded-lg border
                     border-red-500 p-4 text-red-500"
        >
          {error}
        </div>
      )}

      {isUpdating && (
        <p className="text-blue-500">
          Updating cart...
        </p>
      )}

      {items.length === 0 ? (
        <div className="space-y-4 py-10 text-center">

          <p>Your cart is empty.</p>

          <Link
            href="/products"
            className="text-blue-500"
          >
            Browse Products
          </Link>

        </div>
      ) : (
        <>
          <div className="space-y-4">
            {items.map((item) => (
              <CartItemCard
                key={item.product.id}
                item={item}
              />
            ))}
          </div>

          <div className="space-y-4 rounded-lg border p-6">

            <h2 className="text-xl font-bold">
              Cart Summary
            </h2>

            <div className="flex justify-between">
              <span>Total Quantity</span>
              <span>{totalQuantity}</span>
            </div>

            <div className="flex justify-between
                            text-xl font-bold">
              <span>Total Price</span>
              <span>৳{totalPrice}</span>
            </div>

            <button
              disabled={isUpdating}
              onClick={() => void clearCart()}
              className="w-full rounded-lg bg-red-600
                         p-3 text-white
                         disabled:opacity-50"
            >
              Clear Cart
            </button>

          </div>

          <Link
            href="/products"
            className="text-blue-500"
          >
            Continue Shopping
          </Link>
        </>
      )}

    </main>
  );
}