import {
  Bell,
  BedDouble,
  BedSingle,
  BriefcaseBusiness,
  CarFront,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Compass,
  Dumbbell,
  Heart,
  Images,
  Info,
  LayoutDashboard,
  List,
  MapPin,
  Minus,
  Plus,
  Rows2,
  Search,
  Settings,
  Sofa,
  UserRound,
  WavesLadder,
  Wifi,
  X,
} from "lucide-react"

import { cn } from "@/lib/utils"
import { siteConfig } from "@/lib/site"
import { screenshots } from "@/lib/screenshots"
import { AppIcon } from "@/components/cologne/logo"
import {
  PhoneMockup,
  type PhoneFinish,
} from "@/components/cologne/phone-mockup"
import { ResortScene, type ResortVariant } from "@/components/cologne/scenery"

/**
 * App screens
 * ---------------------------------------------------------------------------
 * The app UI shown inside <PhoneMockup>, built in code on a fixed 278 × 618
 * canvas so it stays sharp at any size and needs no screenshots. Hotel photos
 * are illustrated placeholders (<ResortScene>).
 *
 * Real screenshots win: map them in lib/screenshots.ts and every mockup
 * showing that screen uses the image instead.
 */

export type ScreenName =
  | "welcome"
  | "browse"
  | "search"
  | "filters"
  | "hotel"
  | "details"
  | "reviews"

export const screenNames: ScreenName[] = [
  "welcome",
  "browse",
  "search",
  "filters",
  "hotel",
  "details",
  "reviews",
]

/** Which status bar tone each screen needs. */
export const screenStatusBar: Record<ScreenName, "dark" | "light"> = {
  welcome: "light",
  browse: "dark",
  search: "dark",
  filters: "dark",
  hotel: "dark",
  details: "dark",
  reviews: "dark",
}

export const screenLabels: Record<ScreenName, string> = {
  welcome: "Welcome screen with a pool photo and buttons to create an account or log in",
  browse: "Browse screen with a carousel of hotels nearby",
  search: "Search results for “Ocean” shown as a grid of hotels",
  filters: "Search results as a list, filtered by dates, distance, price and stars",
  hotel: "Hotel Ocean Breeze Inn with price, rating, guests and a Book a room button",
  details: "Hotel details: about, amenities, map and available rooms",
  reviews: "Guest reviews with scores and photos",
}

export function AppScreen({ name }: { name: ScreenName }) {
  return (
    <div className="flex h-full flex-col font-(family-name:--font-app) text-[#1b1b1b] antialiased">
      {name === "welcome" && <WelcomeScreen />}
      {name === "browse" && <BrowseScreen />}
      {name === "search" && <SearchScreen />}
      {name === "filters" && <FiltersScreen />}
      {name === "hotel" && <HotelScreen />}
      {name === "details" && <DetailsScreen />}
      {name === "reviews" && <ReviewsScreen />}
    </div>
  )
}

/**
 * A phone mockup already showing one of the screens above: a 3D iPhone when
 * the screen has a screenshot, the CSS clay phone with the coded screen when
 * it doesn't.
 */
export function AppPhone({
  screen,
  src,
  className,
  frame,
  hinge,
  tilt,
  tiltX,
  roll,
  delay,
  animate,
}: {
  screen: ScreenName
  /** Screenshot to show instead of the coded screen. Defaults to `screenshots[screen]`. */
  src?: string
  className?: string
  frame?: PhoneFinish
  hinge?: "left" | "right"
  tilt?: number
  tiltX?: number
  roll?: number
  delay?: number
  animate?: boolean
}) {
  return (
    <PhoneMockup
      screenshot={src ?? screenshots[screen]}
      className={className}
      frame={frame}
      hinge={hinge}
      tilt={tilt}
      tiltX={tiltX}
      roll={roll}
      delay={delay}
      animate={animate}
      statusBar={screenStatusBar[screen]}
      label={screenLabels[screen]}
    >
      <AppScreen name={screen} />
    </PhoneMockup>
  )
}

/* -------------------------------------------------------------------------- */
/*  Shared bits                                                                */
/* -------------------------------------------------------------------------- */

