import { cn } from "@/lib/utils"

/**
 * Scenery
 * ---------------------------------------------------------------------------
 * Flat, layered landscape illustrations used as image placeholders across
 * the template (press cards, app screens, banners). They are pure SVG + CSS,
 * so the template ships without stock photography. Swap any of them for a
 * `next/image` once you have real photos.
 */

export const sceneryVariants = [
  "alpine",
  "lagoon",
  "dawn",
  "dusk",
  "night",
  "forest",
  "desert",
] as const

export type SceneryVariant = (typeof sceneryVariants)[number]

type Palette = {
  sky: string
  sun?: { cx: number; cy: number; r: number; fill: string; opacity?: number }
  stars?: boolean
  snow?: boolean
  water?: string
  layers: [string, string, string]
}

const palettes: Record<SceneryVariant, Palette> = {
  alpine: {
    sky: "linear-gradient(180deg,#bfe3f2 0%,#e8f5f8 70%)",
    sun: { cx: 300, cy: 70, r: 22, fill: "#fff7dc", opacity: 0.9 },
    snow: true,
    layers: ["#8fb3c4", "#4f8a87", "#2f5f55"],
  },
  lagoon: {
    sky: "linear-gradient(180deg,#67d6c2 0%,#c9f1e9 75%)",
    sun: { cx: 90, cy: 80, r: 26, fill: "#ffffff", opacity: 0.7 },
    water: "#2fa392",
    layers: ["#3fb4a0", "#348576", "#1f5a4f"],
  },
  dawn: {
    sky: "linear-gradient(180deg,#f7c6a3 0%,#f3a8a0 45%,#c9a3c9 100%)",
    sun: { cx: 210, cy: 125, r: 34, fill: "#fff1d6", opacity: 0.95 },
    layers: ["#b48bb3", "#8a6795", "#5b4672"],
  },
  dusk: {
    sky: "linear-gradient(180deg,#2b3a67 0%,#9a5c7a 55%,#f0a46b 100%)",
    sun: { cx: 120, cy: 128, r: 30, fill: "#ffd39b", opacity: 0.9 },
    layers: ["#6d4a6e", "#46324f", "#2a1f35"],
  },
  night: {
    sky: "linear-gradient(180deg,#081a33 0%,#16335c 60%,#2b5a88 100%)",
    sun: { cx: 318, cy: 88, r: 14, fill: "#f4f1e3", opacity: 0.95 },
    stars: true,
    layers: ["#1d3a5e", "#132a47", "#0a1a2e"],
  },
  forest: {
    sky: "linear-gradient(180deg,#cfd8d4 0%,#e9eeeb 70%)",
    layers: ["#9fb5a8", "#5f8571", "#2f5242"],
  },
  desert: {
    sky: "linear-gradient(180deg,#f6d9a8 0%,#fbecd1 70%)",
    sun: { cx: 280, cy: 85, r: 30, fill: "#fff4dc", opacity: 0.9 },
    layers: ["#e2b47c", "#c98f55", "#9c6537"],
  },
}

const FAR =
  "M0 190 L40 150 L80 175 L130 120 L175 165 L220 130 L270 170 L320 115 L360 150 L400 135 L400 300 L0 300Z"
const MID =
  "M0 215 L50 180 L95 205 L150 160 L200 210 L250 175 L300 205 L345 170 L400 200 L400 300 L0 300Z"
const NEAR =
  "M0 245 C60 225 110 250 170 235 C230 220 280 250 340 238 C370 232 390 236 400 240 L400 300 L0 300Z"
const SNOW = [
  "M130 120 L113.6 138 L122 134 L130 140 L139 134 L148 138Z",
  "M320 115 L303.6 133 L312 129 L320 135 L330 129 L340.6 133Z",
  "M220 130 L208 143 L215 140 L221 145 L228 140 L234 144Z",
]
const STARS: [number, number, number][] = [
  [24, 30, 1.2], [60, 70, 0.8], [96, 22, 1], [140, 48, 1.4], [170, 90, 0.7],
  [205, 30, 1], [238, 66, 0.8], [262, 18, 1.2], [290, 100, 0.7], [352, 34, 1],
  [372, 84, 1.3], [16, 110, 0.8], [118, 118, 0.6], [196, 132, 0.8], [380, 128, 0.7],
  [44, 140, 0.6], [82, 98, 1], [330, 140, 0.6], [250, 120, 1], [150, 10, 0.8],
]

