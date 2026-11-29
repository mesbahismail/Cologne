"use client"

import * as React from "react"

import { cn } from "@/lib/utils"

type Ring = { x: number; y: number; r: number }

/**
 * A circle drawn through the centers of every `[data-orbit-icon]` element in
 * its parent, which must be positioned (`relative`). Re-measures on resize.
 * Shown from `lg` up, where the icons sit around a central device.
 */
export function OrbitRing({ className }: { className?: string }) {
  const ref = React.useRef<HTMLDivElement>(null)
  const [ring, setRing] = React.useState<Ring | null>(null)

  React.useLayoutEffect(() => {
    const container = ref.current?.parentElement
    if (!container) return

    const measure = () => {
      // Layout offsets ignore transforms, so entrance animations don't skew it.
      const points = Array.from(container.querySelectorAll<HTMLElement>("[data-orbit-icon]"))
        .filter((el) => el.offsetParent !== null)
        .map((el) => {
          const { x, y } = offsetWithin(el, container)
          return { x: x + el.offsetWidth / 2, y: y + el.offsetHeight / 2 }
        })
      if (points.length < 2) return setRing(null)
      const x = points.reduce((sum, p) => sum + p.x, 0) / points.length
      const y = points.reduce((sum, p) => sum + p.y, 0) / points.length
      const r = points.reduce((sum, p) => sum + Math.hypot(p.x - x, p.y - y), 0) / points.length
      setRing({ x, y, r })
    }

    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(container)
    return () => observer.disconnect()
  }, [])

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className={cn(
        "pointer-events-none absolute hidden rounded-full border border-dashed border-foreground/20 lg:block",
        className
      )}
      style={
        ring
          ? { left: ring.x - ring.r, top: ring.y - ring.r, width: ring.r * 2, height: ring.r * 2 }
          : { display: "none" }
      }
    />
  )
}

function offsetWithin(el: HTMLElement, container: HTMLElement) {
  let x = 0
  let y = 0
  let node: HTMLElement | null = el
  while (node && node !== container) {
    x += node.offsetLeft
    y += node.offsetTop
    node = node.offsetParent as HTMLElement | null
  }
  return { x, y }
}
