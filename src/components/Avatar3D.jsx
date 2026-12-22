import { createElement, useEffect, useMemo, useRef } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { Float32BufferAttribute, Matrix4, PMREMGenerator, ShapeGeometry, SphereGeometry, CanvasTexture, Quaternion, SRGBColorSpace, Shape, Vector3 } from 'three'
import { setTouchPoints, getTargets, consumeHit } from './robotTouch'
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js'

// A friendly 3D robot built from primitives: boxy metal head, LED visor eyes that
// follow the cursor, a speech-meter mouth, antenna and chest core.
// Brushed-metal finish with studio reflections.

const ACCENT = '#3b82f6'
const SKIN = '#d9e1ea'
const TEE = '#1e90ff'
const TEE_DARK = '#0b5fc0'
const SHORTS = '#3a4252'

// ── helpers ──────────────────────────────────────────────────────────────────


const INK = '#150c05'

/** Glossy toy-plastic finish. */
function Surface({ color }) {
  const metal = color === SKIN
  return <meshPhysicalMaterial color={color} metalness={metal ? 0.8 : 0.25} roughness={metal ? 0.26 : 0.38} clearcoat={0.85} clearcoatRoughness={0.2} />
}

/** A shadow-casting mesh from a [geometryTag, args] pair. */
function Part({ geo, color, ol = 0, children, ...props }) {
  const [tag, args] = geo
  return (
    <mesh {...props}>
      {createElement(tag, { args })}
      <Surface color={color} />
      {ol > 0 && (
        <mesh scale={ol}>
          {createElement(tag, { args })}
          <meshBasicMaterial color={INK} side={BackSide} />
        </mesh>
      )}
      {children}
    </mesh>
  )
}

/** A capsule running between two points. */
function Limb({ from, to, radius, color }) {
  const { position, quaternion, length } = useMemo(() => {
    const a = new Vector3(...from)
    const b = new Vector3(...to)
    const dir = b.clone().sub(a)
    const len = dir.length()
    return {
      position: a.clone().add(b).multiplyScalar(0.5).toArray(),
      quaternion: new Quaternion().setFromUnitVectors(new Vector3(0, 1, 0), dir.normalize()),
      length: Math.max(0.01, len - radius * 2),
    }
  }, [from, to, radius])

  return <Part geo={['capsuleGeometry', [radius, length, 8, 24]]} color={color} position={position} quaternion={quaternion} />
}

function roundedRect(w, h, r) {
  const s = new Shape()
  const x = -w / 2
  const y = -h / 2
  s.moveTo(x + r, y)
  s.lineTo(x + w - r, y)
  s.quadraticCurveTo(x + w, y, x + w, y + r)
  s.lineTo(x + w, y + h - r)
  s.quadraticCurveTo(x + w, y + h, x + w - r, y + h)
  s.lineTo(x + r, y + h)
  s.quadraticCurveTo(x, y + h, x, y + h - r)
  s.lineTo(x, y + r)
  s.quadraticCurveTo(x, y, x + r, y)
  return s
}


// ── face pieces ──────────────────────────────────────────────────────────────

function Panel({ w, h, r, depth, color, ...props }) {
  const shape = useMemo(() => roundedRect(w, h, r), [w, h, r])
  return (
    <mesh {...props}>
      <extrudeGeometry args={[shape, { depth, bevelEnabled: true, bevelThickness: 0.012, bevelSize: 0.012, bevelSegments: 3, curveSegments: 16 }]} />
      <meshBasicMaterial color={color} />
    </mesh>
  )
}

const LED = '#5ff3ff'

/** Glass glints that only catch the light in the top-left and bottom-right corners. */
function glareTexture() {
  const canvas = document.createElement('canvas')
  canvas.width = 512
  canvas.height = 256
  const ctx = canvas.getContext('2d')
  const glint = (x, y, radius, alpha) => {
    const g = ctx.createRadialGradient(x, y, 0, x, y, radius)
    g.addColorStop(0, `rgba(255,255,255,${alpha})`)
    g.addColorStop(0.35, `rgba(255,255,255,${alpha * 0.35})`)
    g.addColorStop(1, 'rgba(255,255,255,0)')
    ctx.fillStyle = g
    ctx.fillRect(0, 0, 512, 256)
  }
  glint(26, 22, 130, 0.5)
  glint(488, 236, 95, 0.3)
  const t = new CanvasTexture(canvas)
  t.colorSpace = SRGBColorSpace
  return t
}

/** Glass overlay for a rounded panel. */
function Glare({ w, h, r, map, ...props }) {
  const geo = useMemo(() => {
    const g = new ShapeGeometry(roundedRect(w, h, r), 16)
    const p = g.attributes.position
    const uv = []
    for (let i = 0; i < p.count; i++) uv.push(p.getX(i) / w + 0.5, p.getY(i) / h + 0.5)
    g.setAttribute('uv', new Float32BufferAttribute(uv, 2))
    return g
  }, [w, h, r])
  return (
    <mesh geometry={geo} renderOrder={5} {...props}>
      <meshBasicMaterial map={map} transparent depthWrite={false} toneMapped={false} />
    </mesh>
  )
}

