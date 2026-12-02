import { create } from "zustand";
import {
  type CartItem,
  type Product,
  type ProductColor,
  type ProductSize,
} from "@/types";

interface CartStore {
  items: CartItem[];
  isOpen: boolean;
  totalItems: number;
  totalPrice: number;
  openCart: () => void;
  closeCart: () => void;
  addItem: (
    product: Product,
    color: ProductColor,
    size?: ProductSize,
    bespokeText?: string,
  ) => void;
  removeItem: (id: string) => void;
  updateQuantity: (id: string, quantity: number) => void;
  clearCart: () => void;
}

export const useCartStore = create<CartStore>((set, get) => ({
  items: [],
  isOpen: false,
  totalItems: 0,
  totalPrice: 0,

  openCart: () => set({ isOpen: true }),
  closeCart: () => set({ isOpen: false }),

  addItem: (product, color, size, bespokeText) => {
    const { items } = get();
    const id = `${product.id}-${color.name}-${size?.label ?? "none"}-${bespokeText ?? "none"}`;
    const existing = items.find((i) => i.id === id);

    let newItems: CartItem[];

    if (existing) {
      newItems = items.map((i) =>
        i.id === id
          ? {
              ...i,
              quantity: i.quantity + 1,
              totalPrice: (i.quantity + 1) * product.price,
            }
          : i,
      );
    } else {
      newItems = [
        ...items,
        {
          id,
          product,
          quantity: 1,
          selectedColor: color,
          selectedSize: size,
          bespokeText,
          totalPrice: product.price,
        },
      ];
    }

    set({
      items: newItems,
      isOpen: true,
      totalItems: newItems.reduce((s, i) => s + i.quantity, 0),
      totalPrice: newItems.reduce((s, i) => s + i.totalPrice, 0),
    });
  },

  removeItem: (id) => {
    const newItems = get().items.filter((i) => i.id !== id);
    set({
      items: newItems,
      totalItems: newItems.reduce((s, i) => s + i.quantity, 0),
      totalPrice: newItems.reduce((s, i) => s + i.totalPrice, 0),
    });
  },

  updateQuantity: (id, quantity) => {
    if (quantity <= 0) {
      get().removeItem(id);
      return;
    }
    const newItems = get().items.map((i) =>
      i.id === id
        ? { ...i, quantity, totalPrice: quantity * i.product.price }
        : i,
    );
    set({
      items: newItems,
      totalItems: newItems.reduce((s, i) => s + i.quantity, 0),
      totalPrice: newItems.reduce((s, i) => s + i.totalPrice, 0),
    });
  },

  clearCart: () => set({ items: [], totalItems: 0, totalPrice: 0 }),
}));
