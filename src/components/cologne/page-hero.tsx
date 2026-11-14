import Image from "next/image"

import { Scenery, type SceneryVariant } from "@/components/cologne/scenery"
import { Eyebrow } from "@/components/cologne/section-heading"

/**
 * Compact banner for inner pages. Use it with `<SiteHeader variant="overlay" />`.
 * Pass `image` for a photo, or `scene` for an illustration.
 */
export function PageHero({
  eyebrow,
  title,
  description,
  image,
  scene = "forest",
}: {
  eyebrow?: string
  title: string
  description?: string
  image?: string
  scene?: SceneryVariant
}) {
  return (
    <section className="relative isolate overflow-hidden bg-ink text-white">
      {image ? (
        <Image src={image} alt="" fill priority sizes="100vw" className="-z-20 object-cover" />
      ) : (
        <Scenery variant={scene} className="absolute inset-0 -z-20" />
      )}
      <div className="absolute inset-0 -z-10 bg-ink/60" />
      <div className="mx-auto flex min-h-[360px] max-w-3xl flex-col items-center justify-center gap-4 px-4 pt-28 pb-16 text-center sm:min-h-[420px] sm:px-6">
        {eyebrow ? <Eyebrow tone="inverted">{eyebrow}</Eyebrow> : null}
        <h1 className="font-heading text-4xl font-semibold tracking-tight text-balance sm:text-5xl">
          {title}
        </h1>
        {description ? (
          <p className="max-w-xl text-base leading-relaxed text-white/75">{description}</p>
        ) : null}
      </div>
    </section>
  )
}
