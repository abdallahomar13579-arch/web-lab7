import { create } from "zustand";

const CART_STORAGE_KEY = "assignment7_cart_items_v1";

function isValidCartItem(item) {
  return (
    item !== null &&
    typeof item === "object" &&
    (typeof item.id === "number" || typeof item.id === "string") &&
    typeof item.title === "string" &&
    typeof item.price === "number" &&
    Number.isFinite(item.price) &&
    typeof item.quantity === "number" &&
    Number.isInteger(item.quantity) &&
    item.quantity > 0
  );
}

function loadInitialItems() {
  if (typeof window === "undefined") {
    return [];
  }

  try {
    const raw = window.localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) {
      return [];
    }
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) {
      return [];
    }
    return parsed.filter(isValidCartItem);
  } catch {
    return [];
  }
}

export const useCartStore = create((set) => ({
  items: loadInitialItems(),

  addItem: (product) =>
    set((state) => {
      const existingIndex = state.items.findIndex(
        (item) => item.id === product.id
      );

      if (existingIndex !== -1) {
        return {
          items: state.items.map((item, index) =>
            index === existingIndex
              ? { ...item, quantity: item.quantity + 1 }
              : item
          ),
        };
      }

      return {
        items: [
          ...state.items,
          {
            id: product.id,
            title: product.title,
            price: product.price,
            quantity: 1,
          },
        ],
      };
    }),

  removeItem: (id) =>
    set((state) => ({
      items: state.items.filter((item) => item.id !== id),
    })),

  setQuantity: (id, quantity) =>
    set((state) => {
      if (quantity < 1) {
        return {
          items: state.items.filter((item) => item.id !== id),
        };
      }

      return {
        items: state.items.map((item) =>
          item.id === id ? { ...item, quantity } : item
        ),
      };
    }),

  clear: () => set({ items: [] }),
}));

if (typeof window !== "undefined") {
  useCartStore.subscribe((state, prevState) => {
    if (state.items !== prevState.items) {
      try {
        window.localStorage.setItem(
          CART_STORAGE_KEY,
          JSON.stringify(state.items)
        );
      } catch {
        // Ignore storage errors
      }
    }
  });
}