/**
 * Site configuration
 * ---------------------------------------------------------------------------
 * The single place to rebrand the template. Everything shared across pages
 * (name, navigation, App Store link, contact details, socials) lives here.
 * Section-specific copy (features, FAQs, press posts…) lives as default props
 * on each block in `src/components/cologne`, and pages can override it.
 */

export type NavItem = {
  title: string
  href: string
}

export const siteConfig = {
  name: "Cologne",
  tagline: "Fast. Easy. Simple.",
  description:
    "Cologne is the iPhone app for travelers: find the right stay, plan the shortest route and split every bill — all in one place.",
  /** Production URL, used for metadata and Open Graph tags. */
  url: "https://example.com",

  /** Cologne is iOS-only. Point this at your App Store listing. */
  appStoreUrl: "https://apps.apple.com/",
  platform: "iPhone",
  minimumOs: "iOS 17",

  /** Link opened by the play button in the video banner. */
  promoVideoUrl: "https://www.youtube.com/",

  /**
   * Main navigation. `/#id` links scroll to that section of the landing page
   * (from any page); plain paths, like Contact, open their own page.
   */
  nav: [
    { title: "Explore", href: "/" },
    { title: "How it works", href: "/#how-it-works" },
    { title: "The Press", href: "/#press" },
    { title: "FAQ & Support", href: "/#faq" },
    { title: "Contact", href: "/contact" },
  ] satisfies NavItem[],

  legal: [
    { title: "Privacy Policy", href: "/privacy" },
    { title: "Terms & Conditions", href: "/terms" },
  ] satisfies NavItem[],

  contact: {
    phone: "+1 (555) 014-2290",
    email: "hello@example.com",
    address: ["Example Street 1", "50667 Cologne, Germany"],
  },

  /** Studio credited in the footer ("Made with love by …"). */
  madeBy: "Mesbah Lab",

  socials: {
    x: "https://x.com/",
    instagram: "https://instagram.com/",
    facebook: "https://facebook.com/",
  },
}

export type SiteConfig = typeof siteConfig