/** Shared excitement level (0-1), raised while the cursor hovers the character. */
const mood = { excite: 0 }

/** The LED mouth: a row of bars that dances like a speech meter. */
const BARS = [0.1, 0.2, 0.32, 0.44, 0.5, 0.44, 0.32, 0.2, 0.1]
function Mouth({ glare }) {
  const bars = useRef([])
  const calm = useRef(false)
  useEffect(() => {
    calm.current = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  }, [])
  useFrame((state) => {
    const t = state.clock.elapsedTime
    const burst = 0.5 + 0.5 * Math.sin(t * 1.3)
    bars.current.forEach((bar, i) => {
      if (!bar) return
      const talk = calm.current ? 0.8 : 0.25 + 0.75 * Math.abs(Math.sin(t * 7 + i * 1.7)) * (0.35 + 0.65 * burst) + mood.excite * 0.4
      bar.scale.y = Math.max(0.15, Math.min(1.1, talk))
    })
  })
  return (
    <group position={[0, -0.66, 0.74]}>
      <Panel w={0.9} h={0.34} r={0.12} depth={0.05} color="#070d1c" position={[0, 0, 0]} />
      {BARS.map((h, i) => (
        <mesh key={i} ref={(n) => (bars.current[i] = n)} position={[(i - 4) * 0.095, 0, 0.1]} scale={[1, 1, 1]}>
          <boxGeometry args={[0.055, h * 0.55, 0.03]} />
          <meshBasicMaterial color={LED} />
        </mesh>
      ))}
      <Glare w={0.88} h={0.32} r={0.11} map={glare} position={[0, 0, 0.13]} />
    </group>
  )
}

/** A glowing LED eye on the visor; it slides to look at the cursor. */
function Eye({ x, pupilsRef }) {
  return (
    <group position={[x, 0.14, 0.855]}>
      <group ref={(node) => node && pupilsRef.current.push(node)}>
        <mesh>
          <boxGeometry args={[0.26, 0.3, 0.04]} />
          <meshBasicMaterial color={LED} />
        </mesh>
        <mesh position={[0, 0, -0.01]}>
          <boxGeometry args={[0.4, 0.44, 0.03]} />
          <meshBasicMaterial color={LED} transparent opacity={0.16} depthWrite={false} />
        </mesh>
        <mesh position={[0.07, 0.08, 0.03]}>
          <boxGeometry args={[0.055, 0.055, 0.02]} />
          <meshBasicMaterial color="#ffffff" />
        </mesh>
      </group>
    </group>
  )
}

/** A rounded, boxy robot head. */
function buildHeadGeometry() {
  const g = new SphereGeometry(1, 96, 72)
  const p = g.attributes.position
  const e = 0.6
  const sp = (v) => Math.sign(v) * Math.pow(Math.abs(v), e)
  for (let i = 0; i < p.count; i++) {
    const x = sp(p.getX(i)) * 0.96
    const y = sp(p.getY(i)) * 0.95 - 0.05
    const z = sp(p.getZ(i)) * 0.8
    p.setXYZ(i, x, y, z)
  }
  g.computeVertexNormals()
  return g
}

function HeadShell() {
  const geo = useMemo(() => buildHeadGeometry(), [])
  return (
    <mesh geometry={geo}>
      <Surface color={SKIN} />
    </mesh>
  )
}

function Head({ headRef, pupilsRef }) {
  const beacon = useRef()
  const glare = useMemo(() => glareTexture(), [])
  useFrame((state) => {
    if (beacon.current) beacon.current.scale.setScalar(1 + 0.18 * Math.sin(state.clock.elapsedTime * 3.2) + mood.excite * 0.3)
  })
  return (
    <group ref={headRef} position={[0, 1.7, 0]} scale={0.84}>
      <HeadShell />
      {/* ear discs */}
      {[-1, 1].map((s) => (
        <group key={`ear${s}`} position={[s * 0.98, -0.02, 0]} rotation={[0, 0, Math.PI / 2]}>
          <Part geo={['cylinderGeometry', [0.22, 0.22, 0.16, 32]]} color={SHORTS} />
          <mesh position={[0, s * 0.09, 0]}>
            <cylinderGeometry args={[0.1, 0.1, 0.03, 24]} />
            <meshBasicMaterial color={LED} />
          </mesh>
        </group>
      ))}
      {/* antenna */}
      <Part geo={['cylinderGeometry', [0.035, 0.05, 0.34, 16]]} color={SHORTS} position={[0, 1.02, 0]} />
      <mesh ref={beacon} position={[0, 1.26, 0]}>
        <sphereGeometry args={[0.1, 24, 18]} />
        <meshBasicMaterial color={LED} />
      </mesh>
      {/* visor with LED eyes */}
      <Panel w={1.5} h={0.66} r={0.28} depth={0.06} color="#070d1c" position={[0, 0.14, 0.8]} />
      <Eye x={-0.32} pupilsRef={pupilsRef} />
      <Eye x={0.32} pupilsRef={pupilsRef} />
      <Glare w={1.46} h={0.62} r={0.26} map={glare} position={[0, 0.14, 0.915]} />
      <Mouth glare={glare} />
    </group>
  )
}

