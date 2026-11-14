"use client"

import * as React from "react"
import dynamic from "next/dynamic"
import Image from "next/image"

import { cn } from "@/lib/utils"

const Phone3D = dynamic(
  () => import("@/components/cologne/phone-3d").then((m) => m.Phone3D),
  { ssr: false }
)

/** Width / height of the 3D model (keep in sync with PHONE_ASPECT in phone-3d). */
const MODEL_ASPECT = 0.4774

/**
 * PhoneMockup
 * ---------------------------------------------------------------------------
 * Pass a `screenshot` and the phone is a real 3D iPhone (GLB model in
 * /public/models, rendered with three.js) showing that image on its screen.
 * Without a screenshot, or where WebGL is unavailable, it falls back to the
 * CSS clay phone below, which renders any React `children` as the screen.
 *
 * Clay phone: matte body with soft shading, real depth (stacked layers that
 * show as the device turns), side buttons, a recessed screen and a soft
 * contact shadow. Screens are authored at a fixed 278 × 618 canvas and the
 * whole device is scaled to whatever width you give it with `className`.
 *
 * Motion ("book" effect, on by default):
 * - Load:   the first time the phone enters the viewport it swings open on
 *           its hinge, like the page of a book.
 * - Scroll: while it crosses the viewport it keeps turning on that hinge —
 *           opening as it enters, resting in the middle, turning away as it
 *           leaves. Uses CSS scroll-driven animations where supported.
 * Pair two phones as the pages of an open book with
 * `hinge="right" tilt={18}` (left page) and `hinge="left" tilt={-18}`
 * (right page). Motion is disabled for `prefers-reduced-motion: reduce`.
 */

const BASE_WIDTH = 300
const BASE_HEIGHT = 640
const DEPTH_LAYERS = 20
const LAYER_STEP = 1.4 // px between layers → ~28px device thickness

export type PhoneFinish = "black" | "white" | "graphite" | "mint"

type Finish = {
  /** Front face of the body. */
  face: string
  /** Edge colors from the front rim to the back plate (rounded-edge shading). */
  rim: string
  side: string
  back: string
  /** Soft bevel light / shade on the front face. */
  light: string
  shade: string
  button: string
}

const finishes: Record<PhoneFinish, Finish> = {
  black: {
    face: "linear-gradient(150deg,#3a3d40 0%,#1c1d1f 38%,#0e0f10 100%)",
    rim: "#45494c",
    side: "#1d1f21",
    back: "#0b0c0d",
    light: "rgba(255,255,255,0.2)",
    shade: "rgba(0,0,0,0.6)",
    button: "linear-gradient(90deg,#3a3d40,#141516)",
  },
  graphite: {
    face: "linear-gradient(150deg,#5a605e 0%,#353938 45%,#232625 100%)",
    rim: "#5f6563",
    side: "#2a2d2c",
    back: "#151716",
    light: "rgba(255,255,255,0.22)",
    shade: "rgba(0,0,0,0.5)",
    button: "linear-gradient(90deg,#454a48,#262928)",
  },
  white: {
    face: "linear-gradient(150deg,#ffffff 0%,#f0f2f1 45%,#dcdfde 100%)",
    rim: "#f4f5f5",
    side: "#cfd3d1",
    back: "#a9aeac",
    light: "rgba(255,255,255,0.95)",
    shade: "rgba(28,48,44,0.2)",
    button: "linear-gradient(90deg,#e6e8e7,#c4c8c6)",
  },
  mint: {
    face: "linear-gradient(150deg,#c9f4ec 0%,#93dfd1 45%,#6cc6b5 100%)",
    rim: "#a6e6da",
    side: "#5fae9f",
    back: "#3e8577",
    light: "rgba(255,255,255,0.7)",
    shade: "rgba(16,70,60,0.32)",
    button: "linear-gradient(90deg,#8ad8c9,#5fae9f)",
  },
}

