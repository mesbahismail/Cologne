"use client"

import { Moon, Sun } from "lucide-react"
import { useTheme } from "next-themes"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"

/**
 * Round light/dark switch for the site header. Needs `ThemeProvider` in the
 * layout. Pass `className` to recolor it, e.g. white text over a dark hero.
 */
export function ThemeToggle({ className }: { className?: string }) {
  const { resolvedTheme, setTheme } = useTheme()

  return (
    <Button
      type="button"
      variant="ghost"
      size="icon"
      onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
      className={cn("relative rounded-full", className)}
    >
      {/* Icons swap through the `dark:` variant, so the first paint is already right. */}
      <Sun
        aria-hidden="true"
        className="size-[18px] scale-100 rotate-0 transition-transform duration-300 dark:scale-0 dark:-rotate-90"
      />
      <Moon
        aria-hidden="true"
        className="absolute size-[18px] scale-0 rotate-90 transition-transform duration-300 dark:scale-100 dark:rotate-0"
      />
      <span className="sr-only">Toggle dark mode</span>
    </Button>
  )
}
