"use client"

import * as React from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Menu } from "lucide-react"

import { cn } from "@/lib/utils"
import { siteConfig } from "@/lib/site"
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
import { ThemeToggle } from "@/components/cologne/theme-toggle"

// Landing-page sections the nav links to: "/#faq" → "faq".
const sectionIds = siteConfig.nav.flatMap((item) => {
  const id = item.href.split("#")[1]
  return id ? [id] : []
})

/**
 * Site header
 * - `overlay`: transparent over a dark hero, turns solid once you scroll.
 * - `solid`:   light header for content pages.
 * Nav links like "/#faq" scroll to that section of the landing page, and the
 * active underline follows the section you're reading.
 */
export function SiteHeader({
  variant = "solid",
}: {
  variant?: "overlay" | "solid"
}) {
  const pathname = usePathname()
  const isHome = pathname === "/"
  const [scrolled, setScrolled] = React.useState(false)
  // Landing-page section under the header (e.g. "faq"), or null between them.
  const [section, setSection] = React.useState<string | null>(null)

  React.useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 12)
      if (!isHome) return
      // A section is current while it crosses a line a third of the way down.
      // At the very bottom, sections near the end can't scroll up that far, so
      // the last one that's on screen wins instead.
      const line = window.innerHeight / 3
      const atBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2
      const rects = sectionIds.map((id) => ({
        id,
        rect: document.getElementById(id)?.getBoundingClientRect(),
      }))
      const current = atBottom
        ? rects.findLast(({ rect }) => rect && rect.top < window.innerHeight && rect.bottom > 0)
        : rects.find(({ rect }) => rect && rect.top <= line && rect.bottom > line)
      setSection(current?.id ?? null)
    }
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    window.addEventListener("resize", onScroll)
    return () => {
      window.removeEventListener("scroll", onScroll)
      window.removeEventListener("resize", onScroll)
    }
  }, [isHome])

  const onDark = variant === "overlay" && !scrolled

  const isActive = (href: string) => {
    const [path, id] = href.split("#")
    // Section links light up while their section is on screen, and on pages
    // that live under the same name (e.g. press articles for "/#press").
    if (id) return isHome ? section === id : pathname === `/${id}` || pathname.startsWith(`/${id}/`)
    if (path === "/") return isHome && section === null
    return pathname.startsWith(path)
  }

  const [menuOpen, setMenuOpen] = React.useState(false)
  // Section picked in the mobile menu, scrolled to once the menu has closed
  // and released its scroll lock. `null` means the top of the page.
  const pendingScroll = React.useRef<{ id: string | null } | null>(null)

  // The <html> element's scroll-smooth handles the motion (and reduced motion).
  const scrollToSection = (id: string | null) => {
    if (id) document.getElementById(id)?.scrollIntoView()
    else window.scrollTo({ top: 0 })
    window.history.replaceState(null, "", id ? `#${id}` : "/")
  }

  // On the landing page, nav links scroll straight to their section instead
  // of going through a route change. From other pages, "/#faq" etc. navigate
  // to the landing page as usual and Next.js scrolls to the section.
  const onNavClick = (
    event: React.MouseEvent<HTMLAnchorElement>,
    href: string,
    fromMenu = false
  ) => {
    const [path, id = null] = href.split("#")
    if (!isHome || path !== "/" || (id && !document.getElementById(id))) return
    event.preventDefault()
    if (fromMenu) {
      pendingScroll.current = { id }
      setMenuOpen(false)
    } else {
      scrollToSection(id)
    }
  }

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
                onClick={(event) => onNavClick(event, item.href)}
                aria-current={active ? (item.href.includes("#") ? "location" : "page") : undefined}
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

        <div className="flex items-center gap-3 sm:gap-4">
          <ThemeToggle tone={onDark ? "onDark" : "default"} />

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

          <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
            <SheetTrigger asChild>
              {/* Same round style as ThemeToggle beside it. */}
              <button
                type="button"
                className={cn(
                  "flex size-9 shrink-0 items-center justify-center rounded-full border shadow-soft backdrop-blur-md transition-[background-color,border-color,color,scale] duration-300 outline-none active:scale-95 focus-visible:ring-3 focus-visible:ring-ring/50 lg:hidden",
                  onDark
                    ? "border-white/25 bg-white/10 text-white hover:bg-white/20"
                    : "border-border bg-card/80 text-foreground hover:bg-card"
                )}
              >
                <Menu aria-hidden="true" className="size-4" />
                <span className="sr-only">Open menu</span>
              </button>
            </SheetTrigger>
            <SheetContent
              side="right"
              onCloseAutoFocus={() => {
                if (!pendingScroll.current) return
                scrollToSection(pendingScroll.current.id)
                pendingScroll.current = null
              }}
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
                      onClick={(event) => onNavClick(event, item.href, true)}
                      aria-current={isActive(item.href) ? (item.href.includes("#") ? "location" : "page") : undefined}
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
                <PillButton asChild tone="light" className="sm:w-full">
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