const accent = "bg-[#13b48c]"

function Bar({ value, className, track = "bg-[#d9d9d9]" }: { value: number; className?: string; track?: string }) {
  return (
    <div className={cn("h-[3px] rounded-full", track, className)}>
      <div
        className="h-full rounded-full bg-[linear-gradient(90deg,#1fcfa9,#17b3de)]"
        style={{ width: `${value}%` }}
      />
    </div>
  )
}

function Score({ value, className }: { value: number; className?: string }) {
  return (
    <span className={cn("leading-none font-medium", className)}>
      {value.toFixed(1)}
      <span className="font-normal opacity-45">/5</span>
    </span>
  )
}

function ReviewCount({ count = 24, className }: { count?: number; className?: string }) {
  return (
    <span className={cn("text-[6px] whitespace-nowrap underline underline-offset-[1.5px] opacity-75", className)}>
      {count} Reviews
    </span>
  )
}

function Off({ className }: { className?: string }) {
  return (
    <span className={cn("rounded-[2px] bg-[#ef4444] px-[3px] py-px text-[5.5px] leading-none font-semibold text-white", className)}>
      15% OFF
    </span>
  )
}

function HeartButton({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        "absolute top-[6px] right-[6px] flex size-[17px] items-center justify-center rounded-full border border-white/50 bg-black/30",
        className
      )}
    >
      <Heart className="size-[9px] text-white" strokeWidth={2.4} />
    </span>
  )
}

function Dots({ className, light }: { className?: string; light?: boolean }) {
  return (
    <span className={cn("flex items-center gap-[4px]", className)}>
      {[0, 1, 2, 3].map((i) => (
        <span
          key={i}
          className={cn(
            "size-[6px] rounded-full border",
            i === 0
              ? light
                ? "border-white bg-white/30"
                : "border-[#13b48c] border-[1.5px]"
              : light
                ? "border-white/80"
                : "border-[#9a9a9a]"
          )}
        />
      ))}
    </span>
  )
}

/** The hanging dial from the design's detail screens. */
function Pendant({ className, line = 30 }: { className?: string; line?: number }) {
  return (
    <span className={cn("absolute flex flex-col items-center", className)} aria-hidden="true">
      <span className="w-px bg-[#9a9a9a]" style={{ height: line }} />
      <span className="size-[24px] rounded-full border-[1.5px] border-[#9a9a9a]" />
    </span>
  )
}

const faces = [
  { bg: "#cfe0e6", skin: "#f2c8a8", hair: "#b4532b", shirt: "#ebe4da", long: true },
  { bg: "#d9d3cb", skin: "#7d4b31", hair: "#1e1915", shirt: "#3b4959", long: false },
  { bg: "#eadbd0", skin: "#efc3a3", hair: "#7a2d1b", shirt: "#2d2d2d", long: true },
  { bg: "#e4e4e4", skin: "#e8bd9e", hair: "#2a201b", shirt: "#141414", long: true },
  { bg: "#efe1cf", skin: "#f3d0b4", hair: "#d6b066", shirt: "#f4f4f4", long: true },
]

/** Illustrated avatar, standing in for guest photos. */
function Face({ i, className }: { i: number; className?: string }) {
  const f = faces[i % faces.length]
  return (
    <span className={cn("block shrink-0 overflow-hidden rounded-full", className)}>
      <svg viewBox="0 0 40 40" className="size-full" aria-hidden="true">
        <rect width="40" height="40" fill={f.bg} />
        {f.long ? <path d="M9 36 C8 19 12 8 20 8 C28 8 32 19 31 36Z" fill={f.hair} /> : null}
        <path d="M5 40 C7 31 13 27 20 27 C27 27 33 31 35 40Z" fill={f.shirt} />
        <rect x="17" y="22" width="6" height="7" rx="2" fill={f.skin} />
        <ellipse cx="20" cy="17" rx="7" ry="8" fill={f.skin} />
        <path
          d={
            f.long
              ? "M12.4 16.5 C12.6 9.5 16.8 7.6 20.4 7.6 C25 7.6 28.2 10.6 27.7 16.5 C25 12 20 11.4 12.4 16.5Z"
              : "M12.8 15 C13 9.5 16.5 8 20 8 C24 8 27.4 10 27.2 15 C24 11.5 17 11.5 12.8 15Z"
          }
          fill={f.hair}
        />
      </svg>
    </span>
  )
}

