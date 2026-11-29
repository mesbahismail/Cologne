import { cn } from "@/lib/utils"

const marqueeCss = `
.cologne-marquee{overflow:hidden}
.cologne-marquee-track{display:flex;width:max-content;animation:cologne-marquee var(--marquee-duration,60s) linear infinite}
.cologne-marquee[data-pause-on-hover]:hover .cologne-marquee-track{animation-play-state:paused}
@keyframes cologne-marquee{to{translate:-50% 0}}
@media (prefers-reduced-motion: reduce){
  .cologne-marquee{overflow-x:auto}
  .cologne-marquee-track{animation:none}
  .cologne-marquee-copy{display:none}
}
`

/**
 * Endless, slow horizontal scroll. Pass `<li>` children: they render twice
 * side by side and the track slides by half its width, so the loop is
 * seamless. The edges fade out and hovering pauses it. With reduced motion
 * it stops and becomes a plain horizontally scrollable list.
 */
export function Marquee({
  children,
  duration = 60,
  gap = 56,
  fade = true,
  pauseOnHover = true,
  label,
  className,
  listClassName,
}: {
  children: React.ReactNode
  /** Seconds for one full loop. Higher is slower. */
  duration?: number
  /** Pixels between items (also kept between the two copies). */
  gap?: number
  /** Fade the left and right edges out. */
  fade?: boolean
  pauseOnHover?: boolean
  /** Accessible name for the list. */
  label?: string
  className?: string
  listClassName?: string
}) {
  return (
    <div
      data-pause-on-hover={pauseOnHover ? "" : undefined}
      className={cn(
        "cologne-marquee",
        fade && "[mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]",
        className
      )}
    >
      <style href="cologne-marquee" precedence="medium">
        {marqueeCss}
      </style>
      <div
        className="cologne-marquee-track"
        style={{ "--marquee-duration": `${duration}s` } as React.CSSProperties}
      >
        {[0, 1].map((copy) => (
          <ul
            key={copy}
            aria-label={copy === 0 ? label : undefined}
            aria-hidden={copy === 1 ? true : undefined}
            className={cn("flex shrink-0", copy === 1 && "cologne-marquee-copy", listClassName)}
            style={{ gap, paddingRight: gap }}
          >
            {children}
          </ul>
        ))}
      </div>
    </div>
  )
}
