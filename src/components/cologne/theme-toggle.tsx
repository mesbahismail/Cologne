"use client"

import { Moon, Sun } from "lucide-react"
import { useTheme } from "next-themes"

import { cn } from "@/lib/utils"

/**
 * Round light/dark switch for the site header, styled like `ScrollToTop`.
 * Needs `ThemeProvider` in the layout. Use `tone="onDark"` over a dark hero.
 */
export function ThemeToggle({
  className,
  tone = "default",
}: {
  className?: string
  tone?: "default" | "onDark"
}) {
  const { resolvedTheme, setTheme } = useTheme()

  return (
    <button
      type="button"
      onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
      className={cn(
        "relative flex size-9 shrink-0 items-center justify-center rounded-full border shadow-soft backdrop-blur-md transition-[background-color,border-color,color,scale] duration-300 outline-none active:scale-95 focus-visible:ring-3 focus-visible:ring-ring/50",
        tone === "onDark"
          ? "border-white/25 bg-white/10 text-white hover:bg-white/20"
          : "border-border bg-card/80 text-foreground hover:bg-card",
        className
      )}
    >
      {/* Icons swap through the `dark:` variant, so the first paint is already right. */}
      <Sun
        aria-hidden="true"
        className="size-4 scale-100 rotate-0 transition-transform duration-300 dark:scale-0 dark:-rotate-90"
      />
      <Moon
        aria-hidden="true"
        className="absolute size-4 scale-0 rotate-90 transition-transform duration-300 dark:scale-100 dark:rotate-0"
      />
      <span className="sr-only">Toggle dark mode</span>
    </button>
  )
}
