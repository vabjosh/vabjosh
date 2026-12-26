import { listCategories } from "@/lib/data/categories"
import { listCollections } from "@/lib/data/collections"
import { Text, clx } from "@medusajs/ui"
import LocalizedClientLink from "@/modules/common/components/localized-client-link"

export default async function Footer() {
  let collections: any[] = []
  let product_categories: any[] = []

  try {
    const [collectionsResult, categoriesResult] = await Promise.all([
      listCollections({
        offset: "0",
        limit: "6",
        fields: "id,handle,title",
      }),
      listCategories({
        offset: 0,
        limit: 6,
        fields:
          "id,name,handle,parent_category_id,category_children.id,category_children.name,category_children.handle",
      }),
    ])
    collections = collectionsResult.collections || []
    product_categories = categoriesResult || []
  } catch {
    // Backend unreachable — show footer without dynamic links
  }

  return (
    <footer className="bg-tantu-purple-900 text-white w-full">
      {/* Decorative top border */}
      <div className="tantu-border-pattern" />

      <div className="content-container">
        {/* Main footer content */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 py-12 sm:py-16">
          {/* Brand */}
          <div className="sm:col-span-2 md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 rounded-full bg-tantu-gold-400 flex items-center justify-center">
                <span className="text-tantu-purple-900 font-serif text-lg font-bold">T</span>
              </div>
              <div>
                <div className="font-semibold text-lg tracking-wide">TANTU</div>
                <div className="text-tantu-gold-400 text-[9px] tracking-[0.2em]">तन्तु · BY LADACHI SILK</div>
              </div>
            </div>
            <p className="text-tantu-purple-200 text-sm leading-relaxed mb-4 max-w-xs">
              Celebrating India&apos;s textile heritage. Authentic handloom sarees and fabrics from master weavers.
            </p>
            <div className="flex gap-3 text-tantu-purple-300">
              <span className="text-xs">Banarasi</span>
              <span className="text-tantu-gold-600">·</span>
              <span className="text-xs">Kanjeevaram</span>
              <span className="text-tantu-gold-600">·</span>
              <span className="text-xs">Paithani</span>
              <span className="text-tantu-gold-600">·</span>
              <span className="text-xs">Chanderi</span>
            </div>
          </div>

          {/* Categories */}
          {product_categories && product_categories.length > 0 && (
            <div>
              <h3 className="text-tantu-gold-400 text-xs uppercase tracking-[0.15em] font-semibold mb-4">
                Categories
              </h3>
              <ul className="space-y-2.5" data-testid="footer-categories">
                {product_categories.slice(0, 6).map((c) => {
                  if (c.parent_category_id) return null
                  return (
                    <li key={c.id}>
                      <LocalizedClientLink
                        className="text-tantu-purple-200 hover:text-tantu-gold-400 text-sm transition-colors"
                        href={`/categories/${c.handle}`}
                        data-testid="category-link"
                      >
                        {c.name}
                      </LocalizedClientLink>
                    </li>
                  )
                })}
              </ul>
            </div>
          )}

          {/* Collections */}
          {collections && collections.length > 0 && (
            <div>
              <h3 className="text-tantu-gold-400 text-xs uppercase tracking-[0.15em] font-semibold mb-4">
                Collections
              </h3>
              <ul className="space-y-2.5">
                {collections.slice(0, 6).map((c) => (
                  <li key={c.id}>
                    <LocalizedClientLink
                      className="text-tantu-purple-200 hover:text-tantu-gold-400 text-sm transition-colors"
                      href={`/collections/${c.handle}`}
                    >
                      {c.title}
                    </LocalizedClientLink>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Help */}
          <div>
            <h3 className="text-tantu-gold-400 text-xs uppercase tracking-[0.15em] font-semibold mb-4">
              Help & Support
            </h3>
            <ul className="space-y-2.5">
              {[
                { label: "Shipping Info", href: "/shipping" },
                { label: "Returns & Exchange", href: "/returns" },
                { label: "Terms of Service", href: "/terms" },
                { label: "Privacy Policy", href: "/privacy" },
                { label: "Contact Us", href: "/contact" },
              ].map((link) => (
                <li key={link.href}>
                  <LocalizedClientLink
                    className="text-tantu-purple-200 hover:text-tantu-gold-400 text-sm transition-colors"
                    href={link.href}
                  >
                    {link.label}
                  </LocalizedClientLink>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-tantu-purple-700 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <Text className="text-tantu-purple-300 text-xs">
            &copy; {new Date().getFullYear()} Tantu by Ladachi Silk. All rights reserved.
          </Text>
          <div className="flex items-center gap-4 text-tantu-purple-400 text-xs">
            <span>UPI</span>
            <span>·</span>
            <span>Cards</span>
            <span>·</span>
            <span>Net Banking</span>
            <span>·</span>
            <span>COD</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
