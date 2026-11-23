import { Cta } from "@/components/cologne/cta"
import { FeatureShowcase } from "@/components/cologne/feature-showcase"
import {
  FeatureSplit,
  PhonePair,
  TiltedPhones,
} from "@/components/cologne/feature-split"
import { Faq } from "@/components/cologne/faq"
import { Hero } from "@/components/cologne/hero"
import { HowItWorks } from "@/components/cologne/how-it-works"
import { LogoCloud } from "@/components/cologne/logo-cloud"
import { Newsletter } from "@/components/cologne/newsletter"
import { PressGrid } from "@/components/cologne/press-grid"
import { ScreenGallery } from "@/components/cologne/screen-gallery"
import { SiteFooter } from "@/components/cologne/site-footer"
import { SiteHeader } from "@/components/cologne/site-header"
import { Testimonials } from "@/components/cologne/testimonials"
import { VideoBanner } from "@/components/cologne/video-banner"

export default function HomePage() {
  return (
    <>
      <SiteHeader variant="overlay" />
      <main>
        <Hero image="/images/hero.jpg" />

        <FeatureSplit
          id="features"
          eyebrow="Built for the road"
          title="An app specially designed for travelers"
          description="Cologne keeps stays, routes and shared costs together, so you spend less time planning and more time going places."
          cta={{ label: "How it works", href: "/#how-it-works" }}
          media={<TiltedPhones front="search" back="hotel" />}
        />

        <FeatureSplit
          reverse
          eyebrow="Stays you'll love"
          title="Find the right place anywhere you go"
          description="Hand-picked hotels, apartments and hostels with honest reviews, live prices and the fastest route to get there."
          cta={{ label: "Read more", href: "/press/fastest-route-between-cities" }}
          media={<PhonePair left="details" right="reviews" />}
          className="pt-0 sm:pt-0"
        />

        {/* The nav's "/#…" links scroll to the sections with these ids. */}
        <HowItWorks id="how-it-works" image="/images/how-it-works.jpg" />

        <VideoBanner />

        <FeatureShowcase />

        <LogoCloud />

        <ScreenGallery />

        <Testimonials />

        <Cta image="/images/cta.jpg" />

        <PressGrid id="press" limit={3} />

        <Faq id="faq" className="bg-muted/60" />

        <Newsletter />
      </main>
      <SiteFooter />
    </>
  )
}
