"use client"

import { useCartStore } from "@/app/store/cartStore"

export default function AddToCartButton({ product }: any) {
  const addToCart = useCartStore((state: any) => state.addToCart)

  return (
    <button
      onClick={() => addToCart(product)}
      className="bg-black text-white px-4 py-2 mt-4 rounded"
    >
      Add to Cart
    </button>
  )
}