import type { Metadata, Viewport } from "next"
import { DM_Sans, Montserrat } from "next/font/google"

import { siteConfig } from "@/lib/site"
import { cn } from "@/lib/utils"
import { ThemeProvider } from "@/components/theme-provider"
import { ScrollToTop } from "@/components/cologne/scroll-to-top"

import "./globals.css"

const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
})

// Typeface of the app UI inside the phone mockups.
const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-app",
  display: "swap",
})

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: `${siteConfig.name} — Travel all around the world and back`,
    template: `%s · ${siteConfig.name}`,
  },
  description: siteConfig.description,
  applicationName: siteConfig.name,
  openGraph: {
    type: "website",
    siteName: siteConfig.name,
    title: siteConfig.name,
    description: siteConfig.description,
    url: siteConfig.url,
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.name,
    description: siteConfig.description,
  },
  // Uncomment and set your App Store ID to show Safari's Smart App Banner.
  // itunes: { appId: "0000000000" },
}

export const viewport: Viewport = {
  themeColor: "#232726",
}

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={cn("font-sans", montserrat.variable, dmSans.variable)}
      // Smooth in-page scrolling; Next.js still jumps instantly between pages.
      data-scroll-behavior="smooth"
      // next-themes sets the theme class on <html> before React hydrates.
      suppressHydrationWarning
    >
      <body className="min-h-svh">
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
          {children}
          <ScrollToTop />
        </ThemeProvider>
      </body>
    </html>
  )
}
