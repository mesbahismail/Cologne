import Image from "next/image"
import Link from "next/link"
import { ChevronRight } from "lucide-react"

import { cn } from "@/lib/utils"
import { AppStoreButton } from "@/components/cologne/app-store-button"
import { PillButton } from "@/components/cologne/pill-button"
import { Scenery, type SceneryVariant } from "@/components/cologne/scenery"
import { SectionHeading } from "@/components/cologne/section-heading"

/**
 * Full-bleed download banner. Pass `image` for a photo background, washed in
 * the page color and faded into its neighbours like `HowItWorks`; without it
 * the block falls back to the `scene` illustration with white text.
 * Pass `secondary` to add a second button next to the App Store one.
 */
export function Cta({
  eyebrow = "Fast. Easy. Smart.",
  title = "Find the shortest way to nirvana — just with your app.",
  description = "Download Cologne for iPhone and plan your next trip in minutes.",
  secondary = null,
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
    <section
      className={cn(
        "relative isolate overflow-hidden",
        image ? "text-foreground" : "bg-ink text-white"
      )}
    >
      {image ? (
        <>
          <Image src={image} alt="" fill sizes="100vw" className="-z-20 object-cover" />
          {/* Same wash as HowItWorks: the photo takes the page color and fades
              out at the top and bottom edges into the neighbouring sections. */}
          <div className="absolute inset-0 -z-10 bg-background/45 dark:bg-background/60" />
          <div className="absolute inset-0 -z-10 bg-[linear-gradient(to_bottom,var(--background),transparent_22%,transparent_78%,var(--background))]" />
          {/* Soft glow behind the copy so it reads over the darker parts. */}
          <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_65%_50%_at_center,color-mix(in_oklab,var(--background)_70%,transparent),transparent)]" />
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
          tone={image ? "default" : "inverted"}
          eyebrow={eyebrow}
          title={title}
          description={description}
          rule={false}
        />
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          <AppStoreButton tone={image ? "solid" : "light"} />
          {secondary ? (
            <PillButton asChild tone={image ? "outline" : "glass"}>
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
