"use client"

import * as React from "react"
import { createPortal } from "react-dom"
import { Canvas, useFrame, useThree } from "@react-three/fiber"
import { PerspectiveCamera, useGLTF, useTexture, View } from "@react-three/drei"
import * as THREE from "three"
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js"

/**
 * 3D iPhone
 * ---------------------------------------------------------------------------
 * A real iPhone model (GLB) with your screenshot on its screen. Every phone on
 * the page renders through one shared, fixed WebGL canvas (drei <View>), so a
 * page with a dozen phones still uses a single GPU context.
 *
 * Load this through <PhoneMockup screenshot="…" />, which falls back to the
 * CSS clay phone when WebGL or the model is unavailable.
 */

export const PHONE_MODEL_URL = "/models/iphone-17-pro.glb"
/** Width / height of the model, so the layout box matches the device. */
export const PHONE_ASPECT = 0.4774

const SCREEN_MESH = "Object_49"
/** Extra room around the phone so rotations are never cut off. */
const BLEED_X = 0.75
const BLEED_Y = 0.25
const FOV = 20
const CAMERA_DISTANCE = (1 + 2 * BLEED_Y) / (2 * Math.tan(THREE.MathUtils.degToRad(FOV / 2)))

export type Phone3DFinish = "black" | "white" | "graphite" | "mint"

export type Phone3DProps = {
  screenshot: string
  finish?: Phone3DFinish
  hinge?: "left" | "right"
  tilt?: number
  tiltX?: number
  roll?: number
  delay?: number
  animate?: boolean
  label?: string
  onError?: () => void
}

/* -------------------------------------------------------------------------- */
/*  Shared stage                                                               */
/* -------------------------------------------------------------------------- */

// The first mounted phone hosts the canvas; the next one takes over if it leaves.
const hosts: number[] = []
const hostListeners = new Set<() => void>()
let hostSeq = 0
const emitHosts = () => hostListeners.forEach((l) => l())
const subscribeHosts = (l: () => void) => {
  hostListeners.add(l)
  return () => {
    hostListeners.delete(l)
  }
}

function useIsStageHost() {
  const [id] = React.useState(() => ++hostSeq)
  React.useEffect(() => {
    hosts.push(id)
    emitHosts()
    return () => {
      hosts.splice(hosts.indexOf(id), 1)
      emitHosts()
    }
  }, [id])
  return React.useSyncExternalStore(
    subscribeHosts,
    () => hosts[0] === id,
    () => false
  )
}

const EnvContext = React.createContext<THREE.Texture | null>(null)

function StudioEnvironment({ children }: { children: React.ReactNode }) {
  const gl = useThree((s) => s.gl)
  const env = React.useMemo(() => {
    const pmrem = new THREE.PMREMGenerator(gl)
    const texture = pmrem.fromScene(new RoomEnvironment(), 0.04).texture
    pmrem.dispose()
    return texture
  }, [gl])
  React.useEffect(() => () => env.dispose(), [env])
  return <EnvContext.Provider value={env}>{children}</EnvContext.Provider>
}

function PhoneStage() {
  return createPortal(
    <Canvas
      aria-hidden="true"
      dpr={[1, 2]}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      style={{ position: "fixed", inset: 0, zIndex: 30, pointerEvents: "none" }}
    >
      <StudioEnvironment>
        <View.Port />
      </StudioEnvironment>
    </Canvas>,
    document.body
  )
}

/* -------------------------------------------------------------------------- */
/*  Model                                                                      */
/* -------------------------------------------------------------------------- */

type FinishSpec = { light: THREE.Color; dark: THREE.Color; metal: number; rough: number }

const finishes: Record<Phone3DFinish, FinishSpec> = {
  black: { light: new THREE.Color("#3a3b3e"), dark: new THREE.Color("#0f1011"), metal: 0.85, rough: 0.32 },
  white: { light: new THREE.Color("#f2f1ed"), dark: new THREE.Color("#b9b8b3"), metal: 0.55, rough: 0.3 },
  graphite: { light: new THREE.Color("#6b6e72"), dark: new THREE.Color("#2b2d30"), metal: 0.85, rough: 0.3 },
  mint: { light: new THREE.Color("#a9e6da"), dark: new THREE.Color("#3f8a7b"), metal: 0.6, rough: 0.32 },
}

const hsl = { h: 0, s: 0, l: 0 }
/** The source model is "cosmic orange"; these are the parts we recolor. */
function isBodyColor(color: THREE.Color) {
  color.getHSL(hsl)
  return hsl.s > 0.45 && hsl.h < 0.11 && hsl.l > 0.004
}

const materialCache = new Map<string, THREE.Material>()

