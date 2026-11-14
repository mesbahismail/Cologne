"use client"

import { Moon, Sun } from "lucide-react"
import { useTheme } from "next-themes"

import { cn } from "@/lib/utils"

/**
 * Small round light/dark switch that floats in the bottom-right corner and
 * stays in place while the page scrolls. Needs `ThemeProvider` in the layout.
 */
export function ThemeToggle({ className }: { className?: string }) {
  const { resolvedTheme, setTheme } = useTheme()

  return (
    <button
      type="button"
      onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
      className={cn(
        "fixed right-4 bottom-4 z-50 flex size-9 items-center justify-center rounded-full border border-border bg-card/80 text-foreground shadow-soft backdrop-blur-md transition-[background-color,transform] outline-none hover:bg-card active:scale-95 focus-visible:ring-3 focus-visible:ring-ring/50 sm:right-6 sm:bottom-6",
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
