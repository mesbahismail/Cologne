import {
  MapPin,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
  type LucideIcon,
} from "lucide-react"

import { cn } from "@/lib/utils"
import { AppPhone, type ScreenName } from "@/components/cologne/app-screens"
import { SectionHeading } from "@/components/cologne/section-heading"

export type ShowcaseFeature = {
  icon: LucideIcon
  title: string
  description: string
}

const defaultFeatures: ShowcaseFeature[] = [
  {
    icon: SlidersHorizontal,
    title: "Smart filters",
    description:
      "Narrow thousands of stays down to the few that fit your dates, budget and style.",
  },
  {
    icon: ShieldCheck,
    title: "Verified reviews",
    description:
      "Every rating comes from a guest who actually stayed there. No paid placements.",
  },
  {
    icon: Sparkles,
    title: "Picks for you",
    description:
      "Cologne learns what you like and brings the places you'll want to book to the top.",
  },
  {
    icon: MapPin,
    title: "Easy navigation",
    description:
      "See every stay on the map, with walking times to the things you came to see.",
  },
]

/**
 * A phone in the middle with four features around it
 * (two on each side on desktop, stacked on mobile).
 */
export function FeatureShowcase({
  id,
  eyebrow = "Smart hotel search",
  title = "Hotel browsing is now not just easier, but more fun.",
  description,
  screen = "filters",
  features = defaultFeatures,
  className,
}: {
  id?: string
  eyebrow?: string
  title?: string
  description?: string
  screen?: ScreenName
  features?: ShowcaseFeature[]
  className?: string
}) {
  const left = features.slice(0, 2)
  const right = features.slice(2, 4)

  return (
    <section id={id} className={cn("scroll-mt-20 py-20 sm:py-28", className)}>
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          align="center"
          eyebrow={eyebrow}
          title={title}
          description={description}
        />

        <div className="mt-16 grid items-center gap-12 lg:grid-cols-[1fr_auto_1fr] lg:gap-10">
          <div className="flex justify-center lg:order-2">
            <AppPhone screen={screen} frame="white" tilt={-20} tiltX={6} className="w-56 sm:w-64" />
          </div>
          <ul className="grid gap-10 sm:grid-cols-2 lg:order-1 lg:grid-cols-1 lg:gap-16">
            {left.map((feature) => (
              <FeatureItem key={feature.title} feature={feature} side="left" />
            ))}
          </ul>
          <ul className="grid gap-10 sm:grid-cols-2 lg:order-3 lg:grid-cols-1 lg:gap-16">
            {right.map((feature) => (
              <FeatureItem key={feature.title} feature={feature} side="right" />
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}

function FeatureItem({
  feature,
  side,
}: {
  feature: ShowcaseFeature
  side: "left" | "right"
}) {
  const Icon = feature.icon
  return (
    <li
      className={cn(
        "flex gap-4",
        side === "left" && "lg:flex-row-reverse lg:text-right"
      )}
    >
      <span className="flex size-12 shrink-0 items-center justify-center rounded-full bg-card text-primary shadow-soft ring-1 ring-brand/30">
        <Icon className="size-5" aria-hidden="true" />
      </span>
      <div>
        <h3 className="font-semibold text-foreground">{feature.title}</h3>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
          {feature.description}
        </p>
      </div>
    </li>
  )
}