// ── hands ────────────────────────────────────────────────────────────────────

/** One finger: two capsule segments that can curl toward the palm (+z). */
function Finger({ x, len, curl }) {
  const r = 0.037
  const a = len * 0.55
  const b = len * 0.45
  return (
    <group position={[x, 0.1, 0]} rotation={[0, 0, -x * 1.5]}>
      <group rotation={[curl * 0.55, 0, 0]}>
        <Part geo={['capsuleGeometry', [r, a, 6, 14]]} color={SKIN} position={[0, a / 2 + r, 0]} />
        <group position={[0, a + r, 0]} rotation={[curl * 0.95, 0, 0]}>
          <Part geo={['capsuleGeometry', [r * 0.92, b, 6, 14]]} color={SKIN} position={[0, b / 2 + r * 0.9, 0]} />
        </group>
      </group>
    </group>
  )
}

const FINGERS = [
  [-0.095, 0.15],
  [-0.032, 0.185],
  [0.032, 0.17],
  [0.095, 0.13],
]

/** A hand with palm, four fingers and a thumb. Fingers point +y, palm faces +z. */
function Hand({ position, rotation, curl = 0.2, side = 1, scale = 1 }) {
  return (
    <group position={position} rotation={rotation} scale={scale}>
      <Part geo={['sphereGeometry', [0.15, 28, 20]]} color={SKIN} scale={[1.02, 1.05, 0.55]} />
      {FINGERS.map(([x, len]) => (
        <Finger key={x} x={x} len={len} curl={curl} />
      ))}
      <group position={[side * 0.13, -0.03, 0.03]} rotation={[0.25, 0, -side * 0.85]}>
        <Part geo={['capsuleGeometry', [0.042, 0.07, 6, 14]]} color={SKIN} position={[0, 0.06, 0]} />
        <group position={[0, 0.12, 0]} rotation={[curl * 0.8, 0, side * 0.2]}>
          <Part geo={['capsuleGeometry', [0.038, 0.06, 6, 14]]} color={SKIN} position={[0, 0.05, 0]} />
        </group>
      </group>
    </group>
  )
}

// ── body ─────────────────────────────────────────────────────────────────────

function NaykLogo() {
  const texture = useMemo(() => {
    const canvas = document.createElement('canvas')
    canvas.width = 256
    canvas.height = 128
    const ctx = canvas.getContext('2d')
    const g = ctx.createRadialGradient(128, 64, 4, 128, 64, 56)
    g.addColorStop(0, '#ffffff')
    g.addColorStop(0.3, '#5ff3ff')
    g.addColorStop(1, 'rgba(95,243,255,0)')
    ctx.fillStyle = g
    ctx.beginPath()
    ctx.arc(128, 64, 56, 0, Math.PI * 2)
    ctx.fill()
    ctx.lineWidth = 8
    ctx.strokeStyle = '#0a1224'
    ctx.beginPath()
    ctx.arc(128, 64, 38, 0, Math.PI * 2)
    ctx.stroke()
    const t = new CanvasTexture(canvas)
    t.colorSpace = SRGBColorSpace
    return t
  }, [])
  return (
    <mesh position={[0, 0.42, 0.345]}>
      <planeGeometry args={[0.74, 0.37]} />
      <meshBasicMaterial map={texture} transparent />
    </mesh>
  )
}

const S_L = [-0.56, 0.72, 0.05] // shoulder, waving arm (screen left)
const S_R = [0.56, 0.72, 0.05] // shoulder, relaxed arm (screen right)

/** A two-bone arm (upper arm, elbow, forearm, hand) posed every frame by inverse kinematics. */
function ReachArm({ side, shoulder, slot }) {
  const { upper, upperLen, elbow, fore, foreLen, hand } = slot
  return (
    <>
      <Part geo={['sphereGeometry', [0.2, 24, 18]]} color={SHORTS} position={shoulder} />
      <group ref={upper} position={shoulder}>
        <Part geo={['cylinderGeometry', [0.2, 0.17, 0.3, 20]]} color={TEE} position={[0, -0.15, 0]} />
        <group ref={upperLen} position={[0, -0.3, 0]}>
          <mesh position={[0, -0.5, 0]}>
            <cylinderGeometry args={[0.11, 0.11, 1, 16]} />
            <Surface color={SKIN} />
          </mesh>
        </group>
      </group>
      <group ref={elbow}>
        <Part geo={['sphereGeometry', [0.14, 20, 16]]} color={SHORTS} />
      </group>
      <group ref={fore}>
        <group ref={foreLen}>
          <mesh position={[0, -0.5, 0]}>
            <cylinderGeometry args={[0.1, 0.1, 1, 16]} />
            <Surface color={SKIN} />
          </mesh>
        </group>
      </group>
      <group ref={hand}>
        <Hand curl={0.7} side={-side} scale={1.05} />
      </group>
    </>
  )
}

