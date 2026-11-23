import Image from "next/image"
import Link from "next/link"
import { ChevronRight } from "lucide-react"

import { siteConfig } from "@/lib/site"
import { AppPhone } from "@/components/cologne/app-screens"
import { AppStoreButton } from "@/components/cologne/app-store-button"
import { AppIcon } from "@/components/cologne/logo"
import { PillButton } from "@/components/cologne/pill-button"
import { Scenery } from "@/components/cologne/scenery"
import { Eyebrow } from "@/components/cologne/section-heading"

/**
 * Full-height hero. Pass `image` for a photo background; without it the
 * block falls back to the night scenery illustration.
 */
export function Hero({
  eyebrow = siteConfig.tagline,
  title = "Travel all around the world and back",
  description = "Stays, routes and shared costs for every trip — planned in one app on your iPhone.",
  image,
  nextSectionId = "features",
}: {
  eyebrow?: string
  title?: string
  description?: string
  image?: string
  nextSectionId?: string
}) {
  return (
    <section className="relative isolate flex min-h-[min(100svh,960px)] flex-col overflow-x-clip bg-ink text-white">
      {image ? (
        <Image
          src={image}
          alt=""
          fill
          priority
          sizes="100vw"
          className="-z-20 object-cover"
        />
      ) : (
        <Scenery variant="night" className="absolute inset-0 -z-20" />
      )}
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-ink/70 via-ink/55 to-ink/85 lg:bg-gradient-to-r lg:from-ink/45 lg:via-ink/65 lg:to-ink/85" />
      {/* Fades the photo into the page so the hero flows into the next section. */}
      <div className="absolute inset-x-0 -bottom-px -z-10 h-72 bg-[linear-gradient(to_bottom,transparent_0%,color-mix(in_oklab,var(--background)_8%,transparent)_30%,color-mix(in_oklab,var(--background)_35%,transparent)_50%,color-mix(in_oklab,var(--background)_75%,transparent)_70%,var(--background)_85%)] sm:h-96" />

      <div className="mx-auto grid w-full max-w-6xl flex-1 items-center gap-12 px-4 pt-28 pb-12 sm:px-6 lg:grid-cols-2 lg:pt-24">
        <div className="relative hidden h-[540px] lg:block" aria-hidden="true">
          {/* Two phones hinged at a shared spine open like a book's covers. */}
          <AppPhone
            screen="welcome"
            hinge="right"
            tilt={24}
            tiltX={8}
            delay={150}
            className="absolute top-10 left-2 w-60"
          />
          <AppPhone
            screen="browse"
            frame="white"
            hinge="left"
            tilt={-24}
            tiltX={8}
            delay={300}
            className="absolute top-0 left-56 w-60"
          />
        </div>

        <div className="flex flex-col items-start gap-6 lg:pl-6">
          <AppIcon className="size-16 sm:size-[72px]" />
          <Eyebrow tone="inverted">{eyebrow}</Eyebrow>
          <h1 className="font-heading text-4xl leading-[1.1] font-semibold tracking-tight text-balance sm:text-5xl lg:text-[56px]">
            {title}
          </h1>
          <p className="max-w-md text-base leading-relaxed text-white/75">{description}</p>
          <div className="flex flex-wrap gap-3 pt-2">
            <AppStoreButton tone="light" />
            <PillButton asChild tone="glass">
              <Link href="/#how-it-works">
                How it works
                <ChevronRight aria-hidden="true" />
              </Link>
            </PillButton>
          </div>
          <p className="text-xs text-white/60">
            Free on {siteConfig.platform} · Requires {siteConfig.minimumOs} or later
          </p>
        </div>
      </div>

      {/* Scroll cue: a circle hanging from a line as long as the circle is tall. */}
      <a
        href={`#${nextSectionId}`}
        className="group mx-auto flex flex-col items-center gap-3 pt-4 text-[11px] font-medium tracking-[0.2em] text-white/70 uppercase transition-colors hover:text-white"
      >
        <span
          aria-hidden="true"
          className="relative size-8 rounded-full border border-white/40 transition-colors group-hover:border-white/70"
        >
          <span className="absolute bottom-1/2 left-1/2 h-8 w-px -translate-x-1/2 bg-white/40 transition-colors group-hover:bg-white/70" />
        </span>
        Scroll to explore
      </a>
      {/* Keeps the cue above the light part of the fade so the white text stays readable. */}
      <div aria-hidden="true" className="h-44 sm:h-60" />
    </section>
  )
}
