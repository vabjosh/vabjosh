import { getProductsById } from "@/lib/data/products"
import { HttpTypes } from "@medusajs/types"

import InteractiveLink from "@/modules/common/components/interactive-link"
import ProductPreview from "@/modules/products/components/product-preview"

export default async function ProductRail({
  collection,
  region,
}: {
  collection: HttpTypes.StoreCollection
  region: HttpTypes.StoreRegion
}) {
  const { products } = collection

  if (!products) {
    return null
  }

  const productsWithPrices = await getProductsById({
    ids: products.map((p) => p.id!),
    regionId: region.id,
  })

  return (
    <section className="content-container py-8 sm:py-12">
      {/* Section header */}
      <div className="flex items-center justify-between mb-6 sm:mb-8">
        <div className="flex items-center gap-3">
          <span className="block w-8 h-px bg-tantu-gold-400" />
          <h2 className="text-tantu-purple-800 font-serif text-lg sm:text-xl font-medium">
            {collection.title}
          </h2>
          <span className="block w-8 h-px bg-tantu-gold-400" />
        </div>
        <InteractiveLink href={`/collections/${collection.handle}`}>
          View All →
        </InteractiveLink>
      </div>
      <ul className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 sm:gap-4">
        {productsWithPrices &&
          productsWithPrices.map((product) => (
            <li key={product.id}>
              <ProductPreview product={product} region={region} isFeatured />
            </li>
          ))}
      </ul>
    </section>
  )
}
