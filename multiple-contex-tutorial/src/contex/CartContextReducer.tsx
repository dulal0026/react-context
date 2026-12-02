"use client";

import {
  createContext,
  useContext,
  useReducer,
  useState,
  useEffect,
  type ReactNode,
} from "react";

import type { Product } from "@/types/Product";
import type { CartItem } from "@/types/cart";

import { cartReducer } from "@/reducers/cartReducer";

interface CartContextType {
  items: CartItem[];
  isLoading: boolean;
  totalQuantity: number;
  totalPrice: number;

  addToCart: (product: Product) => void;
  removeFromCart: (productId: number) => void;
  increaseQuantity: (productId: number) => void;
  decreaseQuantity: (productId: number) => void;
  clearCart: () => void;
}

const CartContext =
  createContext<CartContextType | undefined>(
    undefined
  );

const initialState: CartItem[] = [];

export function CartProvider({
  children,
}: {
  children: ReactNode;
}) {
  const [items, dispatch] = useReducer(
    cartReducer,
    initialState
  );

  const [isLoading, setIsLoading] = useState(true);

  // Restore saved cart
  useEffect(() => {
    try {
      const savedCart = localStorage.getItem("cart");

      if (savedCart) {
        const parsedCart = JSON.parse(savedCart);

        if (Array.isArray(parsedCart)) {
          dispatch({
            type: "RESTORE_CART",
            payload: parsedCart,
          });
        }
      }
    } catch {
      console.error("Failed to restore cart");
    } finally {
      setIsLoading(false);
    }
  }, []);

  // Save cart whenever items change
  useEffect(() => {
    if (isLoading) return;

    localStorage.setItem(
      "cart",
      JSON.stringify(items)
    );
  }, [items, isLoading]);

  // Add product
  const addToCart = (product: Product) => {
    dispatch({
      type: "ADD_ITEM",
      payload: product,
    });
  };

  // Remove product
  const removeFromCart = (productId: number) => {
    dispatch({
      type: "REMOVE_ITEM",
      payload: productId,
    });
  };

  // Increase quantity
  const increaseQuantity = (productId: number) => {
    dispatch({
      type: "INCREASE_QUANTITY",
      payload: productId,
    });
  };

  // Decrease quantity
  const decreaseQuantity = (productId: number) => {
    dispatch({
      type: "DECREASE_QUANTITY",
      payload: productId,
    });
  };

  // Clear cart
  const clearCart = () => {
    dispatch({
      type: "CLEAR_CART",
    });
  };

  // Derived state
  const totalQuantity = items.reduce(
    (total, item) => total + item.quantity,
    0
  );

  const totalPrice = items.reduce(
    (total, item) =>
      total + item.product.price * item.quantity,
    0
  );

  return (
    <CartContext.Provider
      value={{
        items,
        isLoading,
        totalQuantity,
        totalPrice,
        addToCart,
        removeFromCart,
        increaseQuantity,
        decreaseQuantity,
        clearCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);

  if (context === undefined) {
    throw new Error(
      "useCart must be used within CartProvider"
    );
  }

  return context;
}