import type { Metadata } from "next"
import { Camera, Gauge, MessageSquareText, ShieldCheck } from "lucide-react"

import { Cta } from "@/components/cologne/cta"
import { FeatureShowcase } from "@/components/cologne/feature-showcase"
import { HowItWorks } from "@/components/cologne/how-it-works"
import { LogoCloud } from "@/components/cologne/logo-cloud"
import { Newsletter } from "@/components/cologne/newsletter"
import { PageHero } from "@/components/cologne/page-hero"
import { SiteFooter } from "@/components/cologne/site-footer"
import { SiteHeader } from "@/components/cologne/site-header"
import { Testimonials } from "@/components/cologne/testimonials"

export const metadata: Metadata = {
  title: "How it works",
  description: "Install Cologne, find a stay, plan the route and split the bill — in four steps.",
}

export default function HowItWorksPage() {
  return (
    <>
      <SiteHeader variant="overlay" />
      <main>
        <PageHero
          eyebrow="How it works"
          title="Plan the whole trip in one app"
          description="From the first idea to the last receipt, Cologne keeps every part of your trip in one place."
          image="/images/hero.jpg"
        />

        <HowItWorks />

        <FeatureShowcase
          className="bg-muted/60"
          eyebrow="Honest reviews"
          title="Reviews from real guests. Beautifully simple."
          screen="reviews"
          features={[
            {
              icon: ShieldCheck,
              title: "Verified stays",
              description: "Only guests who actually stayed can leave a review. No paid placements.",
            },
            {
              icon: Gauge,
              title: "Scores that add up",
              description: "Every review comes with a clear score, so you can compare stays at a glance.",
            },
            {
              icon: Camera,
              title: "Guest photos",
              description: "See the pool, the room and the view the way guests saw them.",
            },
            {
              icon: MessageSquareText,
              title: "Short and useful",
              description: "Reviews are kept short, so you get the gist in seconds.",
            },
          ]}
        />

        <Testimonials className="bg-transparent" />

        <LogoCloud />

        <Cta secondary={{ label: "Read the FAQ", href: "/faq" }} />

        <Newsletter />
      </main>
      <SiteFooter />
    </>
  )
}
