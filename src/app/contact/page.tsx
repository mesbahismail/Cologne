import type { Metadata } from "next"

import { ContactForm } from "@/components/cologne/contact-form"
import { Newsletter } from "@/components/cologne/newsletter"
import { SiteFooter } from "@/components/cologne/site-footer"
import { SiteHeader } from "@/components/cologne/site-header"

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch with the Cologne team.",
}

export default function ContactPage() {
  return (
    <>
      <SiteHeader />
      <main>
        <ContactForm className="pt-12 sm:pt-16" />
        <Newsletter />
      </main>
      <SiteFooter />
    </>
  )
}