/** Linear blend of two hex colors (t = 0 → a, t = 1 → b). */
function mix(a: string, b: string, t: number) {
  const pa = [1, 3, 5].map((i) => parseInt(a.slice(i, i + 2), 16))
  const pb = [1, 3, 5].map((i) => parseInt(b.slice(i, i + 2), 16))
  return `rgb(${pa.map((v, i) => Math.round(v + (pb[i] - v) * t)).join(",")})`
}

/** Edge shading per depth layer: bright rim → side → dark back plate. */
function edgeColors(f: Finish) {
  return Array.from({ length: DEPTH_LAYERS }, (_, i) => {
    const t = i / (DEPTH_LAYERS - 1)
    return t < 0.35 ? mix(f.rim, f.side, t / 0.35) : mix(f.side, f.back, (t - 0.35) / 0.65)
  })
}

const motionCss = `
.cologne-phone{--tilt-x:0deg;--tilt-y:0deg;--roll:0deg;transform-style:preserve-3d;transform-origin:var(--book-origin);transform:perspective(1300px) rotateX(var(--tilt-x)) rotateY(var(--tilt-y)) rotateZ(var(--roll))}
.cologne-phone[data-hinge="left"]{--book-dir:1;--book-origin:0% 50%}
.cologne-phone[data-hinge="right"]{--book-dir:-1;--book-origin:100% 50%}
.cologne-3d{transform-style:preserve-3d}
.cologne-book-open{transform-origin:var(--book-origin);animation:cologne-book-open 1.2s cubic-bezier(.22,1,.36,1) both}
@keyframes cologne-book-open{
  from{opacity:0;transform:perspective(1400px) rotateY(calc(var(--book-dir) * -80deg))}
  35%{opacity:1}
  to{opacity:1;transform:none}
}
@supports (animation-timeline: view()){
  .cologne-page-turn{animation:cologne-page-turn linear both;animation-timeline:view();animation-range:cover}
}
@keyframes cologne-page-turn{
  from{transform:perspective(1300px) rotateX(var(--tilt-x)) rotateY(calc(var(--tilt-y) + var(--book-dir) * -30deg)) rotateZ(var(--roll))}
  42%,58%{transform:perspective(1300px) rotateX(var(--tilt-x)) rotateY(var(--tilt-y)) rotateZ(var(--roll))}
  to{transform:perspective(1300px) rotateX(var(--tilt-x)) rotateY(calc(var(--tilt-y) + var(--book-dir) * 22deg)) rotateZ(var(--roll))}
}
@media (prefers-reduced-motion: reduce){
  .cologne-book-open,.cologne-page-turn{animation:none!important}
}
`

type PhoneMockupProps = {
  children?: React.ReactNode
  className?: string
  /** Clay finish of the device body. */
  frame?: PhoneFinish
  /**
   * Color of the status bar glyphs: `dark` on light screens, `light` on dark
   * ones. Use `none` for screenshots that already include the status bar,
   * Dynamic Island and home indicator.
   */
  statusBar?: "dark" | "light" | "none"
  /** Accessible description of what the screen shows. */
  label?: string
  /** Book-style open and scroll animations. */
  animate?: boolean
  /** Edge the phone turns around, like a book's spine. */
  hinge?: "left" | "right"
  /** Resting 3D angle in degrees around the vertical axis. */
  tilt?: number
  /** Resting lean in degrees around the horizontal axis (positive leans back). */
  tiltX?: number
  /** Delay (ms) before the open animation, to stagger groups of phones. */
  delay?: number
  /** Resting rotation in degrees around the axis facing you (positive turns clockwise). */
  roll?: number
}

function supportsWebGL() {
  try {
    const canvas = document.createElement("canvas")
    return Boolean(canvas.getContext("webgl2") ?? canvas.getContext("webgl"))
  } catch {
    return false
  }
}

