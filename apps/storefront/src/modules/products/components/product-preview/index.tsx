import { getProductPrice } from "@/lib/util/get-product-price"
import { HttpTypes } from "@medusajs/types"
import { Text, clx } from "@medusajs/ui"
import LocalizedClientLink from "@/modules/common/components/localized-client-link"
import Thumbnail from "../thumbnail"
import PreviewAddToCart from "./preview-add-to-cart"
import PreviewPrice from "./price"

export default async function ProductPreview({
  product,
  isFeatured,
  region,
}: {
  product: HttpTypes.StoreProduct
  isFeatured?: boolean
  region: HttpTypes.StoreRegion
}) {
  if (!product) {
    return null
  }

  const { cheapestPrice } = getProductPrice({
    product,
  })

  const inventoryQuantity = product.variants?.reduce((acc, variant) => {
    return acc + (variant?.inventory_quantity || 0)
  }, 0)

  return (
    <LocalizedClientLink href={`/products/${product.handle}`} className="group">
      <div
        data-testid="product-wrapper"
        className="flex flex-col bg-white rounded-lg overflow-hidden border border-tantu-cream-400 hover:border-tantu-purple-300 hover:shadow-lg transition-all duration-300"
      >
        {/* Image */}
        <div className="relative aspect-[3/4] w-full overflow-hidden bg-tantu-cream-100">
          <Thumbnail
            thumbnail={product.thumbnail}
            images={product.images}
            alt={product.title}
            size="square"
            isFeatured={isFeatured}
          />
          {/* Wishlist button */}
          <button
            className="absolute top-2 right-2 w-8 h-8 rounded-full bg-white/80 backdrop-blur-sm flex items-center justify-center hover:bg-white transition-colors shadow-sm"
            aria-label="Add to wishlist"
            onClick={(e) => e.preventDefault()}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-tantu-purple-600">
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
            </svg>
          </button>
          {/* Stock badge */}
          {inventoryQuantity !== undefined && inventoryQuantity <= 5 && inventoryQuantity > 0 && (
            <div className="absolute top-2 left-2 bg-tantu-maroon-500 text-white text-[10px] px-2 py-0.5 rounded-sm font-medium">
              Only {inventoryQuantity} left
            </div>
          )}
        </div>

        {/* Details */}
        <div className="p-3 sm:p-4 flex flex-col gap-1.5">
          <Text
            className="text-tantu-purple-800 font-medium text-sm leading-snug line-clamp-2 group-hover:text-tantu-purple-600 transition-colors"
            data-testid="product-title"
          >
            {product.title}
          </Text>

          <div className="flex items-center justify-between mt-1">
            <div className="flex flex-col">
              {cheapestPrice && <PreviewPrice price={cheapestPrice} />}
              <Text className="text-tantu-purple-300 text-[10px]">Incl. GST</Text>
            </div>
            <PreviewAddToCart product={product} region={region} />
          </div>

          {/* Stock indicator */}
          <div className="flex items-center gap-1.5 mt-1">
            <span
              className={clx("w-1.5 h-1.5 rounded-full", {
                "bg-green-500": inventoryQuantity && inventoryQuantity > 50,
                "bg-orange-500":
                  inventoryQuantity &&
                  inventoryQuantity <= 50 &&
                  inventoryQuantity > 0,
                "bg-red-500": inventoryQuantity === 0,
              })}
            />
            <Text className="text-neutral-500 text-[10px]">
              {inventoryQuantity && inventoryQuantity > 50
                ? "In Stock"
                : inventoryQuantity && inventoryQuantity > 0
                  ? `${inventoryQuantity} left`
                  : "Out of Stock"}
            </Text>
          </div>
        </div>
      </div>
    </LocalizedClientLink>
  )
}
