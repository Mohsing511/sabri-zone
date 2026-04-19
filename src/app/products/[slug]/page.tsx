// app/products/[slug]/page.tsx
import { supabase } from "@/lib/supabase"
import AddToCartButton from "@/components/product/AddToCartButton"

export default async function ProductDetail({ params }: any) {
 const resolvedParams = await params

  const { data: product, error } = await supabase
    .from("products")
    .select(`*, product_images (*)`)
    .eq("slug", resolvedParams.slug.toLowerCase())
    .single()

  if (error) {
    return <div>Error: {error.message}</div>
  }

  if (!product) {
    return <div>Product not found</div>
  }

  return (
    <div className="p-6">
      {/* Images */}
      <div className="flex gap-4">
        {product.product_images.map((img: any) => (
          <img
            key={img.id}
            src={img.image_url}
            className="w-32 h-32 object-cover rounded"
          />
        ))}
      </div>

      {/* Info */}
      <h1 className="text-2xl font-bold mt-4">
        {product.name}
      </h1>

      <p className="text-gray-600 mt-2">
        {product.description}
      </p>

      <p className="text-green-600 font-bold mt-3">
        Rs. {product.single_price}
      </p>

      {/* ✅ Client Component */}
      <AddToCartButton product={product} />
    </div>
  )
}