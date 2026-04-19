// prducts/page.tsx 
import { supabase } from "@/lib/supabase"
import ProductCard from "@/components/product/ProductCard"

export default async function ProductsPage() {
  const { data: categories, error } = await supabase
    .from("categories")
    .select(`
      id,
      name,
      products (
        *,
        product_images (*)
      )
    `)

  if (error) {
    return <div>Error: {error.message}</div>
  }

  return (
    <div className="p-6 space-y-10">
      {categories?.map((cat: any) => (
        <div key={cat.id}>
          {/* Category Title */}
          <h2 className="text-2xl font-bold mb-4">
            {cat.name}
          </h2>

          {/* Products Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {cat.products.map((product: any) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      ))}
    </div>
  )
}