import { listRegions } from "@/lib/data/regions"
import { toJsonLd } from "@/lib/util/product-structured-data"
import { getSiteOrigin, listCountryCodes, STORE_NAME } from "@/lib/util/site"
import { buildRegionsReturnPolicies } from "@/lib/util/store-policies"
import FeaturedProducts from "@/modules/home/components/featured-products"
import Hero from "@/modules/home/components/hero"
import SkeletonFeaturedProducts from "@/modules/skeletons/templates/skeleton-featured-products"
import { Metadata } from "next"
import { Suspense } from "react"

export const dynamic = "force-dynamic"

export async function generateMetadata(props: {
  params: Promise<{ countryCode: string }>
}): Promise<Metadata> {
  const { countryCode } = await props.params
  const origin = await getSiteOrigin()

  let alternates: Metadata["alternates"] = { canonical: `${origin}/${countryCode}` }
  try {
    const regions = await listRegions()
    alternates = {
      canonical: `${origin}/${countryCode}`,
      languages: {
        ...Object.fromEntries(
          listCountryCodes(regions).map((code) => [
            `en-${code.toUpperCase()}`,
            `${origin}/${code}`,
          ])
        ),
        "x-default": origin,
      },
    }
  } catch {
    // Backend unreachable — use minimal alternates
  }

  return {
    title: "Tantu by Ladachi Silk — Authentic Indian Handloom Sarees & Textiles",
    description:
      "Shop authentic handloom sarees, silk fabrics & Indian textiles. Banarasi, Kanjeevaram, Chanderi, Paithani sarees from master weavers. Free shipping above ₹2,999.",
    keywords: ["Indian sarees", "handloom sarees", "silk sarees", "Banarasi", "Kanjeevaram", "Paithani", "Chanderi", "Indian textiles", "buy sarees online"],
    openGraph: {
      title: "Tantu by Ladachi Silk — The Art of Indian Textiles",
      description: "Authentic handloom sarees and fabrics woven with centuries of tradition.",
      type: "website",
    },
    alternates,
  }
}

export default async function Home(props: {
  params: Promise<{ countryCode: string }>
}) {
  const { countryCode } = await (await props).params

  const origin = await getSiteOrigin()
  const homeUrl = `${origin}/${countryCode}`

  let returnPolicies: ReturnType<typeof buildRegionsReturnPolicies> = []
  try {
    const regions = await listRegions()
    returnPolicies = buildRegionsReturnPolicies(regions)
  } catch {
    // Backend unreachable — skip return policies in structured data
  }

  const structuredData = [
    {
      "@context": "https://schema.org",
      "@type": "Organization",
      name: STORE_NAME,
      url: origin,
      ...(returnPolicies.length
        ? { hasMerchantReturnPolicy: returnPolicies }
        : {}),
    },
    {
      "@context": "https://schema.org",
      "@type": "WebSite",
      name: STORE_NAME,
      url: homeUrl,
      potentialAction: {
        "@type": "SearchAction",
        target: {
          "@type": "EntryPoint",
          urlTemplate: `${homeUrl}/search?q={search_term_string}`,
        },
        "query-input": "required name=search_term_string",
      },
    },
  ]

  return (
    <div className="flex flex-col">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: toJsonLd(structuredData) }}
      />
      <Hero />
      <Suspense fallback={<SkeletonFeaturedProducts />}>
        <FeaturedProducts countryCode={countryCode} />
      </Suspense>
    </div>
  )
}
