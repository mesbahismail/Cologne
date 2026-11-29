import Image from "next/image"
import { Play } from "lucide-react"

import { siteConfig } from "@/lib/site"
import { AppPhone, type ScreenName } from "@/components/cologne/app-screens"

/**
 * Wide video placeholder: a black panel with a phone
 * on each side, 20% taller than the panel, and a play button that opens the
 * promo video. Pass `image` for a faded photo behind it, e.g. a video still.
 */
export function VideoBanner({
  label = "Watch the promo",
  caption = "90 seconds from idea to boarding pass",
  href = siteConfig.promoVideoUrl,
  left = "browse",
  right = "hotel",
  image,
}: {
  label?: string
  caption?: string
  href?: string
  left?: ScreenName
  right?: ScreenName
  /** Background photo, shown at low opacity over the black panel. */
  image?: string
}) {
  return (
    // Top padding keeps the phones, which reach 10% above the panel, clear of
    // the section before.
    <section className="px-4 pt-16 sm:px-6 sm:pt-28">
      <div className="relative mx-auto aspect-[4/3] max-w-6xl rounded-3xl border border-white/10 bg-black shadow-soft sm:aspect-[16/7]">
        {image ? (
          // Clipped to the panel's corners here, not on the panel, so the
          // phones can still break out of it.
          <div aria-hidden="true" className="absolute inset-0 overflow-hidden rounded-3xl">
            <Image
              src={image}
              alt=""
              fill
              sizes="(min-width: 1152px) 1152px, 100vw"
              className="object-cover opacity-35"
            />
          </div>
        ) : null}
        {/* Soft brand glow behind the play button. */}
        <div
          aria-hidden="true"
          className="absolute inset-0 rounded-3xl bg-[radial-gradient(45%_60%_at_50%_45%,color-mix(in_oklab,var(--brand)_16%,transparent),transparent)]"
        />

        {/* Phones are 20% taller than the panel and break out of it at the top
            and bottom. Hidden on small screens, where they'd cover the button. */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 hidden sm:block">
          <div className="absolute top-1/2 left-[6%] h-[120%] -translate-y-1/2">
            <AppPhone screen={left} frame="white" hinge="right" tilt={22} tiltX={8} className="h-full w-auto" />
          </div>
          <div className="absolute top-1/2 right-[6%] h-[120%] -translate-y-1/2">
            <AppPhone screen={right} hinge="left" tilt={-22} tiltX={8} delay={150} className="h-full w-auto" />
          </div>
        </div>

        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className="group absolute inset-0 z-10 flex flex-col items-center justify-center gap-4 text-white outline-none"
        >
          <span className="flex size-16 items-center justify-center rounded-full bg-brand text-white shadow-float transition-transform group-hover:scale-105 group-focus-visible:ring-4 group-focus-visible:ring-brand/40 sm:size-24">
            <Play className="ml-1 size-6 fill-current sm:size-7" aria-hidden="true" />
          </span>
          <span className="max-w-[12rem] text-center sm:max-w-none">
            <span className="block text-base font-semibold sm:text-lg">{label}</span>
            <span className="mt-1 block text-sm text-white/70">{caption}</span>
          </span>
        </a>
      </div>
    </section>
  )
}