function FaceStack({ ids, className }: { ids: number[]; className?: string }) {
  return (
    <span className={cn("flex", className)}>
      {ids.map((id, n) => (
        <Face key={id} i={id} className={cn("size-[19px] ring-[1.5px] ring-white", n > 0 && "-ml-[8px]")} />
      ))}
    </span>
  )
}

/* -------------------------------------------------------------------------- */
/*  1. Welcome                                                                 */
/* -------------------------------------------------------------------------- */

function WelcomeScreen() {
  return (
    <ResortScene variant="infinity" portrait className="h-full text-white">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[55%] bg-linear-to-b from-black/30 to-transparent" />
      <div className="relative flex h-full flex-col px-[12px] pb-[62px]">
        <AppIcon className="mt-[80px] size-[58px] rounded-[14px] shadow-none" />
        <p className="mt-[30px] text-[13px] font-medium tracking-[0.14em] uppercase">{siteConfig.name}</p>
        <p className="mt-[8px] text-[19px] leading-[1.3]">
          Home is not a place,
          <br />
          It’s a feeling.
        </p>
        <div className="mt-auto space-y-[19px]">
          <div className="flex h-[35px] items-center justify-center rounded-[10px] bg-linear-to-b from-white to-[#e2e5e4] text-[11px] font-medium text-[#1b1b1b] shadow-[0_2px_8px_rgba(0,0,0,0.18)]">
            Create new account
          </div>
          <div className="flex h-[35px] items-center justify-center rounded-[10px] border border-white/75 text-[11px] font-medium">
            Login
          </div>
        </div>
      </div>
    </ResortScene>
  )
}

/* -------------------------------------------------------------------------- */
/*  2. Browse                                                                  */
/* -------------------------------------------------------------------------- */

function SectionTitle({ className }: { className?: string }) {
  return (
    <div className={cn("flex items-start justify-between px-[11px]", className)}>
      <div>
        <p className="text-[16px] leading-none">What’s near</p>
        <p className="mt-[6px] text-[7px] font-medium tracking-[0.16em] text-[#666]">1.2K NEW SPOTS</p>
      </div>
      <span className="flex h-[22px] items-center gap-[3px] rounded-[7px] border border-[#8a8a8a] px-[8px] text-[9px]">
        More <ChevronRight className="size-[9px]" />
      </span>
    </div>
  )
}

function BrowseCard({ className, style }: { className?: string; style?: React.CSSProperties }) {
  return (
    <div
      className={cn(
        "w-[197px] overflow-hidden rounded-[12px] bg-white shadow-[0_8px_16px_-8px_rgba(0,0,0,0.35)] ring-1 ring-black/5",
        className
      )}
      style={style}
    >
      <ResortScene variant="deck" className="h-[118px]">
        <span className="absolute right-[6px] bottom-[6px] flex items-center gap-[3px] rounded-[5px] border border-white/60 bg-black/45 px-[5px] py-[2px] text-[7px] text-white">
          <Images className="size-[8px]" /> 6 Photos
        </span>
      </ResortScene>
      <div className="px-[11px] pt-[8px] pb-[10px]">
        <p className="text-[14px] font-medium">Hotel Celadon</p>
        <div className="mt-[3px] flex items-center justify-between">
          <p className="text-[10.5px] font-medium">
            $279.00 <span className="font-normal text-[#777]">/Night</span>
          </p>
          <span className="rounded-[4px] border border-[#6ad6c1] bg-[#e6f8f3] px-[4px] py-px text-[7px] font-medium text-[#14a487]">
            Best deal!
          </span>
        </div>
        <Bar value={93} className="mt-[13px]" />
        <div className="mt-[9px] flex items-center gap-[5px]">
          <FaceStack ids={[0, 3]} />
          <Score value={4.6} className="text-[17px]" />
          <ReviewCount className="mt-[4px]" />
          <span className="ml-auto flex size-[19px] items-center justify-center rounded-[5px] border border-[#666]">
            <Plus className="size-[11px]" />
          </span>
        </div>
      </div>
    </div>
  )
}

