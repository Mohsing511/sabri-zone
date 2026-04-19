// store/cartStore.ts 

import { create } from "zustand"

export const useCartStore = create((set: any) => ({
  items: [],

  addToCart: (product: any) =>
    set((state: any) => ({
      items: [...state.items, product],
    })),

  removeFromCart: (id: string) =>
    set((state: any) => ({
      items: state.items.filter((item: any) => item.id !== id),
    })),
}))