function recolor(material: THREE.Material, finish: Phone3DFinish): THREE.Material {
  const m = material as THREE.MeshStandardMaterial
  if (!m.color || !isBodyColor(m.color)) return material
  const key = `${material.uuid}:${finish}`
  const cached = materialCache.get(key)
  if (cached) return cached
  const spec = finishes[finish]
  const next = m.clone()
  const lum = 0.2126 * m.color.r + 0.7152 * m.color.g + 0.0722 * m.color.b
  const t = THREE.MathUtils.clamp(lum / 0.32, 0, 1)
  next.color.copy(spec.dark).lerp(spec.light, t)
  if (m.metalness > 0.5) {
    next.metalness = spec.metal
    next.roughness = spec.rough
  }
  materialCache.set(key, next)
  return next
}

function fitTexture(texture: THREE.Texture, screenAspect: number) {
  const image = texture.image as { width: number; height: number } | undefined
  if (!image?.width) return
  const imageAspect = image.width / image.height
  texture.colorSpace = THREE.SRGBColorSpace
  texture.anisotropy = 8
  texture.repeat.set(1, 1)
  texture.offset.set(0, 0)
  if (imageAspect > screenAspect) {
    texture.repeat.x = screenAspect / imageAspect
    texture.offset.x = (1 - texture.repeat.x) / 2
  } else {
    texture.repeat.y = imageAspect / screenAspect
    texture.offset.y = 1 - texture.repeat.y
  }
  texture.needsUpdate = true
}

function buildPhone(source: THREE.Object3D, finish: Phone3DFinish, texture: THREE.Texture) {
  const model = source.clone(true)
  const root = new THREE.Group()
  root.add(model)
  root.updateMatrixWorld(true)

  const box = new THREE.Box3().setFromObject(model)
  const size = box.getSize(new THREE.Vector3())
  const center = box.getCenter(new THREE.Vector3())
  model.position.sub(center)
  root.scale.setScalar(1 / size.y)
  root.updateMatrixWorld(true)

  let screen: THREE.Mesh | null = null
  model.traverse((node) => {
    const mesh = node as THREE.Mesh
    if (!mesh.isMesh) return
    if (mesh.name === SCREEN_MESH) {
      screen = mesh
      return
    }
    mesh.material = Array.isArray(mesh.material)
      ? mesh.material.map((m) => recolor(m, finish))
      : recolor(mesh.material, finish)
  })

  if (screen) {
    const mesh = screen as THREE.Mesh
    // Planar UVs across the screen, measured in the phone's own upright space.
    const geometry = mesh.geometry.clone()
    const position = geometry.attributes.position
    const toRoot = new THREE.Matrix4()
      .copy(root.matrixWorld)
      .invert()
      .multiply(mesh.matrixWorld)
    const v = new THREE.Vector3()
    const points: [number, number][] = []
    let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity
    for (let i = 0; i < position.count; i++) {
      v.fromBufferAttribute(position, i).applyMatrix4(toRoot)
      points.push([v.x, v.y])
      minX = Math.min(minX, v.x)
      maxX = Math.max(maxX, v.x)
      minY = Math.min(minY, v.y)
      maxY = Math.max(maxY, v.y)
    }
    const uv = new Float32Array(position.count * 2)
    points.forEach(([x, y], i) => {
      uv[i * 2] = (x - minX) / (maxX - minX)
      uv[i * 2 + 1] = (y - minY) / (maxY - minY)
    })
    geometry.setAttribute("uv", new THREE.BufferAttribute(uv, 2))
    mesh.geometry = geometry
    fitTexture(texture, (maxX - minX) / (maxY - minY))
    mesh.material = new THREE.MeshBasicMaterial({ map: texture, toneMapped: false })
  }

  return root
}

/* -------------------------------------------------------------------------- */
/*  One phone                                                                  */
/* -------------------------------------------------------------------------- */

const ease = (t: number) => 1 - Math.pow(1 - THREE.MathUtils.clamp(t, 0, 1), 3)
const smooth = (t: number) => {
  const x = THREE.MathUtils.clamp(t, 0, 1)
  return x * x * (3 - 2 * x)
}
const rad = THREE.MathUtils.degToRad

