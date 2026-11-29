"use client"

import * as React from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"

import { cn } from "@/lib/utils"
import {
  AppPhone,
  screenNames,
  type ScreenName,
} from "@/components/cologne/app-screens"
import { Reveal } from "@/components/cologne/reveal"
import { SectionHeading } from "@/components/cologne/section-heading"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  type CarouselApi,
} from "@/components/ui/carousel"

/** Degrees each step away from the center turns a phone; capped at `MAX_STEPS`. */
const TILT_PER_STEP = 16
/** How much each step away from the center shrinks a phone. */
const SCALE_PER_STEP = 0.07
const MAX_STEPS = 3

/**
 * "Screen by screen" coverflow of app screens. The centered phone faces
 * forward; the ones beside it turn toward the center, more the further out
 * they are, and shrink a little. The edges fade out and arrow buttons sit on
 * either side.
 */
export function ScreenGallery({
  eyebrow = "Inside the app",
  title = "Cologne. Screen by screen.",
  description = "Every screen is designed for one-handed use on the go.",
  screens = screenNames,
}: {
  eyebrow?: string
  title?: string
  description?: string
  screens?: ScreenName[]
}) {
  const [api, setApi] = React.useState<CarouselApi>()
  const [poses, setPoses] = React.useState<Pose[]>([])

  React.useEffect(() => {
    if (!api) return
    const update = () =>
      setPoses((prev) => {
        const next = coverflow(api)
        return samePoses(prev, next) ? prev : next
      })
    update()
    api.on("scroll", update).on("reInit", update).on("resize", update)
    return () => {
      api.off("scroll", update).off("reInit", update).off("resize", update)
    }
  }, [api])

  return (
    <section className="overflow-x-clip py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          align="center"
          eyebrow={eyebrow}
          title={title}
          description={description}
        />
      </div>

      {/* Full-bleed so phones (and their shadows) run off the screen edges. */}
      <Carousel
        setApi={setApi}
        opts={{ align: "center", loop: true }}
        className="mt-8 [&_[data-slot=carousel-content]]:overflow-x-clip [&_[data-slot=carousel-content]]:overflow-y-visible"
        aria-label="App screens"
      >
        <CarouselContent className="-ml-6 pt-8 pb-24">
          {screens.map((screen, i) => {
            const pose = poses[i]
            return (
              <CarouselItem
                key={screen}
                className="relative basis-[64%] pl-6 sm:basis-[36%] md:basis-[28%] lg:basis-[22%] xl:basis-[19%]"
                style={{ zIndex: pose?.z }}
              >
                <Reveal variant="up" delay={i * 80}>
                  {/* The tilt turns the phone model itself, so its edges show. */}
                  <div className="origin-center" style={{ scale: pose?.scale }}>
                    <AppPhone
                      screen={screen}
                      frame={i % 2 ? "white" : "black"}
                      tilt={pose?.tilt ?? 0}
                      animate={false}
                      className="mx-auto w-full max-w-[250px]"
                    />
                  </div>
                </Reveal>
              </CarouselItem>
            )
          })}
        </CarouselContent>

        {/* Edge fades. The 3D phones draw on a shared canvas fixed above the
            page (z-index 30), so a CSS mask can't reach them; these overlays
            sit above that canvas instead. */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-[35] w-[16%] bg-gradient-to-r from-background via-background/70 to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-[35] w-[16%] bg-gradient-to-l from-background via-background/70 to-transparent"
        />

        <ArrowButton side="left" onClick={() => api?.scrollPrev()} />
        <ArrowButton side="right" onClick={() => api?.scrollNext()} />
      </Carousel>
    </section>
  )
}

/** Round arrow in the same style as `ScrollToTop` and `ThemeToggle`. */
function ArrowButton({
  side,
  onClick,
}: {
  side: "left" | "right"
  onClick: () => void
}) {
  const Icon = side === "left" ? ChevronLeft : ChevronRight
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        // Centered on the phones (above the carousel's bottom padding) and
        // above the 3D canvas and edge fades.
        "absolute top-[calc(50%-2rem)] z-40 flex size-11 -translate-y-1/2 items-center justify-center rounded-full border border-border bg-card/80 text-foreground shadow-soft backdrop-blur-md transition-[background-color,scale] duration-300 outline-none hover:bg-card active:scale-95 focus-visible:ring-3 focus-visible:ring-ring/50",
        side === "left" ? "left-4 sm:left-8 lg:left-12" : "right-4 sm:right-8 lg:right-12"
      )}
    >
      <Icon aria-hidden="true" className="size-5" />
      <span className="sr-only">{side === "left" ? "Previous screen" : "Next screen"}</span>
    </button>
  )
}

type Pose = { tilt: number; scale: number; z: number }

function samePoses(a: Pose[], b: Pose[]) {
  return (
    a.length === b.length &&
    a.every((p, i) => p.tilt === b[i].tilt && p.scale === b[i].scale && p.z === b[i].z)
  )
}

/**
 * Pose for each slide (by index) from its distance to the center, in slides.
 * Based on Embla's tween pattern, including the loop correction for slides
 * that have wrapped around to the other end.
 */
function coverflow(api: NonNullable<CarouselApi>): Pose[] {
  const engine = api.internalEngine()
  const progress = api.scrollProgress()
  const snaps = api.scrollSnapList()
  const step = snaps.length > 1 ? Math.abs(snaps[1] - snaps[0]) : 1
  const poses: Pose[] = []

  snaps.forEach((snap, snapIndex) => {
    engine.slideRegistry[snapIndex]?.forEach((slideIndex) => {
      let diff = snap - progress
      if (engine.options.loop) {
        engine.slideLooper.loopPoints.forEach((point) => {
          const target = point.target()
          if (slideIndex === point.index && target !== 0) {
            diff = Math.sign(target) === -1 ? snap - (1 + progress) : snap + (1 - progress)
          }
        })
      }

      // Negative: left of center, positive: right of center.
      const offset = diff / step
      const steps = Math.min(Math.abs(offset), MAX_STEPS)
      poses[slideIndex] = {
        // Left phones face right, right phones face left: all turn toward the center.
        tilt: Math.round(-Math.sign(offset) * steps * TILT_PER_STEP * 10) / 10,
        scale: Math.round((1 - steps * SCALE_PER_STEP) * 1000) / 1000,
        // Nearer phones overlap further ones where turned edges meet.
        z: MAX_STEPS * 10 - Math.round(steps * 10),
      }
    })
  })
  return poses
}