function Body({ arms, legRefs }) {
  return (
    <>
      <Part geo={['cylinderGeometry', [0.24, 0.28, 0.6, 28]]} color={SHORTS} position={[0, 1.0, 0]} />
      <Part geo={['cylinderGeometry', [0.3, 0.3, 0.07, 28]]} color={SKIN} position={[0, 1.2, 0]} />
      <Part geo={['cylinderGeometry', [0.58, 0.5, 1.05, 32]]} color={SKIN} position={[0, 0.22, 0]} scale={[1, 1, 0.55]} />
      <Part geo={['boxGeometry', [0.72, 0.6, 0.07]]} color={TEE} position={[0, 0.42, 0.3]} />
      {[0.12, 0.24].map((dy) => (
        <Part key={dy} geo={['boxGeometry', [0.5, 0.035, 0.05]]} color={SHORTS} position={[0, -0.05 - dy, 0.3]} />
      ))}
      <Part geo={['cylinderGeometry', [0.3, 0.64, 0.34, 32]]} color={SKIN} position={[0, 0.9, 0]} scale={[1, 1, 0.5]} />
      <mesh position={[0, 0.84, 0.02]} rotation={[Math.PI / 2, 0, 0]} scale={[1, 0.8, 1]}>
        <torusGeometry args={[0.22, 0.045, 12, 36]} />
        <meshPhysicalMaterial color={TEE_DARK} roughness={0.35} clearcoat={0.8} clearcoatRoughness={0.2} />
      </mesh>
      <NaykLogo />
      <Part geo={['cylinderGeometry', [0.5, 0.53, 0.55, 40]]} color={SHORTS} position={[0, -0.5, 0]} scale={[1, 1, 0.64]} />
      {[-1, 1].map((s) => {
        const i = s > 0 ? 1 : 0
        const knee = [s * 0.27, -1.38, 0]
        const ankle = [s * 0.28, -2.0, 0.02]
        return (
          <group key={s} ref={(n) => (legRefs.current.hip[i] = n)} position={[s * 0.26, -0.75, 0]}>
            <group position={[-s * 0.26, 0.75, 0]}>
              <Limb from={[s * 0.26, -0.75, 0]} to={[s * 0.27, -1.3, 0]} radius={0.15} color={SKIN} />
              <Part geo={['sphereGeometry', [0.17, 24, 18]]} color={SHORTS} position={knee} />
              <group ref={(n) => (legRefs.current.shin[i] = n)} position={knee}>
                <group position={[-knee[0], -knee[1], -knee[2]]}>
                  <Limb from={[s * 0.27, -1.4, 0]} to={ankle} radius={0.13} color={SKIN} />
                  <group ref={(n) => (legRefs.current.foot[i] = n)} position={ankle}>
                    <group position={[-ankle[0], -ankle[1], -ankle[2]]}>
                      <Part geo={['sphereGeometry', [0.13, 20, 16]]} color={SHORTS} position={ankle} />
                      <Part geo={['boxGeometry', [0.36, 0.2, 0.66]]} color={TEE} position={[s * 0.28, -2.1, 0.12]} />
                      <Part geo={['boxGeometry', [0.3, 0.12, 0.16]]} color={SHORTS} position={[s * 0.28, -2.15, 0.46]} />
                    </group>
                  </group>
                </group>
              </group>
            </group>
          </group>
        )
      })}

      {/* both arms are telescoping and aimed at the ball every frame */}
      <ReachArm side={-1} shoulder={S_L} slot={arms.L} />
      <ReachArm side={1} shoulder={S_R} slot={arms.R} />
    </>
  )
}

// ── scene ────────────────────────────────────────────────────────────────────

function StudioEnvironment() {
  const gl = useThree((state) => state.gl)
  const texture = useMemo(() => {
    const pmrem = new PMREMGenerator(gl)
    const room = new RoomEnvironment()
    const target = pmrem.fromScene(room, 0.04)
    pmrem.dispose()
    room.dispose()
    return target.texture
  }, [gl])
  return <primitive object={texture} attach="environment" />
}

