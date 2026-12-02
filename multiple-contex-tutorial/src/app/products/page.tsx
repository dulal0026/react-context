"use client";

import ProductCount from
  "@/components/ProductCount";
import ProductCard from
  "@/components/ProductCard";

import { useProducts } from
  "@/contex/ProductContext";

export default function ProductsPage() {
  const {
    products,
    isLoading,
    error,
    refreshProducts,
  } = useProducts();

  return (
    <main className="p-6 space-y-6">
      <div className="flex items-center justify-between">

        <h1 className="text-3xl font-bold">
          Products
        </h1>
        

        <button
          onClick={refreshProducts}
          disabled={isLoading}
          className="rounded-lg bg-blue-600
                     px-4 py-2 text-white
                     disabled:opacity-50"
        >
          {isLoading ? "Loading..." : "Refresh"}
        </button>
       

      </div>

      {isLoading && (
        <p className="py-10 text-center">
          Loading products...
        </p>
      )}

      {!isLoading && error && (
        <div className="rounded-lg border
                        border-red-500 p-6">

          <p className="text-red-500">
            {error}
          </p>

          <button
            onClick={refreshProducts}
            className="mt-4 rounded bg-blue-600
                       px-4 py-2 text-white"
          >
            Try Again
          </button>

        </div>
      )}

      {!isLoading &&
        !error &&
        products.length === 0 && (
          <p>No products available.</p>
        )}

      {!isLoading && !error && (
        <div className="grid gap-6
                        sm:grid-cols-2
                        lg:grid-cols-3">

          {products.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
            />
          ))}

        </div>
      )}

    </main>
  );
}