export function PhoneMockup({
  screenshot,
  ...props
}: PhoneMockupProps & {
  /** Screenshot (393 × 852 or larger) shown on a real 3D iPhone. */
  screenshot?: string
}) {
  const [failed, setFailed] = React.useState(false)
  const [webgl, setWebgl] = React.useState(true)
  React.useEffect(() => setWebgl(supportsWebGL()), [])

  if (!screenshot || failed || !webgl) {
    return (
      <ClayPhone {...props} statusBar={screenshot ? "none" : props.statusBar}>
        {screenshot ? (
          <Image
            src={screenshot}
            alt=""
            fill
            sizes="(min-width: 1024px) 260px, 45vw"
            className="object-cover object-top"
          />
        ) : (
          props.children
        )}
      </ClayPhone>
    )
  }

  const { className, label, frame = "black", hinge, tilt, tiltX, roll, delay, animate } = props
  return (
    <div
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      className={cn("relative w-64 shrink-0", className)}
      style={{ aspectRatio: MODEL_ASPECT }}
    >
      <Phone3D
        screenshot={screenshot}
        finish={frame}
        hinge={hinge}
        tilt={tilt}
        tiltX={tiltX}
        roll={roll}
        delay={delay}
        animate={animate}
        onError={() => setFailed(true)}
      />
    </div>
  )
}

function ClayPhone({
  children,
  className,
  frame = "black",
  statusBar = "dark",
  label,
  animate = true,
  hinge = "left",
  tilt = 0,
  tiltX = 0,
  delay = 0,
  roll = 0,
}: PhoneMockupProps) {
  const ref = React.useRef<HTMLDivElement>(null)
  const [scale, setScale] = React.useState<number | null>(null)
  const [inView, setInView] = React.useState(!animate)
  const finish = finishes[frame]
  const edges = React.useMemo(() => edgeColors(finish), [finish])

  React.useLayoutEffect(() => {
    const node = ref.current
    if (!node) return
    // offsetWidth is the layout width, unaffected by rotate/3D transforms
    // applied to the phone or its parents.
    const update = () => setScale(node.offsetWidth / BASE_WIDTH)
    update()
    const observer = new ResizeObserver(update)
    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  React.useEffect(() => {
    const node = ref.current
    if (!animate || !node) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setInView(true)
          observer.disconnect()
        }
      },
      { threshold: 0.2 }
    )
    observer.observe(node)
    return () => observer.disconnect()
  }, [animate])

  const ready = scale !== null && inView

  return (
    <div
      ref={ref}
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      data-hinge={hinge}
      className={cn(
        "cologne-phone relative aspect-[300/640] w-64 shrink-0",
        animate && "cologne-page-turn",
        className
      )}
      style={
        tilt || tiltX || roll
          ? ({
              "--tilt-y": `${tilt}deg`,
              "--tilt-x": `${tiltX}deg`,
              "--roll": `${roll}deg`,
            } as React.CSSProperties)
          : undefined
      }
    >
      <style href="cologne-phone-mockup" precedence="medium">
        {motionCss}
      </style>
      <div
        className={cn(
          "cologne-3d absolute inset-0",
          ready ? animate && "cologne-book-open" : "opacity-0"
        )}
        style={animate && delay ? { animationDelay: `${delay}ms` } : undefined}
      >
        <div
          className="cologne-3d absolute top-0 left-0"
          style={{
            width: BASE_WIDTH,
            height: BASE_HEIGHT,
            transform: `scale(${scale ?? 1})`,
            transformOrigin: "top left",
          }}
        >
          {/* Body thickness: stacked layers, the deepest one casts the shadow. */}
          {Array.from({ length: DEPTH_LAYERS }, (_, i) => {
            const last = i === DEPTH_LAYERS - 1
            return (
              <div
                key={i}
                className="absolute inset-0 rounded-[52px]"
                style={{
                  background: edges[i],
                  transform: `translateZ(${-(i + 1) * LAYER_STEP}px)`,
                  boxShadow: last
                    ? "0 50px 80px -36px rgba(10,30,26,0.55), 0 16px 30px -16px rgba(10,30,26,0.3)"
                    : undefined,
                }}
              />
            )
          })}

          {/* Side buttons: raised pills on the left and right side faces. */}
          {[
            { side: "left", top: 112, height: 30 },
            { side: "left", top: 164, height: 52 },
            { side: "left", top: 228, height: 52 },
            { side: "right", top: 180, height: 78 },
          ].map((b) => (
            <span
              key={`${b.side}-${b.top}`}
              className="absolute rounded-[4px]"
              style={{
                top: b.top,
                height: b.height,
                width: DEPTH_LAYERS * LAYER_STEP * 0.5,
                left: b.side === "left" ? -2.5 : BASE_WIDTH + 2.5,
                background: finish.button,
                transformOrigin: "0 50%",
                transform: `translateZ(${-DEPTH_LAYERS * LAYER_STEP * 0.25}px) rotateY(90deg)`,
              }}
            />
          ))}

          {/* Front face: matte clay with a soft bevel. */}
          <div
            className="absolute inset-0 rounded-[52px] p-[11px]"
            style={{
              background: finish.face,
              boxShadow: `inset 3px 3px 5px ${finish.light}, inset -4px -6px 10px ${finish.shade}`,
            }}
          >
            {/* Recessed screen. */}
            <div className="relative size-full overflow-hidden rounded-[41px] bg-white shadow-[0_0_0_1.5px_rgba(0,0,0,0.12),inset_0_0_0_1px_rgba(0,0,0,0.04)]">
              <div className="absolute inset-0 flex flex-col">{children}</div>
              {statusBar !== "none" ? <StatusBar tone={statusBar} /> : null}
              {statusBar !== "none" ? (
                <div className="absolute top-[11px] left-1/2 h-[30px] w-[96px] -translate-x-1/2 rounded-full bg-black" />
              ) : null}
              {statusBar !== "none" ? (
                <div
                  className={cn(
                    "absolute bottom-[8px] left-1/2 h-[5px] w-[110px] -translate-x-1/2 rounded-full",
                    statusBar === "light" ? "bg-white/80" : "bg-black/80"
                  )}
                />
              ) : null}
              {/* Soft matte light falloff across the glass. */}
              <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(150deg,rgba(255,255,255,0.10)_0%,transparent_40%,rgba(0,0,0,0.06)_100%)]" />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

