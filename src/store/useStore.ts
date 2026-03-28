import { create } from "zustand";
import type { Product } from "@/data/products";

export interface CartItem {
  product: Product;
  quantity: number;
  size: string;
  color: string;
}

interface StoreState {
  cart: CartItem[];
  wishlist: Product[];
  isCartOpen: boolean;
  isStylistOpen: boolean;
  addToCart: (item: CartItem) => void;
  removeFromCart: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  toggleWishlist: (product: Product) => void;
  isInWishlist: (productId: string) => boolean;
  setCartOpen: (open: boolean) => void;
  setStylistOpen: (open: boolean) => void;
  cartTotal: () => number;
  cartCount: () => number;
}

export const useStore = create<StoreState>((set, get) => ({
  cart: [],
  wishlist: [],
  isCartOpen: false,
  isStylistOpen: false,

  addToCart: (item) =>
    set((state) => {
      const existing = state.cart.find(
        (i) => i.product.id === item.product.id && i.size === item.size && i.color === item.color
      );
      if (existing) {
        return {
          cart: state.cart.map((i) =>
            i.product.id === item.product.id && i.size === item.size && i.color === item.color
              ? { ...i, quantity: i.quantity + item.quantity }
              : i
          ),
        };
      }
      return { cart: [...state.cart, item] };
    }),

  removeFromCart: (productId) =>
    set((state) => ({ cart: state.cart.filter((i) => i.product.id !== productId) })),

  updateQuantity: (productId, quantity) =>
    set((state) => ({
      cart: quantity <= 0
        ? state.cart.filter((i) => i.product.id !== productId)
        : state.cart.map((i) => (i.product.id === productId ? { ...i, quantity } : i)),
    })),

  toggleWishlist: (product) =>
    set((state) => ({
      wishlist: state.wishlist.find((p) => p.id === product.id)
        ? state.wishlist.filter((p) => p.id !== product.id)
        : [...state.wishlist, product],
    })),

  isInWishlist: (productId) => get().wishlist.some((p) => p.id === productId),

  setCartOpen: (open) => set({ isCartOpen: open }),
  setStylistOpen: (open) => set({ isStylistOpen: open }),

  cartTotal: () => get().cart.reduce((sum, i) => sum + i.product.price * i.quantity, 0),
  cartCount: () => get().cart.reduce((sum, i) => sum + i.quantity, 0),
}));
