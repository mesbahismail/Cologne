import type { ScreenName } from "@/components/cologne/app-screens"

/**
 * Real app screenshots shown inside the phone mockups.
 *
 * Export each screen from your design file (393 × 852, or @2x / @3x) into
 * /public/screens and map it here. Screens left out fall back to the coded
 * versions in components/cologne/app-screens.tsx.
 */
export const screenshots: Partial<Record<ScreenName, string>> = {
  welcome: "/screens/welcome.png",
  browse: "/screens/browse.png",
  search: "/screens/search.png",
  filters: "/screens/filters.png",
  hotel: "/screens/hotel.png",
  details: "/screens/details.png",
  reviews: "/screens/reviews.png",
}
