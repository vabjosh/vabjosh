import { getBaseURL } from "@/lib/util/env"
import { Toaster } from "@medusajs/ui"
import { Analytics } from "@vercel/analytics/next"
import { Noto_Sans, Noto_Sans_Devanagari } from "next/font/google"
import { Metadata } from "next"
import "@/styles/globals.css"

const notoSans = Noto_Sans({
  subsets: ["latin", "latin-ext"],
  display: "swap",
  variable: "--font-noto-sans",
})

const notoSansDevanagari = Noto_Sans_Devanagari({
  subsets: ["devanagari"],
  display: "swap",
  variable: "--font-noto-sans-devanagari",
})

export const metadata: Metadata = {
  metadataBase: new URL(getBaseURL()),
  title: {
    default: "Tantu by Ladachi Silk — Indian Handloom Sarees & Textiles",
    template: "%s | Tantu by Ladachi Silk",
  },
  description:
    "Shop authentic Indian handloom sarees, silk fabrics & textiles. Banarasi, Kanjeevaram, Chanderi, Paithani from master weavers. Free shipping above ₹2,999.",
  robots: { index: true, follow: true },
}

export default function RootLayout(props: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      data-mode="light"
      className={`${notoSans.variable} ${notoSansDevanagari.variable}`}
    >
      <head>
        <link rel="ucp" href="/.well-known/ucp" />
      </head>
      <body>
        <main className="relative">{props.children}</main>
        <Toaster className="z-[99999]" position="bottom-left" />
        <Analytics />
      </body>
    </html>
  )
}
