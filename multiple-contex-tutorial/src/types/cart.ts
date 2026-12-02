import type { Product } from "@/types/product";

export interface CartItem {
  product: Product;
  quantity: number;
}

export type CartAction =
  | {
      type: "ADD_ITEM";
      payload: Product;
    }
  | {
      type: "REMOVE_ITEM";
      payload: number;
    }
  | {
      type: "INCREASE_QUANTITY";
      payload: number;
    }
  | {
      type: "DECREASE_QUANTITY";
      payload: number;
    }
  | {
      type: "CLEAR_CART";
    }
  | {
      type: "RESTORE_CART";
      payload: CartItem[];
    };