"use client";

import type { Product } from "@/types/product";

import { useCart } from "@/contex/CartContext";

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({
  product,
}: ProductCardProps) {
  const {
    addToCart,
    isLoading,
    isUpdating,
    error,
  } = useCart();

  return (
    <div className="space-y-4 rounded-xl border p-5">

      <div className="rounded-lg bg-green-100
                      p-8 text-center text-5xl">
        🌱
      </div>

      <h2 className="text-xl font-bold">
        {product.name}
      </h2>

      <p className="text-sm text-gray-500">
        {product.description}
      </p>

      <p className="text-lg font-bold text-green-600">
        ৳{product.price}
      </p>

      <button
        onClick={() => void addToCart(product)}
        disabled={isLoading || isUpdating}
        className="w-full rounded-lg bg-green-600
                   p-3 text-white disabled:opacity-50"
      >
        {isUpdating
          ? "Please wait..."
          : "Add to Cart"}
      </button>

      {error && (
        <p className="text-sm text-red-500">
          {error}
        </p>
      )}

    </div>
  );
}