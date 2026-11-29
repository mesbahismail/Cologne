"use client"

import * as React from "react"

import { cn } from "@/lib/utils"

/**
 * Hero "scroll to explore" link: a circle with a line as long as the circle is
 * tall. The line points up at rest and swings down once the page scrolls.
 */
export function ScrollCue({
  href,
  label = "Scroll to explore",
  className,
}: {
  href: string
  label?: string
  className?: string
}) {
  const [scrolled, setScrolled] = React.useState(false)

  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  return (
    <a
      href={href}
      className={cn(
        "group mx-auto flex flex-col items-center gap-6 pt-4 text-[11px] font-medium tracking-[0.2em] text-white/70 uppercase transition-colors hover:text-white",
        className
      )}
    >
      <span
        aria-hidden="true"
        className="relative size-8 rounded-full border border-white/40 transition-colors group-hover:border-white/70"
      >
        {/* Pivots on the circle's center: up at rest, down once scrolled. */}
        <span
          className={cn(
            "absolute bottom-1/2 left-1/2 h-8 w-px origin-bottom -translate-x-1/2 bg-white/40 transition-[rotate,background-color] duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover:bg-white/70 motion-reduce:transition-none",
            scrolled ? "rotate-180" : "rotate-0"
          )}
        />
      </span>
      {label}
    </a>
  )
}
