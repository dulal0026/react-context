"use client";

import {
  createContext,
  useContext,
  useReducer,
  useState,
  useEffect,
  useRef,
  useCallback,
  type ReactNode,
} from "react";

import type { Product } from "@/types/product";
import type { CartItem } from "@/types/cart";

import { cartReducer } from "@/reducers/cartReducer";

import { useAuth } from "@/contex/AuthContex";

import {
  getCart,
  addCartItem,
  updateCartItem,
  removeCartItem,
  clearServerCart,
} from "@/services/cart-api";

interface CartContextType {
  items: CartItem[];

  totalQuantity: number;
  totalPrice: number;

  isLoading: boolean;
  isUpdating: boolean;

  error: string | null;

  addToCart: (product: Product) => Promise<void>;

  removeFromCart: (
    productId: number
  ) => Promise<void>;

  increaseQuantity: (
    productId: number
  ) => Promise<void>;

  decreaseQuantity: (
    productId: number
  ) => Promise<void>;

  clearCart: () => Promise<void>;

  refreshCart: () => Promise<void>;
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
  // Authentication dependency
  const {
    user,
    isLoading: authLoading,
    isSubmitting: authSubmitting,
  } = useAuth();

  const userId = user?.id ?? null;

  // Guest cart reducer
  const [guestItems, guestDispatch] =
    useReducer(cartReducer, initialState);

  // Server cart reducer
  const [serverItems, serverDispatch] =
    useReducer(cartReducer, initialState);

  const [guestLoading, setGuestLoading] =
    useState(true);

  const [serverLoading, setServerLoading] =
    useState(false);

  const [loadedUserId, setLoadedUserId] =
    useState<number | null>(null);

  const [isUpdating, setIsUpdating] =
    useState(false);

  const [error, setError] =
    useState<string | null>(null);

  const updatingRef = useRef(false);

  const requestVersion = useRef(0);

  // Restore guest cart
  useEffect(() => {
    try {
      const savedCart =
        localStorage.getItem("cart");

      if (savedCart) {
        const parsedCart = JSON.parse(savedCart);

        if (Array.isArray(parsedCart)) {
          guestDispatch({
            type: "RESTORE_CART",
            payload: parsedCart,
          });
        }
      }
    } catch {
      console.error("Failed to restore guest cart");
    } finally {
      setGuestLoading(false);
    }
  }, []);

  // Persist guest cart
  useEffect(() => {
    if (guestLoading) return;

    localStorage.setItem(
      "cart",
      JSON.stringify(guestItems)
    );
  }, [guestItems, guestLoading]);

  // Retrieve authenticated cart
  const refreshCart = useCallback(async () => {
    if (
      userId === null ||
      authLoading ||
      authSubmitting ||
      updatingRef.current
    ) {
      return;
    }

    const version = ++requestVersion.current;

    setServerLoading(true);
    setError(null);

    try {
      const data = await getCart();

      if (version !== requestVersion.current) {
        return;
      }

      serverDispatch({
        type: "RESTORE_CART",
        payload: data,
      });

      setLoadedUserId(userId);
    } catch (error: unknown) {
      if (version !== requestVersion.current) {
        return;
      }

      setError(
        error instanceof Error
          ? error.message
          : "Failed to load cart"
      );
    } finally {
      if (version === requestVersion.current) {
        setServerLoading(false);
      }
    }
  }, [userId, authLoading, authSubmitting]);

  // React to authentication changes
  useEffect(() => {
    requestVersion.current++;

    setError(null);
    setServerLoading(false);
    setLoadedUserId(null);

    serverDispatch({
      type: "CLEAR_CART",
    });

    if (
      !authLoading &&
      !authSubmitting &&
      userId !== null
    ) {
      void refreshCart();
    }

    return () => {
      requestVersion.current++;
    };
  }, [
    userId,
    authLoading,
    authSubmitting,
    refreshCart,
  ]);

  // Select active cart
  const items =
    userId === null
      ? guestItems
      : loadedUserId === userId
        ? serverItems
        : [];

  const isLoading =
    authLoading ||
    authSubmitting ||
    (userId === null
      ? guestLoading
      : serverLoading ||
        (loadedUserId !== userId && !error));

  // Reusable server mutation function
  const executeCartMutation = async (
    operation: () => Promise<CartItem[]>
  ): Promise<void> => {
    if (
      isLoading ||
      updatingRef.current ||
      userId === null ||
      loadedUserId !== userId
    ) {
      return;
    }

    updatingRef.current = true;

    const version = ++requestVersion.current;

    setIsUpdating(true);
    setError(null);

    try {
      const updatedItems = await operation();

      if (version !== requestVersion.current) {
        return;
      }

      serverDispatch({
        type: "RESTORE_CART",
        payload: updatedItems,
      });
    } catch (error: unknown) {
      if (version !== requestVersion.current) {
        return;
      }

      setError(
        error instanceof Error
          ? error.message
          : "Cart operation failed"
      );
    } finally {
      updatingRef.current = false;
      setIsUpdating(false);
    }
  };

  // Add product
  const addToCart = async (
    product: Product
  ): Promise<void> => {
    if (isLoading || isUpdating) return;

    if (userId === null) {
      guestDispatch({
        type: "ADD_ITEM",
        payload: product,
      });

      return;
    }

    await executeCartMutation(() =>
      addCartItem(product.id)
    );
  };

  // Remove product
  const removeFromCart = async (
    productId: number
  ): Promise<void> => {
    if (isLoading || isUpdating) return;

    if (userId === null) {
      guestDispatch({
        type: "REMOVE_ITEM",
        payload: productId,
      });

      return;
    }

    await executeCartMutation(() =>
      removeCartItem(productId)
    );
  };

  // Increase quantity
  const increaseQuantity = async (
    productId: number
  ): Promise<void> => {
    if (isLoading || isUpdating) return;

    if (userId === null) {
      guestDispatch({
        type: "INCREASE_QUANTITY",
        payload: productId,
      });

      return;
    }

    const item = items.find(
      (item) => item.product.id === productId
    );

    if (!item) return;

    await executeCartMutation(() =>
      updateCartItem(
        productId,
        item.quantity + 1
      )
    );
  };

  // Decrease quantity
  const decreaseQuantity = async (
    productId: number
  ): Promise<void> => {
    if (isLoading || isUpdating) return;

    if (userId === null) {
      guestDispatch({
        type: "DECREASE_QUANTITY",
        payload: productId,
      });

      return;
    }

    const item = items.find(
      (item) => item.product.id === productId
    );

    if (!item) return;

    await executeCartMutation(() =>
      updateCartItem(
        productId,
        item.quantity - 1
      )
    );
  };

  // Clear cart
  const clearCart = async (): Promise<void> => {
    if (isLoading || isUpdating) return;

    if (userId === null) {
      guestDispatch({
        type: "CLEAR_CART",
      });

      return;
    }

    await executeCartMutation(
      clearServerCart
    );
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
        totalQuantity,
        totalPrice,
        isLoading,
        isUpdating,
        error,
        addToCart,
        removeFromCart,
        increaseQuantity,
        decreaseQuantity,
        clearCart,
        refreshCart,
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