function StatusBar({ tone }: { tone: "dark" | "light" }) {
  const color = tone === "light" ? "text-white" : "text-[#111]"
  return (
    <div
      className={cn(
        "pointer-events-none absolute inset-x-0 top-0 flex h-[50px] items-center justify-between px-[28px] pt-[2px] text-[14px] font-semibold",
        color
      )}
    >
      <span>9:41</span>
      <span className="flex items-center gap-[5px]">
        <span className="flex items-end gap-[2px]">
          {[5, 7, 9, 11].map((h) => (
            <span key={h} className="w-[3px] rounded-[1px] bg-current" style={{ height: h }} />
          ))}
        </span>
        <svg viewBox="0 0 16 12" className="h-[11px] w-[15px]" fill="currentColor">
          <path d="M8 2.2c2.3 0 4.4.9 6 2.4l1.2-1.3A10.4 10.4 0 0 0 8 .4 10.4 10.4 0 0 0 .8 3.3L2 4.6a8.6 8.6 0 0 1 6-2.4Zm0 3.6c1.3 0 2.5.5 3.4 1.3l1.3-1.3A6.6 6.6 0 0 0 8 4a6.6 6.6 0 0 0-4.7 1.8l1.3 1.3c.9-.8 2.1-1.3 3.4-1.3Zm0 3.6c.4 0 .8.1 1.1.4L8 11.6 6.9 9.8c.3-.3.7-.4 1.1-.4Z" />
        </svg>
        <span className="relative flex h-[12px] w-[25px] items-center rounded-[4px] border border-current/40 p-[1.5px]">
          <span className="h-full w-[78%] rounded-[2px] bg-current" />
          <span className="absolute top-1/2 -right-[3px] h-[4px] w-[1.5px] -translate-y-1/2 rounded-r bg-current/40" />
        </span>
      </span>
    </div>
  )
}
