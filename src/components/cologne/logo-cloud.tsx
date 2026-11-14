import { cn } from "@/lib/utils"

/**
 * "As featured in" strip. The names below are fictional placeholders —
 * replace them with real publications (or their SVG logos) once you have
 * permission to show them.
 */
const defaultLogos = [
  { name: "Wanderly", className: "font-serif text-2xl italic" },
  { name: "NORTHBOUND", className: "text-lg font-bold tracking-[0.25em]" },
  { name: "Atlas Weekly", className: "font-serif text-xl font-semibold" },
  { name: "drift.", className: "text-2xl font-black lowercase" },
  { name: "The Voyager", className: "text-lg font-medium tracking-wide uppercase" },
]

export function LogoCloud({
  label = "As featured in",
  logos = defaultLogos,
}: {
  label?: string
  logos?: { name: string; className?: string }[]
}) {
  return (
    <section className="bg-ink py-12 text-ink-foreground">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <p className="text-center text-xs font-semibold tracking-[0.2em] text-ink-foreground/50 uppercase">
          {label}
        </p>
        <ul className="mt-8 flex flex-wrap items-center justify-center gap-x-12 gap-y-6 sm:justify-between">
          {logos.map((logo) => (
            <li
              key={logo.name}
              className={cn("text-ink-foreground/65 select-none", logo.className)}
            >
              {logo.name}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