function BrowseScreen() {
  return (
    <div className="relative flex h-full flex-col overflow-hidden bg-[#ebebeb]">
      <div className="bg-[#f7f7f7] pt-[52px]">
        <div className="flex h-[36px] items-center justify-between border-b border-[#d4d4d4] px-[14px]">
          <Settings className="size-[14px] text-[#555]" strokeWidth={2.4} />
          <p className="text-[11px] font-medium">Browse</p>
          <span className="relative">
            <Bell className="size-[13px] text-[#444]" />
            <span className="absolute -bottom-[6px] left-1/2 size-[3.5px] -translate-x-1/2 rounded-full bg-[#13b48c]" />
          </span>
        </div>
      </div>

      <SectionTitle className="mt-[22px]" />

      <div className="relative mt-[16px] h-[226px] shrink-0 [perspective:500px]">
        <BrowseCard
          className="absolute top-[12px] right-[calc(100%-26px)] origin-right opacity-90"
          style={{ transform: "rotateY(32deg) scale(0.92)" }}
        />
        <BrowseCard className="absolute top-0 left-[40px]" />
        <BrowseCard
          className="absolute top-[12px] left-[252px] origin-left opacity-90"
          style={{ transform: "rotateY(-32deg) scale(0.92)" }}
        />
      </div>

      <Dots className="mx-auto mt-[14px]" />

      <div className="mt-[14px] border-t border-[#d4d4d4]" />
      <SectionTitle className="mt-[22px]" />
      <div className="mt-[14px] flex gap-[8px] pl-[11px]">
        {(["seaside", "spa", "lodge"] as ResortVariant[]).map((v) => (
          <ResortScene key={v} variant={v} className="h-[64px] w-[100px] shrink-0 rounded-[9px]" />
        ))}
      </div>

      <div className="absolute inset-x-0 bottom-0 h-[88px] rounded-t-[18px] bg-white/95 shadow-[0_-6px_16px_rgba(0,0,0,0.08)] backdrop-blur">
        <span className={cn("absolute top-0 left-[38px] h-[2px] w-[40px]", accent)} />
        <div className="grid grid-cols-3 place-items-center pt-[18px]">
          <span className={cn("flex size-[22px] items-center justify-center rounded-full text-white", accent)}>
            <Compass className="size-[15px]" />
          </span>
          <Search className="size-[19px] text-[#7a7a7a]" strokeWidth={2.6} />
          <span className="flex size-[21px] items-end justify-center overflow-hidden rounded-full bg-[#7a7a7a]">
            <UserRound className="-mb-[3px] size-[17px] fill-white text-white" />
          </span>
        </div>
      </div>
    </div>
  )
}

/* -------------------------------------------------------------------------- */
/*  3 + 4. Search (grid and list)                                              */
/* -------------------------------------------------------------------------- */

type Stay = {
  name: string
  price: string
  was?: string
  rating: number
  fill: number
  scene: ResortVariant
  deal?: boolean
}

const results: Stay[] = [
  { name: "Ocean Breeze Inn", price: "$150.00", rating: 4.6, fill: 88, scene: "lodge" },
  { name: "Seaside Escape", price: "$250.00", was: "$559.00", rating: 4.4, fill: 86, scene: "seaside", deal: true },
  { name: "Coral Reef Retreat", price: "$220.00", was: "$459.00", rating: 4.3, fill: 84, scene: "coral" },
  { name: "Sandy Shores Resort", price: "$190.00", was: "$229.00", rating: 4.6, fill: 86, scene: "courtyard" },
  { name: "Palm Paradise Hotel", price: "$175.00", rating: 4.5, fill: 82, scene: "terrace" },
  { name: "Tropical Wave Hotel", price: "$200.00", rating: 4.4, fill: 80, scene: "spa" },
]