export function Scenery({
  variant = "alpine",
  className,
  label,
  children,
}: {
  variant?: SceneryVariant
  className?: string
  /** Accessible description. Omit for decorative usage. */
  label?: string
  children?: React.ReactNode
}) {
  const p = palettes[variant]

  return (
    <div
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      className={cn("relative isolate overflow-hidden", className)}
      style={{ backgroundImage: p.sky }}
    >
      {/* Sky: keeps its proportions (sun stays round) and covers the box. */}
      <svg
        viewBox="0 0 400 300"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 size-full"
        aria-hidden="true"
      >
        {p.stars
          ? STARS.map(([x, y, r]) => (
              <circle key={`${x}-${y}`} cx={x} cy={y} r={r} fill="#fff" opacity={0.85} />
            ))
          : null}
        {p.sun ? (
          <circle
            cx={p.sun.cx}
            cy={p.sun.cy}
            r={p.sun.r}
            fill={p.sun.fill}
            opacity={p.sun.opacity ?? 1}
          />
        ) : null}
      </svg>
      {/* Land: stretches to the full width and the lower part of the box. */}
      <svg
        viewBox="0 110 400 190"
        preserveAspectRatio="none"
        className="absolute inset-x-0 bottom-0 h-[68%] w-full"
        aria-hidden="true"
      >
        <path d={FAR} fill={p.layers[0]} />
        {p.snow ? SNOW.map((d) => <path key={d} d={d} fill="#ffffff" opacity={0.92} />) : null}
        <path d={MID} fill={p.layers[1]} />
        {p.water ? <rect x="0" y="232" width="400" height="68" fill={p.water} /> : null}
        <path d={NEAR} fill={p.layers[2]} />
      </svg>
      {children ? <div className="relative z-10 size-full">{children}</div> : null}
    </div>
  )
}

/* -------------------------------------------------------------------------- */
/*  Resort scenes                                                              */
/* -------------------------------------------------------------------------- */

/**
 * Illustrated hotel "photos" (pools, palms, lodges) used inside the app
 * screens. Like <Scenery>, they are placeholders: swap them for real photos
 * with `next/image` when you have them.
 */
export const resortVariants = [
  "infinity",
  "deck",
  "lodge",
  "seaside",
  "coral",
  "courtyard",
  "terrace",
  "spa",
] as const

export type ResortVariant = (typeof resortVariants)[number]

type Resort = {
  sky: string
  sun?: { cx: number; cy: number; r: number; fill: string }
  clouds?: string
  /** Open water on the horizon… */
  sea?: string
  /** …or a wall behind the pool. */
  wall?: string
  pool: [string, string]
  deck?: string
  bushes?: string
  palm?: string
  palms?: "left" | "right" | "both"
  foliage?: string
  lodge?: boolean
  hut?: boolean
  swimmer?: boolean
  loungers?: boolean
  arch?: boolean
  slats?: boolean
}

