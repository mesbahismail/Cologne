import { Download, Route, Search, Wallet, type LucideIcon } from "lucide-react"

import { cn } from "@/lib/utils"
import { SectionHeading } from "@/components/cologne/section-heading"

export type Step = { icon: LucideIcon; title: string; description: string }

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

/** Numbered steps with connecting line (horizontal on desktop). */
export function HowItWorks({
  eyebrow = "Four simple steps",
  title = "From idea to boarding pass",
  description,
  steps = defaultSteps,
  className,
}: {
  eyebrow?: string
  title?: string
  description?: string
  steps?: Step[]
  className?: string
}) {
  return (
    <section className={cn("py-20 sm:py-24", className)}>
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading align="center" eyebrow={eyebrow} title={title} description={description} />

        <ol className="relative mt-16 grid gap-12 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          <span
            aria-hidden="true"
            className="absolute top-8 right-[12.5%] left-[12.5%] hidden border-t-2 border-dashed border-brand/40 lg:block"
          />
          {steps.map((step, i) => {
            const Icon = step.icon
            return (
              <li key={step.title} className="relative flex flex-col items-center text-center">
                <span className="relative flex size-16 items-center justify-center rounded-full bg-card text-primary shadow-soft ring-1 ring-brand/30">
                  <Icon className="size-6" aria-hidden="true" />
                  <span className="absolute -top-1 -right-1 flex size-6 items-center justify-center rounded-full bg-primary text-[11px] font-semibold text-primary-foreground">
                    {i + 1}
                  </span>
                </span>
                <h3 className="mt-6 font-semibold">{step.title}</h3>
                <p className="mt-2 max-w-60 text-sm leading-relaxed text-muted-foreground">
                  {step.description}
                </p>
              </li>
            )
          })}
        </ol>
      </div>
    </section>
  )
}
