import type { Metadata } from "next"

import { LegalPage } from "@/components/cologne/legal-page"

export const metadata: Metadata = { title: "Terms & Conditions" }

// Placeholder copy. Replace with your own terms before launch.
export default function TermsPage() {
  return (
    <LegalPage
      title="Terms & Conditions"
      updated="2026-11-01"
      sections={[
        {
          heading: "Placeholder",
          body: "This page is part of the Cologne template. Replace this text with the terms that govern your app and website.",
        },
        {
          heading: "What to cover",
          body: "Typically: who may use the service, account rules, payments and refunds, bookings made through third parties, liability, and how disputes are handled.",
        },
      ]}
    />
  )
}