const resorts: Record<ResortVariant, Resort> = {
  infinity: {
    sky: "linear-gradient(180deg,#7d898a 0%,#a9b3b2 38%,#cdd4d2 56%)",
    clouds: "#e4e9e8",
    sea: "#6f98a0",
    pool: ["#4f9fa5", "#1d5763"],
    bushes: "#35523b",
    palm: "#2b4333",
    palms: "both",
    foliage: "#1f3326",
    hut: true,
    swimmer: true,
  },
  deck: {
    sky: "linear-gradient(180deg,#8ccbea 0%,#d8eff6 62%)",
    sun: { cx: 310, cy: 60, r: 26, fill: "#fffbe8" },
    sea: "#3fa7c0",
    pool: ["#38cdd2", "#1593a7"],
    deck: "#7b5537",
    palm: "#2f5a3a",
    palms: "left",
    foliage: "#2c5434",
    loungers: true,
  },
  lodge: {
    sky: "linear-gradient(180deg,#e7b487 0%,#f6dcc0 60%)",
    sun: { cx: 70, cy: 95, r: 22, fill: "#fff1d9" },
    sea: "#93b3b1",
    pool: ["#76d2d8", "#2f9db0"],
    deck: "#5e4130",
    palm: "#4a3a2a",
    palms: "right",
    lodge: true,
    loungers: true,
  },
  seaside: {
    sky: "linear-gradient(180deg,#a9dcef 0%,#eef8f8 65%)",
    sea: "#2fa3b3",
    pool: ["#2cbcc6", "#13889c"],
    deck: "#8a6040",
    palm: "#27523a",
    palms: "both",
    foliage: "#2f6040",
    loungers: true,
  },
  coral: {
    sky: "linear-gradient(180deg,#7466a6 0%,#c59ac0 52%,#f0c4b4 100%)",
    sun: { cx: 200, cy: 120, r: 30, fill: "#ffe0cc" },
    sea: "#8a86b8",
    pool: ["#8790c8", "#3f4a8a"],
    deck: "#eadbd1",
    palm: "#2a2440",
    palms: "both",
    loungers: true,
  },
  courtyard: {
    sky: "linear-gradient(180deg,#d6ebf2 0%,#f1f2ea 60%)",
    wall: "#e3cfad",
    pool: ["#3ec2d1", "#168aa5"],
    deck: "#efe3cc",
    foliage: "#5f8a4a",
    arch: true,
    loungers: true,
  },
  terrace: {
    sky: "linear-gradient(180deg,#9ecbef 0%,#e2f0fa 70%)",
    sea: "#1e63a6",
    pool: ["#3196d4", "#1a5a96"],
    deck: "#f3f2ee",
    loungers: true,
  },
  spa: {
    sky: "linear-gradient(180deg,#2a2320 0%,#46392f 100%)",
    wall: "#5b4636",
    pool: ["#4fc5d1", "#1b7a8f"],
    deck: "#3a302b",
    slats: true,
  },
}

function Palm({ color, flip, className }: { color: string; flip?: boolean; className?: string }) {
  return (
    <svg
      viewBox="0 0 100 170"
      preserveAspectRatio="xMidYMax meet"
      className={cn("absolute", className)}
      style={flip ? { transform: "scaleX(-1)" } : undefined}
      aria-hidden="true"
    >
      <g fill={color}>
        <path d="M22 170 C29 128 39 88 52 42 L58 44 C46 90 38 130 33 170Z" />
        <path d="M55 42 C40 30 22 32 6 48 C24 38 40 39 55 47Z" />
        <path d="M55 42 C48 22 34 12 16 12 C34 18 46 28 55 47Z" />
        <path d="M55 42 C62 20 76 12 94 15 C78 20 66 30 57 47Z" />
        <path d="M55 42 C72 32 88 36 99 54 C84 43 70 42 57 47Z" />
        <path d="M55 42 C58 27 56 13 49 1 C61 13 63 28 57 45Z" />
        <path d="M55 42 C45 50 39 63 37 78 C45 63 51 53 57 47Z" />
        <path d="M55 42 C65 51 71 63 73 78 C65 63 58 53 55 47Z" />
      </g>
    </svg>
  )
}

function Foliage({ color, className, flip }: { color: string; className?: string; flip?: boolean }) {
  const leaves: [number, number, number, number][] = [
    [12, 6, 30, 14], [44, -2, 28, 12], [76, 4, 24, 11], [104, -4, 22, 10],
    [24, 26, 24, 10], [58, 20, 22, 9], [6, 44, 18, 8], [88, 22, 16, 7],
  ]
  return (
    <svg
      viewBox="0 0 130 70"
      className={cn("absolute", className)}
      style={flip ? { transform: "scaleX(-1)" } : undefined}
      aria-hidden="true"
    >
      {leaves.map(([x, y, rx, ry], i) => (
        <ellipse
          key={i}
          cx={x}
          cy={y}
          rx={rx}
          ry={ry}
          fill={color}
          opacity={i % 3 === 0 ? 0.95 : 0.82}
          transform={`rotate(${(i % 2 ? -1 : 1) * (14 + i * 4)} ${x} ${y})`}
        />
      ))}
    </svg>
  )
}

