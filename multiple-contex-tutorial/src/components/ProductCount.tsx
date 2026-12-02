"use client";

import { useProducts } from
  "@/contex/ProductContext";

export default function ProductCount() {
  const { products, isLoading, error } =
    useProducts();

  if (isLoading) {
    return <span>Loading products...</span>;
  }

  if (error) {
    return <span>Products unavailable</span>;
  }

  return (
    <span>
      Total Products: {products.length}
    </span>
  );
}