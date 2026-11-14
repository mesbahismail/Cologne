"use client"

import * as React from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Menu } from "lucide-react"

import { cn } from "@/lib/utils"
import { siteConfig } from "@/lib/site"
import { Button } from "@/components/ui/button"
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import { Logo } from "@/components/cologne/logo"
import { PillButton } from "@/components/cologne/pill-button"
import { AppleIcon } from "@/components/cologne/social-icons"

/**
 * Site header
 * - `overlay`: transparent over a dark hero, turns solid once you scroll.
 * - `solid`:   light header for content pages.
 */
export function SiteHeader({
  variant = "solid",
}: {
  variant?: "overlay" | "solid"
}) {
  const pathname = usePathname()
  const [scrolled, setScrolled] = React.useState(false)

  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  const onDark = variant === "overlay" && !scrolled
  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href)

  return (
    <header
      className={cn(
        "inset-x-0 top-0 z-50 border-b transition-[background-color,border-color,color] duration-300",
        variant === "overlay" ? "fixed" : "sticky",
        scrolled
          ? "border-border/70 bg-background/85 backdrop-blur-md"
          : "border-transparent",
        onDark ? "text-white" : "text-foreground"
      )}
    >
      <div className="mx-auto flex h-18 max-w-6xl items-center justify-between gap-6 px-4 sm:px-6">
        <Link
          href="/"
          aria-label={`${siteConfig.name} home`}
          className="rounded-md outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
        >
          <Logo name={siteConfig.name} />
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
          {siteConfig.nav.map((item) => {
            const active = isActive(item.href)
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "relative rounded-full px-3.5 py-2 text-[13px] font-medium transition-colors outline-none focus-visible:ring-3 focus-visible:ring-ring/50",
                  onDark
                    ? active
                      ? "text-white"
                      : "text-white/70 hover:text-white"
                    : active
                      ? "text-foreground"
                      : "text-muted-foreground hover:text-foreground",
                  active &&
                    "after:absolute after:inset-x-3.5 after:-bottom-0.5 after:h-0.5 after:rounded-full after:bg-brand"
                )}
              >
                {item.title}
              </Link>
            )
          })}
        </nav>

        <div className="flex items-center gap-2">
          <PillButton
            asChild
            size="sm"
            tone={onDark ? "light" : "outline"}
            className="hidden sm:inline-flex"
          >
            <a href={siteConfig.appStoreUrl} target="_blank" rel="noopener noreferrer">
              <AppleIcon className="size-[1.15em] -translate-y-px" />
              Download
            </a>
          </PillButton>

          <Sheet>
            <SheetTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                className={cn(
                  "rounded-full lg:hidden",
                  onDark && "text-white hover:bg-white/10 hover:text-white"
                )}
              >
                <Menu className="size-5" />
                <span className="sr-only">Open menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent
              side="right"
              className="gap-0 border-none bg-ink data-[side=right]:w-full text-ink-foreground sm:max-w-sm [&>[data-slot=sheet-close]]:top-5 [&>[data-slot=sheet-close]]:right-4 [&>[data-slot=sheet-close]]:text-ink-foreground [&>[data-slot=sheet-close]:hover]:bg-white/10 [&>[data-slot=sheet-close]:hover]:text-white"
            >
              <SheetTitle className="flex h-18 items-center px-6 text-ink-foreground">
                <Logo name={siteConfig.name} />
              </SheetTitle>
              <SheetDescription className="sr-only">Site navigation</SheetDescription>
              <nav aria-label="Mobile" className="flex flex-1 flex-col gap-1 px-6 pt-10">
                {siteConfig.nav.map((item) => (
                  <SheetClose asChild key={item.href}>
                    <Link
                      href={item.href}
                      aria-current={isActive(item.href) ? "page" : undefined}
                      className={cn(
                        "py-2 text-2xl font-medium tracking-tight transition-colors",
                        isActive(item.href)
                          ? "text-brand"
                          : "text-ink-foreground/80 hover:text-white"
                      )}
                    >
                      {item.title}
                    </Link>
                  </SheetClose>
                ))}
              </nav>
              <div className="p-6">
                <PillButton asChild tone="light" className="w-full">
                  <a href={siteConfig.appStoreUrl} target="_blank" rel="noopener noreferrer">
                    <AppleIcon className="size-[1.15em] -translate-y-px" />
                    Download for {siteConfig.platform}
                  </a>
                </PillButton>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  )
}
