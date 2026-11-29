import { cn } from "@/lib/utils"
import { Marquee } from "@/components/cologne/marquee"

/**
 * "As featured in" strip that scrolls slowly and endlessly sideways.
 * The names below are fictional placeholders — replace them with real
 * publications (or their SVG logos) once you have permission to show them.
 */
const defaultLogos = [
  { name: "Wanderly", className: "font-serif text-2xl italic" },
  { name: "NORTHBOUND", className: "text-lg font-bold tracking-[0.25em]" },
  { name: "Atlas Weekly", className: "font-serif text-xl font-semibold" },
  { name: "drift.", className: "text-2xl font-black lowercase" },
  { name: "The Voyager", className: "text-lg font-medium tracking-wide uppercase" },
  { name: "Layover", className: "text-xl font-light tracking-[0.15em] uppercase" },
  { name: "Compass & Co", className: "font-serif text-xl" },
  { name: "OUTBOUND", className: "text-lg font-extrabold tracking-tight italic" },
  { name: "jetset journal", className: "text-xl font-semibold lowercase" },
  { name: "Far & Near", className: "font-serif text-2xl font-light italic" },
]

export function LogoCloud({
  label = "As featured in",
  logos = defaultLogos,
  duration = 60,
}: {
  label?: string
  logos?: { name: string; className?: string }[]
  /** Seconds for one full loop. Higher is slower. */
  duration?: number
}) {
  return (
    <section className="bg-ink py-12 text-ink-foreground">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <p className="text-center text-xs font-semibold tracking-[0.2em] text-ink-foreground/50 uppercase">
          {label}
        </p>
        <Marquee duration={duration} gap={56} label={label} className="mt-8" listClassName="items-center">
          {logos.map((logo) => (
            <li
              key={logo.name}
              className={cn("whitespace-nowrap text-ink-foreground/65 select-none", logo.className)}
            >
              {logo.name}
            </li>
          ))}
        </Marquee>
      </div>
    </section>
  )
}
