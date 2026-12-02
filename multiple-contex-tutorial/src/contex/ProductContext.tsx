"use client"

import { createContext, useContext, useState, useEffect, useCallback, type ReactNode } from "react";
import { getProducts } from "@/services/product-api";
import type { Product } from "@/types/Product"; 


interface ProductContextType {
  products: Product[];
  isLoading: boolean;
  error: string | null;
  refreshProducts: () => Promise<void>;
}

const ProductContext = createContext<ProductContextType | undefined>(undefined);



export const ProductProvider = ({
    children
}: {
    children: ReactNode
}) => {
    const [products, setProducts] = useState<Product[]>([]);
    const [isLoading, setIsLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);    

    const refreshProducts  = useCallback(async () => {
        setIsLoading(true);
        setError(null);
         try {
        const data = await getProducts();

        setProducts(data);
      } catch (error: unknown) {
        if (error instanceof Error) {
          setError(error.message);
        } else {
          setError("Failed to load products");
        }
      } finally {
        setIsLoading(false);
      }
    }, []);

    useEffect(() => {
    void refreshProducts();
  }, [refreshProducts]);

  return (
    <ProductContext.Provider 
    value={{
         products,
          isLoading,
           error,
            refreshProducts
             }}>
      {children}
    </ProductContext.Provider>
  );
}

export function useProducts() {
  const context = useContext(ProductContext);

  if (context === undefined) {
    throw new Error(
      "useProducts must be used within ProductProvider"
    );
  }

  return context;
}