function PhoneScene({
  screenshot,
  finish,
  hinge,
  tilt,
  tiltX,
  roll,
  boxRef,
  startAt,
  motion,
}: {
  screenshot: string
  finish: Phone3DFinish
  hinge: "left" | "right"
  tilt: number
  tiltX: number
  roll: number
  boxRef: React.RefObject<HTMLDivElement | null>
  startAt: React.RefObject<number | null>
  motion: boolean
}) {
  const env = React.useContext(EnvContext)
  const scene = useThree((s) => s.scene)
  const { scene: model } = useGLTF(PHONE_MODEL_URL, false, true)
  const texture = useTexture(screenshot)
  const phone = React.useMemo(() => buildPhone(model, finish, texture), [model, finish, texture])
  const pivot = React.useRef<THREE.Group>(null)

  React.useLayoutEffect(() => {
    scene.environment = env
    scene.environmentIntensity = 0.9
    // Views can overlap: start each one with a clean depth buffer.
    scene.onBeforeRender = (renderer) => renderer.clearDepth()
  }, [scene, env])

  const dir = hinge === "left" ? 1 : -1
  const hingeX = (dir * -PHONE_ASPECT) / 2
  const rest = React.useMemo(
    () => new THREE.Euler(rad(-tiltX), rad(tilt), rad(-roll), "XYZ"),
    [tiltX, tilt, roll]
  )

  useFrame(() => {
    const group = pivot.current
    const box = boxRef.current
    if (!group || !box) return

    let open = 1
    let turn = 0
    if (motion) {
      const start = startAt.current
      open = start === null ? 0 : ease((performance.now() - start) / 1100)
      const rect = box.getBoundingClientRect()
      const vh = window.innerHeight
      const p = THREE.MathUtils.clamp(
        (rect.top + rect.height / 2 - vh / 2) / (vh / 2 + rect.height / 2),
        -1,
        1
      )
      turn = p > 0 ? -30 * smooth((p - 0.16) / 0.84) : 22 * smooth((-p - 0.16) / 0.84)
    }

    // Book motion turns the phone on its spine; the resting pose sits around its center.
    group.visible = open > 0
    group.rotation.y = rad(dir * (turn - 82 * (1 - open)))
    group.scale.setScalar(0.92 + 0.08 * open)
  })

  return (
    <>
      <PerspectiveCamera makeDefault fov={FOV} position={[0, 0, CAMERA_DISTANCE]} near={0.1} far={20} />
      <ambientLight intensity={0.35} />
      <directionalLight position={[2.5, 4, 5]} intensity={1.4} />
      <directionalLight position={[-4, 1, 2]} intensity={0.5} color="#dfe9ff" />
      <group rotation={rest}>
        <group ref={pivot} position={[hingeX, 0, 0]} visible={false}>
          <group position={[-hingeX, 0, 0]}>
            <primitive object={phone} />
          </group>
        </group>
      </group>
    </>
  )
}

class SceneErrorBoundary extends React.Component<
  { onError?: () => void; children: React.ReactNode },
  { failed: boolean }
> {
  state = { failed: false }
  static getDerivedStateFromError() {
    return { failed: true }
  }
  componentDidCatch() {
    this.props.onError?.()
  }
  render() {
    return this.state.failed ? null : this.props.children
  }
}

export function Phone3D({
  screenshot,
  finish = "black",
  hinge = "left",
  tilt = 0,
  tiltX = 0,
  roll = 0,
  delay = 0,
  animate = true,
  onError,
}: Phone3DProps) {
  const isHost = useIsStageHost()
  const boxRef = React.useRef<HTMLDivElement>(null)
  const startAt = React.useRef<number | null>(null)
  const [motion] = React.useState(
    () => animate && !window.matchMedia("(prefers-reduced-motion: reduce)").matches
  )

  React.useEffect(() => {
    const node = boxRef.current
    if (!node) return
    if (!motion) {
      startAt.current = 0
      return
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && startAt.current === null) {
          startAt.current = performance.now() + delay
          observer.disconnect()
        }
      },
      { threshold: 0.2 }
    )
    observer.observe(node)
    return () => observer.disconnect()
  }, [motion, delay])

  return (
    <div ref={boxRef} className="absolute inset-0 overflow-clip">
      <View
        className="pointer-events-none absolute"
        style={{
          left: `${-BLEED_X * 100}%`,
          right: `${-BLEED_X * 100}%`,
          top: `${-BLEED_Y * 100}%`,
          bottom: `${-BLEED_Y * 100}%`,
        }}
      >
        <SceneErrorBoundary onError={onError}>
          <React.Suspense fallback={null}>
            <PhoneScene
              screenshot={screenshot}
              finish={finish}
              hinge={hinge}
              tilt={tilt}
              tiltX={tiltX}
              roll={roll}
              boxRef={boxRef}
              startAt={startAt}
              motion={motion}
            />
          </React.Suspense>
        </SceneErrorBoundary>
      </View>
      {isHost ? <PhoneStage /> : null}
    </div>
  )
}

useGLTF.preload(PHONE_MODEL_URL, false, true)
