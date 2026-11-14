import { Play } from "lucide-react"

import { siteConfig } from "@/lib/site"
import { Scenery, type SceneryVariant } from "@/components/cologne/scenery"

/** Wide banner with a play button that opens the promo video. */
export function VideoBanner({
  label = "Watch the promo",
  caption = "90 seconds from idea to boarding pass",
  href = siteConfig.promoVideoUrl,
  scene = "dusk",
}: {
  label?: string
  caption?: string
  href?: string
  scene?: SceneryVariant
}) {
  return (
    <section className="px-4 sm:px-6">
      <div className="relative mx-auto max-w-6xl overflow-hidden rounded-3xl shadow-soft">
        <Scenery variant={scene} className="aspect-[4/3] w-full sm:aspect-[16/7]" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-ink/20 to-transparent" />
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className="group absolute inset-0 flex flex-col items-center justify-center gap-4 text-white outline-none"
        >
          <span className="flex size-20 items-center justify-center rounded-full bg-white text-brand-deep shadow-float transition-transform group-hover:scale-105 group-focus-visible:ring-4 group-focus-visible:ring-brand sm:size-24">
            <Play className="ml-1 size-7 fill-current" aria-hidden="true" />
          </span>
          <span className="text-center">
            <span className="block text-lg font-semibold">{label}</span>
            <span className="mt-1 block text-sm text-white/75">{caption}</span>
          </span>
        </a>
      </div>
    </section>
  )
}
