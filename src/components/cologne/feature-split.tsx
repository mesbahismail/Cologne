import Link from "next/link"
import { ChevronRight } from "lucide-react"

import { cn } from "@/lib/utils"
import { AppPhone, type ScreenName } from "@/components/cologne/app-screens"
import { AppStoreButton } from "@/components/cologne/app-store-button"
import { PillButton } from "@/components/cologne/pill-button"
import { SectionHeading } from "@/components/cologne/section-heading"

/**
 * Two-column feature: copy on one side, device composition on the other.
 * On desktop the copy takes 40% of the width and the media the rest.
 * Set `download` for an App Store button instead of a `cta` link.
 * Set `reverse` to put the media on the left (desktop). On mobile the media
 * always comes first, as in the design.
 */
export function FeatureSplit({
  id,
  eyebrow,
  title,
  description,
  cta,
  download = false,
  media,
  reverse = false,
  className,
}: {
  id?: string
  eyebrow?: string
  title: string
  description?: string
  cta?: { label: string; href: string }
  /** Shows the App Store download button in place of `cta`. */
  download?: boolean
  media: React.ReactNode
  reverse?: boolean
  className?: string
}) {
  return (
    <section id={id} className={cn("scroll-mt-20 overflow-x-clip py-20 sm:py-28", className)}>
      <div
        className={cn(
          "mx-auto grid max-w-6xl items-center gap-14 px-4 sm:px-6 lg:gap-16",
          reverse
            ? "lg:grid-cols-[minmax(0,1fr)_40%]"
            : "lg:grid-cols-[40%_minmax(0,1fr)]"
        )}
      >
        <div className={cn("order-2", reverse ? "lg:order-2" : "lg:order-1")}>
          <SectionHeading
            eyebrow={eyebrow}
            title={title}
            description={description}
            rule
            ruleClassName="w-20"
          />
          {download ? (
            <AppStoreButton tone="solid" className="mt-8" />
          ) : cta ? (
            <PillButton asChild className="mt-8">
              <Link href={cta.href}>
                {cta.label}
                <ChevronRight aria-hidden="true" />
              </Link>
            </PillButton>
          ) : null}
        </div>
        <div
          className={cn(
            "order-1 flex justify-center",
            reverse ? "lg:order-1" : "lg:order-2"
          )}
        >
          {media}
        </div>
      </div>
    </section>
  )
}

/** Two phones tilted in 3D, as in the "designed for travelers" section. */
export function TiltedPhones({
  front = "search",
  back = "hotel",
}: {
  front?: ScreenName
  back?: ScreenName
}) {
  return (
    <div className="relative h-[380px] w-full max-w-[520px] sm:h-[460px]">
      <div className="absolute top-0 right-[6%]">
        <AppPhone screen={back} frame="white" hinge="left" tiltX={18} tilt={-24} roll={12} delay={250} className="w-36 sm:w-52" />
      </div>
      <div className="absolute bottom-0 left-[calc(50%-4.5rem)] sm:left-[8%]">
        <AppPhone screen={front} hinge="right" tiltX={46} roll={-52} className="w-36 sm:w-56" />
      </div>
    </div>
  )
}

/** Two upright phones, offset vertically. */
export function PhonePair({
  left = "details",
  right = "reviews",
}: {
  left?: ScreenName
  right?: ScreenName
}) {
  return (
    <div className="flex items-start justify-center gap-5 sm:gap-8">
      <AppPhone screen={left} frame="white" hinge="right" tilt={22} tiltX={8} className="mt-12 w-40 sm:w-56" />
      <AppPhone screen={right} hinge="left" tilt={-22} tiltX={8} delay={150} className="w-40 sm:w-56" />
    </div>
  )
}
