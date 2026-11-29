import Image from "next/image"
import { Download, Route, Search, Wallet, type LucideIcon } from "lucide-react"

import { cn } from "@/lib/utils"
import { Reveal } from "@/components/cologne/reveal"
import { SectionHeading } from "@/components/cologne/section-heading"

export type Step = { icon: LucideIcon; title: string; description: string }

/** Milliseconds between one step animating in and the next. */
const STEP_GAP = 350

const defaultSteps: Step[] = [
  {
    icon: Download,
    title: "Install it",
    description: "Get Cologne free from the App Store on your iPhone and sign in with your email.",
  },
  {
    icon: Search,
    title: "Find a stay",
    description: "Filter by dates, budget and style, and save the places you like to a trip.",
  },
  {
    icon: Route,
    title: "Plan the route",
    description: "Cologne combines trains, flights and transit into the fastest door-to-door plan.",
  },
  {
    icon: Wallet,
    title: "Book & split",
    description: "Book in a few taps and share the cost with friends — everyone pays their part.",
  },
]

/**
 * Numbered steps with connecting line (horizontal on desktop). Pass `image` for
 * a photo background, washed in the page color so the text reads in both themes.
 */
export function HowItWorks({
  id,
  eyebrow = "Four simple steps",
  title = "From idea to boarding pass",
  description,
  steps = defaultSteps,
  image,
  className,
}: {
  id?: string
  eyebrow?: string
  title?: string
  description?: string
  steps?: Step[]
  image?: string
  className?: string
}) {
  return (
    <section
      id={id}
      className={cn(
        "scroll-mt-20 py-20 sm:py-24",
        // Extra room below the steps lets the forest show before the next block.
        image && "relative isolate overflow-hidden pt-24 pb-32 sm:pt-32 sm:pb-48",
        className
      )}
    >
      {image ? (
        <>
          <Image src={image} alt="" fill sizes="100vw" className="-z-20 object-cover" />
          {/* Washes the photo in the page color, fading out at the edges so
              the section blends into its neighbours. */}
          <div className="absolute inset-0 -z-10 bg-background/45 dark:bg-background/60" />
          <div className="absolute inset-0 -z-10 bg-[linear-gradient(to_bottom,var(--background),transparent_22%,transparent_78%,var(--background))]" />
          {/* Soft glow behind the copy so it reads over the darker trees. */}
          <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_65%_50%_at_center,color-mix(in_oklab,var(--background)_70%,transparent),transparent)]" />
        </>
      ) : null}
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading align="center" eyebrow={eyebrow} title={title} description={description} />

        <ol className="relative mt-16 grid gap-12 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {/* Grey dashed connector that draws from the first step to the last,
              reaching each icon just as it pops in. */}
          <Reveal
            as="span"
            variant="draw"
            duration={(steps.length - 1) * STEP_GAP}
            aria-hidden="true"
            className="absolute top-8 right-[12.5%] left-[12.5%] hidden h-0.5 -translate-y-1/2 lg:block"
          >
            <span className="block border-t-2 border-dashed border-foreground/20" />
          </Reveal>
          {steps.map((step, i) => {
            const Icon = step.icon
            const delay = i * STEP_GAP
            return (
              <li key={step.title} className="relative flex flex-col items-center text-center">
                <Reveal variant="up" delay={delay}>
                  <span className="relative flex size-16 items-center justify-center rounded-full bg-card text-primary shadow-soft ring-1 ring-brand/30">
                    <Icon className="size-6" aria-hidden="true" />
                    <span className="absolute -top-1 -right-1 flex size-6 items-center justify-center rounded-full bg-primary text-[11px] font-semibold text-primary-foreground">
                      {i + 1}
                    </span>
                  </span>
                </Reveal>
                <Reveal as="h3" delay={delay + 150} className="mt-6 font-semibold">
                  {step.title}
                </Reveal>
                <Reveal
                  as="p"
                  delay={delay + 250}
                  className={cn(
                    "mt-2 max-w-60 text-sm leading-relaxed",
                    image ? "text-foreground/80" : "text-muted-foreground"
                  )}
                >
                  {step.description}
                </Reveal>
              </li>
            )
          })}
        </ol>
      </div>
    </section>
  )
}
