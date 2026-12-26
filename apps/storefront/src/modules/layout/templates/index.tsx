import React from "react"

import Footer from "@/modules/layout/templates/footer"
import { NavigationHeader } from "@/modules/layout/templates/nav"

const Layout: React.FC<{
  children: React.ReactNode
}> = ({ children }) => {
  return (
    <div className="min-h-screen flex flex-col bg-tantu-cream-50">
      <NavigationHeader />
      <main className="relative flex-1">{children}</main>
      <Footer />
    </div>
  )
}

export default Layout