function SearchHeader({ view, children }: { view: "grid" | "list"; children?: React.ReactNode }) {
  return (
    <div className="border-b border-[#d4d4d4] bg-[#f7f7f7] px-[11px] pt-[50px]">
      <div className="flex h-[28px] items-center gap-[6px] rounded-[7px] border border-[#9b9b9b] bg-white px-[8px] text-[10px]">
        <Search className="size-[10px]" strokeWidth={3} />
        Ocean
        <X className="ml-auto size-[11px] text-[#888]" />
      </div>
      <div className="mt-[16px] flex items-center pb-[12px]">
        <p className="text-[16px] leading-none">Filter by</p>
        <ChevronDown className="ml-[4px] size-[12px]" />
        <span className="ml-auto flex gap-[10px]">
          <Rows2 className={cn("size-[15px]", view === "list" ? "text-[#13b48c]" : "text-[#8a8a8a]")} />
          <LayoutDashboard className={cn("size-[15px]", view === "grid" ? "text-[#13b48c]" : "text-[#8a8a8a]")} />
        </span>
      </div>
      {children}
    </div>
  )
}

function GridCard({ stay }: { stay: Stay }) {
  return (
    <div className="overflow-hidden rounded-[9px] bg-white shadow-[0_3px_8px_-3px_rgba(0,0,0,0.3)]">
      <ResortScene variant={stay.scene} className="h-[81px]">
        <HeartButton />
        {stay.deal ? (
          <span className="absolute right-[5px] bottom-[5px] rounded-[4px] border border-[#5fd6be] bg-black/35 px-[4px] py-px text-[6px] text-[#8af2dc]">
            Best deal!
          </span>
        ) : null}
      </ResortScene>
      <div className="px-[7px] pt-[6px] pb-[8px]">
        <p className="truncate text-[10.5px] font-medium">{stay.name}</p>
        <p className="mt-[2px] flex items-center gap-[3px] text-[8.5px] font-medium">
          {stay.price}/Night {stay.was ? <Off /> : null}
        </p>
        <p className="h-[10px] text-[7px] text-[#8a8a8a] line-through">{stay.was}</p>
        <Bar value={stay.fill} className="mt-[3px]" />
        <div className="mt-[6px] flex items-end gap-[4px]">
          <Score value={stay.rating} className="text-[13px]" />
          <ReviewCount />
        </div>
      </div>
    </div>
  )
}

function SearchScreen() {
  return (
    <div className="flex h-full flex-col overflow-hidden bg-[#ebebeb]">
      <SearchHeader view="grid" />
      <div className="grid grid-cols-2 gap-x-[11px] gap-y-[12px] px-[11px] pt-[14px]">
        {results.map((stay) => (
          <GridCard key={stay.name} stay={stay} />
        ))}
      </div>
    </div>
  )
}

const filters = ["14 Oct - 22 Oct", "Distance 5 km", "$500-$1,500", "3 Highlights", "3,4 Stars", "Hotels"]

function ListCard({ stay, price, was }: { stay: Stay; price: string; was?: string }) {
  return (
    <div className="relative h-[155px] shrink-0 overflow-hidden rounded-[11px] shadow-[0_4px_10px_-4px_rgba(0,0,0,0.4)]">
      <ResortScene variant={stay.scene} className="absolute inset-0" />
      <div className="absolute inset-0 bg-linear-to-t from-black/75 via-black/20 to-transparent" />
      <HeartButton />
      <div className="absolute inset-x-[11px] bottom-[10px] text-white">
        <p className="text-[14px] font-medium">{stay.name}</p>
        <Bar value={stay.fill} track="bg-white/35" className="mt-[4px] h-[2.5px]" />
        <div className="mt-[7px] flex items-start justify-between">
          <p className="flex items-end gap-[4px]">
            <Score value={stay.rating} className="text-[14px]" />
            <ReviewCount />
          </p>
          <div className="text-right">
            <p className="text-[11px] font-medium">{price}/Night</p>
            {was ? (
              <p className="mt-[2px] flex items-center justify-end gap-[3px] text-[7px] text-white/60">
                <span className="line-through">{was}</span>
                <Off />
              </p>
            ) : null}
          </div>
        </div>
      </div>
    </div>
  )
}