export function ResortScene({
  variant = "deck",
  portrait = false,
  className,
  label,
  children,
}: {
  variant?: ResortVariant
  /** Tall composition for full-screen backgrounds. */
  portrait?: boolean
  className?: string
  label?: string
  children?: React.ReactNode
}) {
  const r = resorts[variant]
  const horizon = portrait ? 43 : 44
  const poolTop = portrait ? 74 : r.wall ? 70 : 62

  return (
    <div
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      className={cn("relative isolate overflow-hidden", className)}
      style={{ backgroundImage: r.sky }}
    >
      {/* Sky details keep their proportions. */}
      <svg
        viewBox="0 0 400 300"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 size-full"
        aria-hidden="true"
      >
        {r.sun ? <circle cx={r.sun.cx} cy={r.sun.cy} r={r.sun.r} fill={r.sun.fill} opacity={0.9} /> : null}
        {r.clouds ? (
          <g fill={r.clouds} opacity={0.75}>
            <ellipse cx="90" cy="70" rx="90" ry="22" />
            <ellipse cx="300" cy="48" rx="110" ry="26" />
            <ellipse cx="220" cy="105" rx="80" ry="14" opacity={0.6} />
          </g>
        ) : null}
      </svg>

      {r.wall ? (
        <div className="absolute inset-x-0 bottom-0" style={{ top: r.slats ? 0 : "16%", background: r.wall }}>
          {r.slats ? (
            <div className="absolute inset-0 bg-[repeating-linear-gradient(90deg,rgba(0,0,0,0.18)_0_2px,transparent_2px_9%)]" />
          ) : null}
          {r.arch ? (
            <svg viewBox="0 0 100 60" className="absolute top-[10%] left-1/2 h-[46%] -translate-x-1/2" aria-hidden="true">
              <path d="M30 60 L30 26 A20 20 0 0 1 70 26 L70 60Z" fill="#000" opacity={0.18} />
              <path d="M34 60 L34 27 A16 16 0 0 1 66 27 L66 60Z" fill="#f6efe2" opacity={0.55} />
            </svg>
          ) : null}
        </div>
      ) : null}

      {/* Water, pool and deck stretch with the box. */}
      <svg
        viewBox="0 0 400 200"
        preserveAspectRatio="none"
        className="absolute inset-x-0 bottom-0 w-full"
        style={{ height: `${100 - horizon}%` }}
        aria-hidden="true"
      >
        {r.sea ? (
          <>
            <rect x="0" y="0" width="400" height="200" fill={r.sea} />
            <rect x="0" y="0" width="400" height="3" fill="#fff" opacity={0.3} />
            <rect x="40" y="18" width="120" height="1.5" fill="#fff" opacity={0.25} />
            <rect x="230" y="30" width="140" height="1.5" fill="#fff" opacity={0.2} />
          </>
        ) : null}
        {r.bushes ? (
          <path
            d={`M0 ${poolTop - 22} C50 ${poolTop - 36} 90 ${poolTop - 24} 140 ${poolTop - 30} C200 ${poolTop - 38} 260 ${poolTop - 22} 320 ${poolTop - 32} C360 ${poolTop - 36} 385 ${poolTop - 28} 400 ${poolTop - 30} L400 ${poolTop + 4} L0 ${poolTop + 4}Z`}
            fill={r.bushes}
          />
        ) : null}
        <path d={`M0 ${poolTop + 4} L400 ${poolTop - 4} L400 200 L0 200Z`} fill={r.pool[0]} />
        <path d={`M0 ${poolTop + 70} L400 ${poolTop + 50} L400 200 L0 200Z`} fill={r.pool[1]} opacity={0.75} />
        <g fill="#fff" opacity={0.28}>
          <ellipse cx="90" cy={poolTop + 24} rx="46" ry="2" />
          <ellipse cx="270" cy={poolTop + 34} rx="60" ry="2.2" />
          <ellipse cx="180" cy={poolTop + 56} rx="70" ry="2.6" />
          <ellipse cx="330" cy={poolTop + 80} rx="40" ry="2.4" />
        </g>
        {r.deck ? (
          <>
            <path d="M0 150 L120 200 L0 200Z" fill={r.deck} />
            <path d="M400 168 L330 200 L400 200Z" fill={r.deck} />
            <path d={`M0 ${poolTop + 4} L400 ${poolTop - 4} L400 ${poolTop + 2} L0 ${poolTop + 10}Z`} fill={r.deck} />
          </>
        ) : null}
      </svg>

      {r.hut ? (
        <svg viewBox="0 0 80 40" className="absolute top-[38%] right-[2%] w-[34%]" aria-hidden="true">
          <path d="M8 16 L24 4 L40 16Z" fill="#5d4a36" />
          <rect x="12" y="16" width="24" height="9" fill="#7a6650" />
          <rect x="0" y="25" width="80" height="2" fill="#5a4a3a" />
          {[4, 16, 28, 40, 52, 64, 76].map((x) => (
            <rect key={x} x={x} y="27" width="1.5" height="8" fill="#4a3c2e" />
          ))}
        </svg>
      ) : null}

      {r.lodge ? (
        <svg viewBox="0 0 220 150" className="absolute right-[-6%] bottom-[24%] w-[86%]" aria-hidden="true">
          <path d="M14 82 L122 6 L218 82Z" fill="#7a4a2c" />
          <path d="M40 82 L122 24 L196 82Z" fill="#8e5a36" opacity={0.6} />
          <path d="M14 82 L218 82 L210 89 L24 89Z" fill="#4e2f1d" />
          <rect x="100" y="44" width="42" height="32" fill="#f3d7a6" />
          <path d="M121 44 V76 M100 60 H142" stroke="#5a3a24" strokeWidth="2" />
          <rect x="34" y="89" width="170" height="40" fill="#5a3a26" />
          {[44, 76, 108, 140, 172].map((x) => (
            <rect key={x} x={x} y="96" width="20" height="16" fill="#f6c27a" opacity={0.9} />
          ))}
          <rect x="20" y="122" width="196" height="4" fill="#3d281b" />
          {[24, 60, 96, 132, 168, 204].map((x) => (
            <rect key={x} x={x} y="122" width="3" height="20" fill="#3d281b" />
          ))}
        </svg>
      ) : null}

      {r.palm && (r.palms === "left" || r.palms === "both") ? (
        <Palm
          color={r.palm}
          className={portrait ? "bottom-[36%] left-[-2%] h-[24%]" : "bottom-[-6%] left-[-8%] h-[96%]"}
        />
      ) : null}
      {r.palm && (r.palms === "right" || r.palms === "both") ? (
        <Palm
          color={r.palm}
          flip
          className={portrait ? "right-[30%] bottom-[37%] h-[20%]" : "right-[-6%] bottom-[-4%] h-[100%]"}
        />
      ) : null}

      {r.foliage ? (
        <>
          <Foliage color={r.foliage} className={portrait ? "-top-[2%] -left-[10%] w-[80%]" : "-top-[14%] -left-[8%] w-[56%]"} />
          {portrait || r.palms === "both" ? (
            <Foliage color={r.foliage} flip className={portrait ? "-top-[3%] -right-[14%] w-[66%]" : "-top-[16%] -right-[10%] w-[44%]"} />
          ) : null}
        </>
      ) : null}

      {r.loungers ? (
        <svg viewBox="0 0 120 26" className="absolute bottom-[3%] left-[24%] w-[56%]" aria-hidden="true">
          {[0, 40, 80].map((x) => (
            <g key={x}>
              <ellipse cx={x + 18} cy="22" rx="17" ry="2.5" fill="#000" opacity={0.18} />
              <rect x={x + 2} y="13" width="24" height="5" rx="2" fill="#faf7f1" />
              <path d={`M${x + 22} 14 L${x + 29} 4 L${x + 33} 5 L${x + 27} 15Z`} fill="#f1ece2" />
              <rect x={x + 4} y="18" width="1.6" height="4" fill="#cfc6b6" />
              <rect x={x + 22} y="18" width="1.6" height="4" fill="#cfc6b6" />
            </g>
          ))}
        </svg>
      ) : null}

      {r.swimmer ? (
        <svg viewBox="0 0 40 30" className="absolute top-[58%] left-[34%] w-[24%]" aria-hidden="true">
          <path d="M10 26 C12 18 16 15 20 15 C24 15 28 18 30 26Z" fill="#c99a7a" />
          <circle cx="20" cy="11" r="4.2" fill="#b98466" />
          <ellipse cx="20" cy="8.2" rx="9" ry="2.2" fill="#d9c8a6" />
          <ellipse cx="20" cy="6.8" rx="4.4" ry="2.6" fill="#d9c8a6" />
          <rect x="15.6" y="7.4" width="8.8" height="1" fill="#3a3028" />
          <rect x="0" y="23" width="40" height="7" fill="#3f8f96" opacity={0.85} />
        </svg>
      ) : null}

      {children ? <div className="relative z-10 size-full">{children}</div> : null}
    </div>
  )
}
