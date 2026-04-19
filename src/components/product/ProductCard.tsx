// components/product/productCard.tsx 
"use client"
import Link from "next/link"
export default function ProductCard({ product }: any) {
  const mainImage = product.product_images?.find(
    (img: any) => img.is_main
  )

  return (
    <Link href={`/products/${product.slug}`}>
    <div className="bg-white rounded-2xl shadow-md p-4 hover:shadow-xl hover:scale-105 transition duration-300">
      
      {/* Image */}
      <img
        src={mainImage?.image_url || "/placeholder.png"}
        className="w-full h-40 object-cover rounded-xl"
      />

      {/* Name */}
      <h3 className="mt-3 font-semibold text-sm md:text-base">
        {product.name}
      </h3>

      {/* Price */}
      <p className="text-green-600 font-bold mt-1">
        Rs. {product.single_price}
      </p>

      {/* Wholesale */}
      {product.wholesale_price && (
        <p className="text-xs text-gray-500">
          Bulk: Rs. {product.wholesale_price}
        </p>
      )}

    </div>
    </Link>
  )
}