function FiltersScreen() {
  return (
    <div className="flex h-full flex-col overflow-hidden bg-[#ebebeb]">
      <SearchHeader view="list">
        <div className="flex flex-wrap gap-x-[6px] gap-y-[5px] pb-[12px]">
          {filters.map((f) => (
            <span
              key={f}
              className="flex h-[19px] items-center gap-[3px] rounded-[7px] border border-[#c4c4c4] bg-[#e6e6e6] pr-[6px] pl-[4px] text-[8.5px]"
            >
              <span className="flex size-[10px] items-center justify-center rounded-full bg-[#555]">
                <X className="size-[7px] text-[#e6e6e6]" strokeWidth={3.5} />
              </span>
              {f}
            </span>
          ))}
        </div>
      </SearchHeader>
      <div className="flex flex-col gap-[12px] px-[11px] pt-[14px]">
        <ListCard stay={{ ...results[0], rating: 4.4 }} price="$1,259.00" was="$1,559.00" />
        <ListCard stay={results[1]} price="$1,259.00" />
        <ListCard stay={results[2]} price="$980.00" />
      </div>
    </div>
  )
}

/* -------------------------------------------------------------------------- */
/*  5 + 6. Hotel                                                               */
/* -------------------------------------------------------------------------- */

function HotelTitle({ className }: { className?: string }) {
  return (
    <div className={className}>
      <p className="text-[18px] leading-tight font-medium">Hotel Ocean Breeze Inn</p>
      <p className="mt-[3px] flex items-center gap-[5px] text-[13px] font-medium">
        $184 <span className="font-normal text-[#777]">/Night</span> <Off />
      </p>
      <p className="text-[8px] text-[#8a8a8a] line-through">$274/Night</p>
    </div>
  )
}

function Stepper({ label }: { label: string }) {
  return (
    <div>
      <p className="text-[9px]">{label}</p>
      <div className="mx-auto mt-[6px] flex h-[23px] w-[74px] items-center justify-between rounded-[7px] border border-[#bdbdbd] bg-[#f4f4f4] px-[3px] text-[9px]">
        <span className="flex size-[16px] items-center justify-center rounded-full bg-[#5a5f5e] text-white">
          <Minus className="size-[9px]" strokeWidth={3} />
        </span>
        1
        <span className="flex size-[16px] items-center justify-center rounded-full bg-[#5a5f5e] text-white">
          <Plus className="size-[9px]" strokeWidth={3} />
        </span>
      </div>
    </div>
  )
}

function BookButton({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "mx-[11px] flex h-[36px] items-center justify-center rounded-[8px] text-[12px] font-medium text-white shadow-[0_3px_8px_-2px_rgba(19,180,140,0.55)]",
        accent,
        className
      )}
    >
      Book a room
    </div>
  )
}

function HotelScreen() {
  return (
    <div className="flex h-full flex-col bg-[#ececec]">
      <div className="bg-white pt-[52px]">
        <div className="flex h-[34px] items-center justify-between px-[12px]">
          <ChevronLeft className="size-[16px]" />
          <p className="text-[11px] font-medium">Ocean Breeze Inn</p>
          <Heart className="size-[14px]" />
        </div>
      </div>
      <ResortScene variant="lodge" className="h-[226px] shrink-0">
        <div className="absolute inset-x-0 bottom-0 h-[48px] bg-linear-to-t from-[#ececec] to-transparent" />
        <Dots light className="absolute bottom-[9px] left-1/2 -translate-x-1/2 rounded-full bg-black/15 px-[6px] py-[3px]" />
      </ResortScene>

      <div className="relative px-[11px] pt-[8px] pb-[12px]">
        <HotelTitle />
        <Pendant className="-top-[20px] right-[16px]" />
      </div>

      <div className="grid grid-cols-2 border-y border-[#d0d0d0]">
        <div className="border-r border-[#d0d0d0] px-[11px] py-[11px]">
          <Score value={4.2} className="text-[16px]" />
          <Bar value={88} className="mt-[7px] w-[112px]" />
        </div>
        <div className="flex items-center justify-between px-[11px]">
          <div>
            <p className="text-[13px] leading-none font-semibold">+1k</p>
            <p className="mt-[3px] text-[7px] underline">Reviews</p>
          </div>
          <FaceStack ids={[2, 1, 4]} />
        </div>
      </div>

      <div className="grid grid-cols-2 py-[12px] text-center">
        <Stepper label="Adults" />
        <Stepper label="Kids" />
      </div>

      <BookButton className="mt-auto mb-[34px]" />
    </div>
  )
}