/** A basketball with seam lines. */
function Ball({ ballRef }) {
  const map = useMemo(() => {
    const canvas = document.createElement('canvas')
    canvas.width = 512
    canvas.height = 256
    const ctx = canvas.getContext('2d')
    ctx.fillStyle = '#e8742a'
    ctx.fillRect(0, 0, 512, 256)
    ctx.strokeStyle = '#2a1408'
    ctx.lineWidth = 7
    ;[128, 384].forEach((x) => {
      ctx.beginPath()
      ctx.moveTo(x, 0)
      ctx.lineTo(x, 256)
      ctx.stroke()
    })
    ctx.beginPath()
    ctx.moveTo(0, 128)
    ctx.lineTo(512, 128)
    ctx.stroke()
    ;[0, 256, 512].forEach((x) => {
      ctx.beginPath()
      ctx.arc(x, 128, 70, -Math.PI / 2, Math.PI / 2)
      ctx.stroke()
      ctx.beginPath()
      ctx.arc(x, 128, 70, Math.PI / 2, (3 * Math.PI) / 2)
      ctx.stroke()
    })
    const t = new CanvasTexture(canvas)
    t.colorSpace = SRGBColorSpace
    return t
  }, [])
  return (
    <mesh ref={ballRef} position={[0.46, -0.4, 0.3]}>
      <sphereGeometry args={[0.2, 32, 24]} />
      <meshPhysicalMaterial map={map} roughness={0.55} clearcoat={0.3} />
    </mesh>
  )
}

const DOWN = new Vector3(0, -1, 0)
const vS = new Vector3()
const vT = new Vector3()
const vV = new Vector3()
const vE = new Vector3()
const vP = new Vector3()
const vF = new Vector3()
const vX = new Vector3()
const vN = new Vector3(0, -1, 0)
const aim = new Vector3()
const m4 = new Matrix4()
const vTp = new Vector3()

