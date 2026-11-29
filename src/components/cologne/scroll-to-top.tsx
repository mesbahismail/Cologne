"use client"

import * as React from "react"
import { ArrowUp } from "lucide-react"

import { cn } from "@/lib/utils"

/**
 * Small round "back to top" button that floats in the bottom-right corner.
 * It fades in once the page has scrolled past `threshold` pixels.
 */
export function ScrollToTop({
  className,
  threshold = 400,
}: {
  className?: string
  threshold?: number
}) {
  const [visible, setVisible] = React.useState(false)

  React.useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > threshold)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [threshold])

  const scrollUp = () => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" })
  }

  return (
    <button
      type="button"
      onClick={scrollUp}
      // Hidden buttons stay out of the tab order and the accessibility tree.
      inert={!visible}
      className={cn(
        "fixed right-4 bottom-4 z-50 flex size-9 items-center justify-center rounded-full border border-border bg-card/80 text-foreground shadow-soft backdrop-blur-md transition-[opacity,translate,background-color,scale] duration-300 outline-none hover:bg-card active:scale-95 focus-visible:ring-3 focus-visible:ring-ring/50 sm:right-6 sm:bottom-6",
        visible ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-2 opacity-0",
        className
      )}
    >
      <ArrowUp aria-hidden="true" className="size-4" />
      <span className="sr-only">Back to top</span>
    </button>
  )
}