function DetailSection({
  icon: Icon,
  title,
  children,
  className,
}: {
  icon: React.ComponentType<{ className?: string }>
  title: string
  children?: React.ReactNode
  className?: string
}) {
  return (
    <div className={cn("border-t border-[#d0d0d0] py-[11px]", className)}>
      <p className="flex items-center gap-[8px] px-[11px] text-[8px] font-medium tracking-[0.18em] uppercase">
        <Icon className="size-[11px] text-[#555]" />
        {title}
      </p>
      {children}
    </div>
  )
}

const amenities = [
  { icon: Wifi, label: "WIFI" },
  { icon: WavesLadder, label: "Pool" },
  { icon: BriefcaseBusiness, label: "Desk" },
  { icon: Dumbbell, label: "Gym" },
  { icon: CarFront, label: "Parking" },
]

const rooms = [
  { icon: BedSingle, label: "Single" },
  { icon: BedDouble, label: "Twin bed" },
  { icon: BedDouble, label: "King bed" },
  { icon: Sofa, label: "Suite" },
]

function DetailsScreen() {
  return (
    <div className="flex h-full flex-col bg-[#e8e8e8]">
      <div className="relative px-[11px] pt-[54px] pb-[12px]">
        <HotelTitle />
        <Pendant line={44} className="top-0 right-[16px]" />
      </div>

      <DetailSection icon={Info} title="About">
        <p className="mt-[7px] pr-[16px] pl-[30px] text-[9px] leading-[1.5] text-[#333]">
          A timber lodge right on the water, with an infinity pool, a quiet
          beach and the sunset from every single room.
        </p>
      </DetailSection>

      <DetailSection icon={List} title="Accommodations">
        <div className="mt-[10px] flex justify-around px-[14px]">
          {amenities.map(({ icon: Icon, label }) => (
            <div key={label} className="flex flex-col items-center gap-[5px]">
              <span className="flex size-[30px] items-center justify-center rounded-full border border-[#c9c9c9] bg-white">
                <Icon className="size-[13px]" />
              </span>
              <span className="text-[8px]">{label}</span>
            </div>
          ))}
        </div>
      </DetailSection>

      <DetailSection icon={MapPin} title="Find us" className="pb-0">
        <div className="relative mt-[8px] h-[92px] overflow-hidden bg-[#dedede]">
          <svg viewBox="0 0 280 92" preserveAspectRatio="none" className="absolute inset-0 size-full" aria-hidden="true">
            <g fill="none" stroke="#fff" strokeLinecap="round">
              <path d="M-10 70 L120 52 L290 66" strokeWidth="5" />
              <path d="M70 -10 L96 100" strokeWidth="4" />
              <path d="M180 -10 L160 100" strokeWidth="3" />
              <path d="M-10 24 L290 10" strokeWidth="2" />
              <path d="M30 -10 L18 100 M240 -10 L262 100 M130 -10 L140 100" strokeWidth="1.5" />
              <path d="M-10 46 L290 34 M-10 88 L290 82" strokeWidth="1.2" />
            </g>
          </svg>
          <span className={cn("absolute top-1/2 left-1/2 flex size-[20px] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full text-white shadow-[0_2px_6px_rgba(0,0,0,0.3)]", accent)}>
            <MapPin className="size-[11px]" />
          </span>
        </div>
      </DetailSection>

      <DetailSection icon={BedDouble} title="Rooms available" className="border-t-0">
        <div className="mt-[9px] flex gap-[6px] pl-[30px]">
          {rooms.map(({ icon: Icon, label }) => (
            <span
              key={label}
              className="flex h-[23px] shrink-0 items-center gap-[4px] rounded-full border border-[#c9c9c9] bg-white px-[8px] text-[8.5px]"
            >
              <Icon className="size-[10px]" /> {label}
            </span>
          ))}
        </div>
      </DetailSection>

      <div className="mt-auto border-t border-[#d0d0d0] pt-[11px] pb-[34px]">
        <BookButton />
      </div>
    </div>
  )
}