function Character() {
  const root = useRef()
  const head = useRef()
  const pupils = useRef([])
  const pointer = useRef({ x: 0, y: 0 })
  const gl = useThree((state) => state.gl)
  const reduceMotion = useRef(false)
  const flip = useRef()
  const body = useRef()
  const neck = useRef()
  const arms = useMemo(() => {
    const slot = () => ({ upper: { current: null }, upperLen: { current: null }, elbow: { current: null }, fore: { current: null }, foreLen: { current: null }, hand: { current: null } })
    return { L: slot(), R: slot() }
  }, [])
  const ball = useRef()
  const drift = useRef(0)
  const prevPts = useRef([])
  const throwRef = useRef({ phase: 'hold', t: 0, next: 4, w: 1, tx: 0, ty: 0, tz: 0.7 })
  const ballState = useRef({ x: 0.3, y: 0.7, z: 0.7, vx: 0, vy: 0, vz: 0 })
  const legs = useRef({ hip: [], shin: [], foot: [] })
  const phase = useRef(0)
  const energy = useRef(0)
  const lastMove = useRef(-1e9)
  const blink = useRef({ next: 2, start: -1 })
  const hover = useRef(false)
  const jump = useRef({ pending: false, start: -10 })

  useEffect(() => {
    reduceMotion.current = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const onMove = (e) => {
      lastMove.current = performance.now()
      // relative to the character, so the eyes look straight at the cursor
      const box = gl.domElement.getBoundingClientRect()
      const cx = box.left + box.width / 2
      const cy = box.top + box.height * 0.35
      pointer.current.x = Math.max(-1, Math.min(1, (e.clientX - cx) / (window.innerWidth * 0.4)))
      pointer.current.y = Math.max(-1, Math.min(1, (e.clientY - cy) / (window.innerHeight * 0.4)))
    }
    window.addEventListener('pointermove', onMove)
    return () => window.removeEventListener('pointermove', onMove)
  }, [gl])

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime
    const calm = reduceMotion.current
    const ease = Math.min(1, delta * 4)
    const px = calm ? 0 : pointer.current.x
    const py = calm ? 0 : pointer.current.y

    // dance: a steady beat drives bounce, hip sway, alternating arm pumps, head bob and stepping feet
    // it only dances while the cursor is moving, and settles when the cursor stops
    const moving = performance.now() - lastMove.current < 300
    energy.current += ((moving ? 1 : 0) - energy.current) * Math.min(1, delta * (moving ? 8 : 2.5))
    const tempo = 11.5 * (1 + mood.excite * 0.35)
    phase.current += delta * tempo * energy.current
    const ph = phase.current
    const beat = Math.sin(ph / 2) // one full sway per two bounces
    const on = calm ? 0 : energy.current

    // hover excitement and click-to-jump
    mood.excite += ((hover.current && !calm ? 1 : 0) - mood.excite) * ease
    if (jump.current.pending) {
      jump.current.pending = false
      jump.current.start = t
    }
    let air = 0
    if (flip.current) {
      const k = (t - jump.current.start) / 0.9
      air = k >= 0 && k < 1 ? Math.sin(Math.PI * k) : 0
      flip.current.position.y = air * 0.6
      flip.current.rotation.y = k >= 0 && k < 1 ? Math.PI * 2 * (k * k * (3 - 2 * k)) : 0
      flip.current.scale.set(1 + 0.08 * Math.max(0, 0.15 - k) * 5 * (k >= 0 ? 1 : 0), 1 - 0.08 * Math.max(0, 0.15 - k) * 5 * (k >= 0 ? 1 : 0), 1)
    }
    if (root.current) {
      root.current.rotation.z += (-px * 0.07 + (calm ? 0 : Math.sin(t * 0.55) * 0.035) - root.current.rotation.z) * ease
      root.current.rotation.x = calm ? 0 : Math.sin(t * 0.7 + 1) * 0.03
      const targetY = px * 0.5 + (calm ? 0 : Math.sin(t * 0.6) * 0.08)
      root.current.rotation.y += (targetY - root.current.rotation.y) * ease
      root.current.position.y = -0.85 + (calm ? 0 : Math.sin(t * 0.9) * 0.16 + 0.08)
    }
    if (head.current) {
      head.current.rotation.y += (px * 0.35 - head.current.rotation.y) * ease
      head.current.rotation.x += (py * 0.22 - head.current.rotation.x) * ease
    }
    // blink every few seconds (sometimes twice), squashing the LEDs flat
    const b = blink.current
    if (t >= b.next && b.start < 0) b.start = t
    let lid = 1
    if (b.start >= 0) {
      const k = (t - b.start) / 0.18
      if (k >= 1) {
        b.start = -1
        b.next = t + (Math.random() < 0.25 ? 0.25 : 2 + Math.random() * 3.5)
      } else {
        lid = Math.max(0.06, Math.abs(1 - 2 * k))
      }
    }
    // the whole body reacts: torso sways and twists, the free arm lifts when the cursor is above or hovering
    if (body.current) {
      body.current.rotation.y += (px * 0.18 + Math.sin(ph / 2 + 1) * 0.12 * on - body.current.rotation.y) * Math.min(1, delta * 10)
      body.current.rotation.z += (-px * 0.1 + beat * 0.12 * on - body.current.rotation.z) * Math.min(1, delta * 10)
      body.current.position.x += (px * 0.1 - body.current.position.x) * ease
    }
    // keep the head centred on the neck while the torso sways
    if (neck.current && body.current) {
      neck.current.position.x = body.current.position.x - body.current.rotation.z * 0.72
    }
    if (root.current && on) root.current.position.y += Math.abs(Math.sin(ph / 2)) * 0.09 * on
    if (head.current && on) head.current.rotation.z = Math.sin(ph / 2 + 0.6) * 0.14 * on
    // zero gravity: the ball floats after the cursor on a loose spring and the hands reach out to catch it
    drift.current += delta * (calm ? 0.3 : 1)
    const bs = ballState.current
    const dt = Math.min(delta, 0.05)
    // catch, wind up and throw the ball at one of the floating elements, which shatters on impact
    const th = throwRef.current
    if (th.phase === 'hold') {
      if (!calm && t > th.next && air === 0) {
        const alive = [...getTargets()].filter((o) => !o.dead)
        if (alive.length && state.camera) {
          const pick = alive[Math.floor(Math.random() * alive.length)]
          const r = pick.el.getBoundingClientRect()
          const box = gl.domElement.getBoundingClientRect()
          const cam = state.camera
          const dist = cam.position.z - 0.7 * 0.92
          const halfH = Math.tan((cam.fov * Math.PI) / 360) * dist
          const halfW = halfH * (box.width / box.height)
          const nx = ((r.left + r.width / 2 - box.left) / box.width) * 2 - 1
          const ny = 1 - ((r.top + r.height / 2 - box.top) / box.height) * 2
          th.tx = (nx * halfW) / 0.92
          th.ty = (ny * halfH - (root.current ? root.current.position.y : -0.95)) / 0.92
          th.tz = 0.7
          th.phase = 'wind'
          th.t = t
        } else {
          th.next = t + 2
        }
      }
    } else if (th.phase === 'wind') {
      if (t - th.t > 0.45) {
        th.phase = 'fly'
        th.t = t
        const dx = th.tx - bs.x
        const dy = th.ty - bs.y
        const dz = th.tz - bs.z
        const len = Math.hypot(dx, dy, dz) || 1
        bs.vx = (dx / len) * 11
        bs.vy = (dy / len) * 11
        bs.vz = (dz / len) * 11
      }
    } else if (th.phase === 'fly') {
      const gone = Math.hypot(th.tx - bs.x, th.ty - bs.y) < 0.15 || t - th.t > 1.4
      if (consumeHit() || gone) {
        th.phase = 'hold'
        th.next = t + 3 + Math.random() * 2.5
      }
    }
    th.w += ((th.phase === 'fly' ? 0 : 1) - th.w) * Math.min(1, delta * 7)
    const idleX = Math.sin(drift.current * 0.7) * 0.55
    const idleY = 0.7 + Math.sin(drift.current * 1.1) * 0.15
    const follow = calm ? 0 : 1
    let txr = follow ? px * 1.15 : idleX
    let tyr = follow ? 0.8 - py * 1.0 : idleY
    tyr = Math.max(0.05, Math.min(1.4, tyr))
    let tzr = 0.7 + Math.max(0, tyr - 0.9) * 0.6
    if (th.phase === 'wind') {
      // pull the ball back to wind up
      txr = th.tx > 0 ? -0.6 : 0.6
      tyr = 1.0
      tzr = 0.25
    }
    const flying = th.phase === 'fly'
    const k = th.phase === 'wind' ? 40 : 16
    const c = th.phase === 'wind' ? 9 : 4.5
    const ax = flying ? 0 : k * (txr - bs.x) - c * bs.vx
    const ay = flying ? 0 : k * (tyr - bs.y) - c * bs.vy
    const az = flying ? 0 : k * (tzr - bs.z) - c * bs.vz
    bs.vx += ax * dt
    bs.vy += ay * dt
    bs.vz += az * dt
    bs.x += bs.vx * dt
    bs.y += bs.vy * dt
    bs.z += bs.vz * dt
    const speed = Math.min(1.5, Math.hypot(bs.vx, bs.vy, bs.vz))
    const shot = air * air * (3 - 2 * air)
    const bob = calm ? 0 : Math.sin(t * 1.6) * 0.03
    const bx = bs.x + shot * (0.5 - bs.x)
    const by = bs.y + bob + shot * (2.15 - bs.y)
    const bz = bs.z + shot * (0.3 - bs.z)
    if (ball.current) {
      ball.current.position.set(bx, by, bz)
      ball.current.rotation.x += delta * (0.5 + speed * 2) * (1 - shot)
      ball.current.rotation.y += delta * (0.8 + speed * 2.5) * (1 - shot)
    }
    const ARM = 0.64 // bone length: the arm bends at the elbow
    const reachArm = (a, side, S, target, ballTarget) => {
      if (!a.upper.current || !a.fore.current || !a.hand.current) return
      vS.set(S[0], S[1], S[2])
      vT.set(target[0] / 0.62, (target[1] - 0.3) / 0.62, target[2] / 0.62)
      vV.copy(vT).sub(vS)
      const d = Math.max(0.2, vV.length())
      vV.divideScalar(d)
      const stretch = Math.max(1, d / (2 * ARM * 0.985))
      const l = ARM * stretch
      const h = Math.sqrt(Math.max(0, l * l - (d / 2) * (d / 2)))
      vP.set(side * 0.55, -0.25, -1)
      vP.addScaledVector(vV, -vP.dot(vV)).normalize()
      vE.copy(vS).addScaledVector(vV, d / 2).addScaledVector(vP, h)
      vF.copy(vE).sub(vS)
      const lenU = vF.length()
      a.upper.current.quaternion.setFromUnitVectors(DOWN, vF.divideScalar(lenU))
      a.upperLen.current.scale.y = Math.max(0.01, lenU - 0.3)
      a.elbow.current.position.copy(vE)
      vF.copy(vT).sub(vE)
      const lenF = vF.length()
      a.fore.current.position.copy(vE)
      a.fore.current.quaternion.setFromUnitVectors(DOWN, vF.divideScalar(lenF))
      a.foreLen.current.scale.y = Math.max(0.01, lenF)
      if (ballTarget) {
        // palm toward the ball, fingers along the forearm
        vN.set(ballTarget[0] - target[0], ballTarget[1] - target[1], ballTarget[2] - target[2]).normalize()
        vX.copy(vF).addScaledVector(vN, -vF.dot(vN))
        if (vX.lengthSq() < 0.01) vX.set(0, 1, 0)
        vX.normalize()
      } else {
        vN.set(0, -1, 0)
        vX.set(vF.x, 0, vF.z)
        if (vX.lengthSq() < 0.01) vX.set(0, 0, 1)
        vX.normalize()
      }
      vP.crossVectors(vX, vN)
      m4.makeBasis(vP, vX, vN)
      a.hand.current.position.copy(vT)
      a.hand.current.quaternion.setFromRotationMatrix(m4)
    }
    // each hand cups the ball from the shoulder side; the far hand reaches out as the ball drifts closer
    const ballPos = [bx, by, bz]
    const handFor = (S, side, weight) => {
      const sx = S[0] * 0.62
      const sy = S[1] * 0.62 + 0.3
      const sz = S[2] * 0.62
      aim.set(sx - bx, sy - by, sz - bz).normalize()
      const reach = [bx + aim.x * 0.3, by + aim.y * 0.3, bz + aim.z * 0.3]
      const rest = [side * 0.5, 0.15, 0.25]
      const w = Math.min(1, weight)
      return [rest[0] + (reach[0] - rest[0]) * w, rest[1] + (reach[1] - rest[1]) * w, rest[2] + (reach[2] - rest[2]) * w, w]
    }
    const wR = Math.max(Math.min(1, 0.55 + bx * 1.4) * th.w, shot)
    const wL = Math.max(Math.min(1, 0.55 - bx * 1.4) * th.w, shot * 0.6)
    const tR = handFor(S_R, 1, wR)
    const tL = handFor(S_L, -1, wL)
    reachArm(arms.R, 1, S_R, tR, tR[3] > 0.5 ? ballPos : null)
    reachArm(arms.L, -1, S_L, tL, tL[3] > 0.5 ? ballPos : null)
    // publish where the robot's solid parts are on screen so the hero's floating elements can be shoved
    if (state.camera && root.current && head.current) {
      const box = gl.domElement.getBoundingClientRect()
      const unit = box.height / (2 * Math.tan((state.camera.fov * Math.PI) / 360))
      const make = (obj, dy, r, i) => {
        obj.getWorldPosition(vTp)
        vTp.y += dy
        const dist = state.camera.position.z - vTp.z
        vTp.project(state.camera)
        const x = box.left + ((vTp.x + 1) / 2) * box.width
        const y = box.top + ((1 - vTp.y) / 2) * box.height
        const prev = prevPts.current[i]
        const k = Math.min(1, delta * 12)
        const vx = prev ? prev.vx + ((x - prev.x) / Math.max(delta, 0.001) - prev.vx) * k : 0
        const vy = prev ? prev.vy + ((y - prev.y) / Math.max(delta, 0.001) - prev.vy) * k : 0
        return { x, y, r: (r * unit) / dist, vx: Math.max(-600, Math.min(600, vx)), vy: Math.max(-600, Math.min(600, vy)) }
      }
      const pts = [
        make(head.current, 0, 0.8, 0),
        make(head.current, -0.65, 0.62, 1),
        make(head.current, -1.15, 0.5, 2),
      ]
      if (ball.current) {
        const bp = make(ball.current, 0, 0.26, 3)
        bp.flying = th.phase === 'fly'
        pts.push(bp)
      }
      if (arms.R.hand.current) pts.push(make(arms.R.hand.current, 0, 0.22, 4))
      if (arms.L.hand.current) pts.push(make(arms.L.hand.current, 0, 0.22, 5))
      prevPts.current = pts
      setTouchPoints(pts)
    }
    // footwork: alternate steps with a bending knee and a flexing, tapping foot
    for (let i = 0; i < 2; i++) {
      const hip = legs.current.hip[i]
      const shin = legs.current.shin[i]
      const foot = legs.current.foot[i]
      if (!hip || !shin || !foot) continue
      const off = i ? Math.PI : 0
      const lift = on * Math.max(0, Math.sin(ph / 2 + off))
      hip.rotation.x = -0.28 - lift * 0.3 + Math.sin(t * 0.9 + off * 0.6 - 0.5) * 0.12
      hip.rotation.z = (i ? -1 : 1) * lift * 0.08
      shin.rotation.x = 0.55 + lift * 0.5 + Math.sin(t * 0.9 + off * 0.6 - 1.1) * 0.12
      foot.rotation.x = 0.25 - lift * 0.2 + on * Math.sin(ph + off) * 0.15
    }
    pupils.current.forEach((p) => {
      p.scale.y = lid
      // pupils move quickly and use the whole eye
      const ex = Math.max(-1, Math.min(1, px * 1.8))
      const ey = Math.max(-1, Math.min(1, py * 1.8))
      const fast = Math.min(1, delta * 14)
      p.position.x += (ex * 0.058 - p.position.x) * fast
      p.position.y += (-0.01 - ey * 0.075 - p.position.y) * fast
    })
  })

  return (
    <>
      <StudioEnvironment />
      <hemisphereLight args={['#ffffff', '#7f8fb5', 0.3]} />
      <directionalLight
        position={[3, 4, 5]}
        intensity={1.15}
        color="#fff8ee"
        shadow-mapSize={[1024, 1024]}
        shadow-camera-left={-3}
        shadow-camera-right={3}
        shadow-camera-top={4}
        shadow-camera-bottom={-3}
        shadow-bias={-0.0004}
        shadow-normalBias={0.03}
      />
      <directionalLight position={[-4, 1, 3]} intensity={0.15} color="#a9c4ff" />
      <directionalLight position={[-2.5, 3, -4]} intensity={0.9} color={ACCENT} />
      <directionalLight position={[3, 2, -4]} intensity={0.3} color="#ffffff" />

      <group
        ref={flip}
        onPointerOver={() => {
          hover.current = true
          document.body.style.cursor = 'pointer'
        }}
        onPointerOut={() => {
          hover.current = false
          document.body.style.cursor = ''
        }}
        onClick={() => {
          jump.current.pending = true
        }}
      >
      <group ref={root} position={[0, -0.95, 0]} scale={0.92}>
        <group ref={neck}>
          <Head headRef={head} pupilsRef={pupils} />
        </group>
        <Ball ballRef={ball} />
        <group ref={body} position={[0, 0.3, 0]} scale={0.62}>
          <Body arms={arms} legRefs={legs} />
        </group>
      </group>
      </group>
    </>
  )
}

export default function Avatar3D() {
  return (
    <Canvas shadows="soft" scene={{ environmentIntensity: 1 }} camera={{ position: [0, 0, 7.8], fov: 35 }} dpr={[1, 2]} gl={{ alpha: true, antialias: true }}>
      <Character />
    </Canvas>
  )
}
