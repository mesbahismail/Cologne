"use client"

import * as React from "react"

import { cn } from "@/lib/utils"

const ease = "cubic-bezier(.22,1,.36,1)"

const revealCss = `
.cologne-reveal{transition-delay:var(--reveal-delay,0ms)}
.cologne-reveal-inner{display:block;opacity:0;translate:0 .75rem;clip-path:polygon(-5% -10%,105% -10%,105% -10%,-5% -10%);transition-property:opacity,translate,clip-path;transition-duration:.7s,.9s,1.1s;transition-timing-function:${ease};transition-delay:var(--reveal-delay,0ms)}
.cologne-reveal[data-shown]>.cologne-reveal-inner{opacity:1;translate:none;clip-path:polygon(-5% -10%,105% -10%,105% 130%,-5% 130%)}
.cologne-reveal-draw{display:block;height:100%;clip-path:polygon(0 -100%,0 -100%,0 200%,0 200%);transition:clip-path var(--reveal-duration,1.2s) linear;transition-delay:var(--reveal-delay,0ms)}
.cologne-reveal[data-shown]>.cologne-reveal-draw{clip-path:polygon(0 -100%,100% -100%,100% 200%,0 200%)}
.cologne-reveal[data-variant="up"]{opacity:0;translate:0 1.25rem;scale:.92;transition-property:opacity,translate,scale;transition-duration:.8s;transition-timing-function:${ease}}
.cologne-reveal[data-variant="line"]{scale:0 1;transition:scale 1s ${ease};transition-delay:var(--reveal-delay,0ms)}
.cologne-reveal[data-shown]{opacity:1;translate:none;scale:none}
.cologne-reveal[data-variant="words"] .cologne-word-mask{display:inline-block;overflow:hidden;vertical-align:top;padding-bottom:.14em;margin-bottom:-.14em}
.cologne-reveal[data-variant="words"] .cologne-word{display:inline-block;translate:0 110%;transition:translate .9s ${ease};transition-delay:calc(var(--reveal-delay,0ms) + var(--word-index) * 60ms)}
.cologne-reveal[data-variant="words"][data-shown] .cologne-word{translate:none}
@media (prefers-reduced-motion: reduce){
  .cologne-reveal,.cologne-reveal-inner,.cologne-reveal-draw,.cologne-reveal .cologne-word{opacity:1!important;translate:none!important;scale:none!important;clip-path:none!important;transition:none!important}
}
`

type RevealTag = "div" | "span" | "p" | "h1" | "h2" | "h3" | "li"

/**
 * Animates its content in the first time it scrolls into view.
 * - `open`  (default) the block opens top to bottom while rising slightly.
 * - `words` each word slides up out of a mask; pass a plain string.
 * - `up`    fades up and grows in, for icons and other non-text blocks.
 * - `line`  grows horizontally, for rules and dividers (set the origin with
 *           `origin-left` / `origin-center` etc.).
 * - `draw`  wipes its content in from left to right at an even pace over
 *           `duration` ms, e.g. a dashed connector between steps.
 * Respects `prefers-reduced-motion`.
 */
export function Reveal({
  as: Tag = "div",
  variant = "open",
  delay = 0,
  duration,
  className,
  style,
  children,
  ...props
}: {
  as?: RevealTag
  variant?: "open" | "words" | "up" | "line" | "draw"
  /** Milliseconds to wait after the element enters the viewport. */
  delay?: number
  /** Milliseconds the `draw` wipe takes. */
  duration?: number
  className?: string
  children?: React.ReactNode
} & Omit<React.HTMLAttributes<HTMLElement>, "className" | "children">) {
  const ref = React.useRef<HTMLElement>(null)
  const [shown, setShown] = React.useState(false)

  React.useEffect(() => {
    const node = ref.current
    if (!node) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setShown(true)
          observer.disconnect()
        }
      },
      { threshold: 0.15, rootMargin: "0px 0px -8% 0px" }
    )
    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  // "open" and "draw" clip an inner span, not the observed element: a fully
  // clipped target never counts as intersecting, so it would never reveal.
  const content =
    variant === "words" && typeof children === "string" ? (
      splitWords(children)
    ) : variant === "open" ? (
      <span className="cologne-reveal-inner">{children}</span>
    ) : variant === "draw" ? (
      <span className="cologne-reveal-draw">{children}</span>
    ) : (
      children
    )

  return (
    <>
      <style href="cologne-reveal" precedence="medium">
        {revealCss}
      </style>
      <Tag
        // The union of intrinsic elements makes React's ref type too narrow here.
        ref={ref as React.Ref<never>}
        data-variant={variant}
        data-shown={shown ? "" : undefined}
        className={cn("cologne-reveal", className)}
        style={
          {
            "--reveal-delay": `${delay}ms`,
            ...(duration ? { "--reveal-duration": `${duration}ms` } : null),
            ...style,
          } as React.CSSProperties
        }
        {...props}
      >
        {content}
      </Tag>
    </>
  )
}

function splitWords(text: string) {
  return text.split(/(\s+)/).map((part, i) =>
    /^\s+$/.test(part) || part === "" ? (
      part
    ) : (
      <span key={i} className="cologne-word-mask">
        <span
          className="cologne-word"
          style={{ "--word-index": Math.floor(i / 2) } as React.CSSProperties}
        >
          {part}
        </span>
      </span>
    )
  )
}