/* -------------------------------------------------------------------------- */
/*  7. Reviews                                                                 */
/* -------------------------------------------------------------------------- */

const reviews: {
  name: string
  date: string
  score: number
  text: string
  face: number
  photos?: ResortVariant[]
}[] = [
  {
    name: "Maya Johnson",
    date: "12 Mar, 2025",
    score: 4.8,
    text: "Enjoyed my time at Hotel Celadon. Great location and excellent amenities!",
    face: 0,
  },
  {
    name: "Giorgio Walter",
    date: "12 Mar, 2025",
    score: 4.6,
    text: "A cozy retreat with modern decor and friendly staff. Perfect for a weekend getaway!",
    face: 1,
    photos: ["spa", "lodge", "terrace"],
  },
  {
    name: "Zoe Carter",
    date: "12 Mar, 2025",
    score: 4.5,
    text: "Hotel Celadon is a true find! Outstanding service and a delightful breakfast selection.",
    face: 2,
  },
  {
    name: "Lila Thompson",
    date: "12 Mar, 2025",
    score: 4.5,
    text: "Had a fantastic stay at Hotel Celadon! The relaxing atmosphere and attentive staff made it.",
    face: 3,
  },
]

function ReviewsScreen() {
  return (
    <div className="relative h-full overflow-hidden bg-[#d6d6d6]">
      {/* The detail page, blurred behind the sheet. */}
      <div className="absolute inset-x-0 top-0 h-[110px] opacity-60 blur-[3px]" aria-hidden="true">
        <div className="absolute top-[58px] left-[12px] h-[12px] w-[190px] rounded bg-[#9a9a9a]" />
        <div className="absolute top-[78px] left-[12px] h-[9px] w-[50px] rounded bg-[#8a8a8a]" />
        <div className="absolute top-[78px] left-[68px] h-[9px] w-[30px] rounded bg-[#e66]" />
      </div>

      <div className="absolute inset-x-0 top-[93px] bottom-0 rounded-t-[17px] bg-[#f3f3f3] shadow-[0_-6px_20px_rgba(0,0,0,0.12)]">
        <div className="mx-auto mt-[8px] h-[3px] w-[28px] rounded-full bg-[#bdbdbd]" />
        <p className="mt-[22px] px-[14px] text-[16px] font-semibold">
          Reviews <span className="font-normal text-[#8a8a8a]">13</span>
        </p>

        <div className="mt-[16px] space-y-[13px]">
          {reviews.map((r) => (
            <div key={r.name} className="flex items-start gap-[8px]">
              <Face i={r.face} className="-ml-[4px] size-[37px] ring-2 ring-white" />
              <div className="mr-[10px] flex-1 overflow-hidden rounded-[11px] border border-[#d6d6d6] bg-white px-[11px] pt-[9px] pb-[11px]">
                <div className="flex items-start justify-between gap-[8px]">
                  <div>
                    <p className="text-[10px] font-semibold">{r.name}</p>
                    <p className="mt-[3px] text-[6.5px] text-[#666]">{r.date}</p>
                  </div>
                  <div className="w-[62px] text-right">
                    <Score value={r.score} className="text-[14px]" />
                    <Bar value={r.score * 18} className="mt-[3px]" />
                  </div>
                </div>
                <p className="mt-[8px] text-[8.5px] leading-[1.45] text-[#333]">{r.text}</p>
                {r.photos ? (
                  <div className="mt-[9px] -mr-[40px] flex gap-[8px]">
                    {r.photos.map((v) => (
                      <ResortScene
                        key={v}
                        variant={v}
                        className="size-[70px] shrink-0 rounded-[7px] shadow-[0_2px_6px_rgba(0,0,0,0.2)]"
                      />
                    ))}
                  </div>
                ) : null}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
