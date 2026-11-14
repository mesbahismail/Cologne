import type { SceneryVariant } from "@/components/cologne/scenery"

/**
 * Press & blog posts
 * ---------------------------------------------------------------------------
 * Sample content used by the press grid and the /press/[slug] article page.
 * Replace with your CMS or MDX source; keep the same shape.
 */

export type PressPost = {
  slug: string
  title: string
  excerpt: string
  /** ISO date, e.g. "2026-10-28". */
  date: string
  scene: SceneryVariant
  body: string[]
}

export const pressPosts: PressPost[] = [
  {
    slug: "plan-trips-with-friends",
    title: "The joy of planning a trip with friends — without the spreadsheet",
    excerpt:
      "Shared lists, live votes and one bill everyone can see. How group trips got easier.",
    date: "2026-11-04",
    scene: "lagoon",
    body: [
      "Group trips start with excitement and usually end in a spreadsheet nobody wants to update. We built shared trips to fix exactly that.",
      "Everyone in the group can add places, vote on stays and see the route as it takes shape. When it's time to book, the cost is split automatically.",
      "The result: less admin, fewer reminders, and more time spent looking forward to the trip itself.",
    ],
  },
  {
    slug: "fastest-route-between-cities",
    title: "How Cologne finds the fastest route between any two cities",
    excerpt:
      "Trains, flights and the last mile, combined into one timeline you can actually follow.",
    date: "2026-10-21",
    scene: "night",
    body: [
      "Most travel apps stop at the airport. Cologne plans door to door, combining rail, flights and local transit into a single timeline.",
      "Each leg is ranked by total travel time, not just the ticket price, so you can see what an early flight really costs you.",
      "Routes update live when a connection changes, and your boarding passes sit right next to each step.",
    ],
  },
  {
    slug: "small-towns-worth-the-detour",
    title: "Ten small towns worth the detour this winter",
    excerpt:
      "Quiet lakes, mountain villages and coastal towns our travelers loved this year.",
    date: "2026-10-09",
    scene: "alpine",
    body: [
      "Some of the best-rated stays on Cologne this year were far from the big cities. We looked at where travelers lingered longest.",
      "Lakeside villages, mountain towns with a single main street and fishing ports out of season topped the list.",
      "Each of them is a short train ride from a major hub, which makes them easy to add to an existing trip.",
    ],
  },
  {
    slug: "why-iphone-first",
    title: "Why we built Cologne for iPhone first",
    excerpt:
      "Focusing on one platform let us ship a faster, calmer app. Here's what that looks like.",
    date: "2026-09-30",
    scene: "dawn",
    body: [
      "Cologne launched on iPhone only, and that was deliberate. A single platform meant we could polish every interaction.",
      "Widgets show your next connection, Live Activities follow your route, and offline maps work the moment you land.",
      "We'll keep listening to what travelers need next, but iPhone remains our focus.",
    ],
  },
  {
    slug: "splitting-costs-fairly",
    title: "Splitting costs fairly: what thousands of trips taught us",
    excerpt:
      "Even splits aren't always fair. A look at how groups actually share costs on the road.",
    date: "2026-09-12",
    scene: "desert",
    body: [
      "When we looked at how groups split costs, even splits turned out to be the exception rather than the rule.",
      "People pay by room, by night, or by who joined which part of the trip. Cologne now supports all of these.",
      "Reminders are friendly by default, and everyone can see who has paid at a glance.",
    ],
  },
  {
    slug: "offline-maps",
    title: "Inside our new offline maps",
    excerpt:
      "Download a city once and keep navigating, even without a signal.",
    date: "2026-08-27",
    scene: "forest",
    body: [
      "Roaming is still expensive and signal is still patchy. Offline maps make sure Cologne keeps working either way.",
      "Download any city in the app; your saved places, stays and route steps come with it.",
      "Maps update in the background whenever you're back on Wi-Fi.",
    ],
  },
]

export function getPressPost(slug: string) {
  return pressPosts.find((post) => post.slug === slug)
}

export function formatPostDate(date: string) {
  return new Date(`${date}T00:00:00Z`).toLocaleDateString("en-US", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  })
}
