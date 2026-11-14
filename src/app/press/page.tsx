import type { Metadata } from "next"

import { Newsletter } from "@/components/cologne/newsletter"
import { PressGrid } from "@/components/cologne/press-grid"
import { SiteFooter } from "@/components/cologne/site-footer"
import { SiteHeader } from "@/components/cologne/site-header"

export const metadata: Metadata = {
  title: "The Press",
  description: "News, stories and travel ideas from the Cologne team.",
}

export default function PressPage() {
  return (
    <>
      <SiteHeader />
      <main>
        <PressGrid
          headingAs="h1"
          description="News, stories and travel ideas from the Cologne team."
          showAllLink={false}
          className="pt-12 sm:pt-16"
        />
        <Newsletter />
      </main>
      <SiteFooter />
    </>
  )
}
