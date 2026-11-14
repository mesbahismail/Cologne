import Link from "next/link"
import { ChevronRight } from "lucide-react"

import { AppStoreButton } from "@/components/cologne/app-store-button"
import { PillButton } from "@/components/cologne/pill-button"
import { Scenery, type SceneryVariant } from "@/components/cologne/scenery"
import { SectionHeading } from "@/components/cologne/section-heading"

/** Full-bleed download banner over the night-sky scenery. */
export function Cta({
  eyebrow = "Fast. Easy. Smart.",
  title = "Find the shortest way to nirvana — just with your app.",
  description = "Download Cologne for iPhone and plan your next trip in minutes.",
  secondary = { label: "See how it works", href: "/how-it-works" },
  scene = "night",
}: {
  eyebrow?: string
  title?: string
  description?: string
  secondary?: { label: string; href: string } | null
  scene?: SceneryVariant
}) {
  return (
    <section className="relative isolate overflow-hidden bg-ink text-white">
      <Scenery variant={scene} className="absolute inset-0 -z-10" />
      <div className="absolute inset-0 -z-10 bg-ink/20" />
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
