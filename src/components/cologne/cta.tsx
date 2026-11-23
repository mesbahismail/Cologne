import Image from "next/image"
import Link from "next/link"
import { ChevronRight } from "lucide-react"

import { AppStoreButton } from "@/components/cologne/app-store-button"
import { PillButton } from "@/components/cologne/pill-button"
import { Scenery, type SceneryVariant } from "@/components/cologne/scenery"
import { SectionHeading } from "@/components/cologne/section-heading"

/**
 * Full-bleed download banner. Pass `image` for a photo background; without it
 * the block falls back to the `scene` illustration.
 */
export function Cta({
  eyebrow = "Fast. Easy. Smart.",
  title = "Find the shortest way to nirvana — just with your app.",
  description = "Download Cologne for iPhone and plan your next trip in minutes.",
  secondary = { label: "See how it works", href: "/#how-it-works" },
  image,
  scene = "night",
}: {
  eyebrow?: string
  title?: string
  description?: string
  secondary?: { label: string; href: string } | null
  image?: string
  scene?: SceneryVariant
}) {
  return (
    <section className="relative isolate overflow-hidden bg-ink text-white">
      {image ? (
        <>
          <Image src={image} alt="" fill sizes="100vw" className="-z-20 object-cover" />
          {/* A light tint keeps the photo visible; the soft patch behind the copy
              keeps white text readable over bright fog. */}
          <div className="absolute inset-0 -z-10 bg-gradient-to-b from-ink/45 via-ink/25 to-ink/50" />
          <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_55%_60%_at_center,color-mix(in_oklab,var(--color-ink)_60%,transparent),transparent)]" />
        </>
      ) : (
        <>
          <Scenery variant={scene} className="absolute inset-0 -z-20" />
          <div className="absolute inset-0 -z-10 bg-ink/20" />
        </>
      )}
      <div className="mx-auto max-w-3xl px-4 py-24 sm:px-6 sm:py-32">
        <SectionHeading
          align="center"
          tone="inverted"
          eyebrow={eyebrow}
          title={title}
          description={description}
          rule={false}
        />
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          <AppStoreButton tone="light" />
          {secondary ? (
            <PillButton asChild tone="glass">
              <Link href={secondary.href}>
                {secondary.label}
                <ChevronRight aria-hidden="true" />
              </Link>
            </PillButton>
          ) : null}
        </div>
      </div>
    </section>
  )
}
