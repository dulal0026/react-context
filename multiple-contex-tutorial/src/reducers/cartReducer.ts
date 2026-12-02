import type {
  CartItem,
  CartAction,
} from "@/types/cart";

export function cartReducer(
  state: CartItem[],
  action: CartAction
): CartItem[] {
  switch (action.type) {
    case "ADD_ITEM": {
      const product = action.payload;

      const existingItem = state.find(
        (item) => item.product.id === product.id
      );

      if (existingItem) {
        return state.map((item) =>
          item.product.id === product.id
            ? {
                ...item,
                quantity: item.quantity + 1,
              }
            : item
        );
      }

      return [
        ...state,
        {
          product,
          quantity: 1,
        },
      ];
    }

    case "REMOVE_ITEM": {
      return state.filter(
        (item) =>
          item.product.id !== action.payload
      );
    }

    case "INCREASE_QUANTITY": {
      return state.map((item) =>
        item.product.id === action.payload
          ? {
              ...item,
              quantity: item.quantity + 1,
            }
          : item
      );
    }

    case "DECREASE_QUANTITY": {
      return state
        .map((item) =>
          item.product.id === action.payload
            ? {
                ...item,
                quantity: item.quantity - 1,
              }
            : item
        )
        .filter((item) => item.quantity > 0);
    }

    case "CLEAR_CART": {
      return [];
    }

    case "RESTORE_CART": {
      return action.payload;
    }

    default: {
      return state;
    }
  }
}