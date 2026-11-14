import type { Metadata } from "next"

import { LegalPage } from "@/components/cologne/legal-page"

export const metadata: Metadata = { title: "Privacy Policy" }

// Placeholder copy. Replace with your own privacy policy before launch.
export default function PrivacyPage() {
  return (
    <LegalPage
      title="Privacy Policy"
      updated="2026-11-01"
      sections={[
        {
          heading: "Placeholder",
          body: "This page is part of the Cologne template. Replace this text with your own privacy policy, written for your company, your app and the regions you operate in.",
        },
        {
          heading: "What to cover",
          body: "Typically: what data the app and website collect, why, how long it is kept, who it is shared with, and how people can access or delete their data.",
        },
        {
          heading: "App Store privacy details",
          body: "Make sure this policy matches the privacy details you declare in App Store Connect for your iPhone app.",
        },
      ]}
    />
  )
}
