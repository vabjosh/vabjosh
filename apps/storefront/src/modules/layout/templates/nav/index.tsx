import { SEARCH_PRICE_CURRENCIES } from "@/lib/search-client"
import LocalizedClientLink from "@/modules/common/components/localized-client-link"
import AnnouncementBar from "@/modules/layout/components/announcement-bar"
import { MegaMenuWrapper } from "@/modules/layout/components/mega-menu"
import NavSessionActions from "@/modules/layout/components/nav-session-actions"
import Search from "@/modules/layout/components/search"
import SkeletonMegaMenu from "@/modules/skeletons/components/skeleton-mega-menu"
import { Suspense } from "react"

export async function NavigationHeader({
  currencyCode = SEARCH_PRICE_CURRENCIES[0],
}: {
  currencyCode?: string
}) {
  return (
    <div className="sticky top-0 inset-x-0 z-50">
      <AnnouncementBar />
      {/* Decorative top border */}
      <div className="tantu-border-pattern" />
      <header className="bg-white border-b border-tantu-cream-400">
        {/* Main nav row */}
        <div className="content-container flex items-center justify-between py-2.5 sm:py-3">
          {/* Logo */}
          <LocalizedClientLink
            href="/"
            className="flex items-center gap-2 shrink-0"
          >
            <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-tantu-purple-700 flex items-center justify-center">
              <span className="text-tantu-gold-400 font-serif text-sm sm:text-lg font-bold">
                T
              </span>
            </div>
            <div className="flex flex-col leading-tight">
              <span className="text-tantu-purple-700 font-semibold text-sm sm:text-lg tracking-wide">
                TANTU
              </span>
              <span className="text-tantu-gold-600 text-[8px] sm:text-[10px] tracking-[0.2em] font-medium hidden xsmall:block">
                तन्तु · BY LADACHI SILK
              </span>
            </div>
          </LocalizedClientLink>

          {/* Search bar — desktop */}
          <div className="hidden small:flex flex-1 max-w-md mx-8">
            <Search currencyCode={currencyCode} />
          </div>

          {/* Actions */}
          <div className="flex items-center gap-3 sm:gap-4">
            {/* Mobile search */}
            <div className="small:hidden">
              <Search currencyCode={currencyCode} />
            </div>
            <NavSessionActions />
          </div>
        </div>

        {/* Category nav row — desktop */}
        <nav className="hidden small:block border-t border-tantu-cream-300 bg-tantu-cream-50">
          <div className="content-container">
            <ul className="flex items-center justify-center gap-1">
              <li>
                <Suspense fallback={<SkeletonMegaMenu />}>
                  <MegaMenuWrapper />
                </Suspense>
              </li>
            </ul>
          </div>
        </nav>
      </header>
    </div>
  )
}
