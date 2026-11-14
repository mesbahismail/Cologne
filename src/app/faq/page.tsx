import type { Metadata } from "next"

import { Faq } from "@/components/cologne/faq"
import { Newsletter } from "@/components/cologne/newsletter"
import { SiteFooter } from "@/components/cologne/site-footer"
import { SiteHeader } from "@/components/cologne/site-header"

export const metadata: Metadata = {
  title: "FAQ & Support",
  description: "Answers to common questions about the Cologne iPhone app.",
}

export default function FaqPage() {
  return (
    <>
      <SiteHeader />
      <main>
        <Faq headingAs="h1" className="pt-12 sm:pt-16" />
        <Newsletter />
      </main>
      <SiteFooter />
    </>
  )
}
