import { useEffect, useRef } from 'react'
import { getTouchPoints, registerTarget, reportHit } from './robotTouch'

/**
 * Drifts gently in zero gravity and gets pushed away when the robot (or its ball) touches it,
 * then floats back. Uses the CSS `translate` property so it composes with other transform animations.
 */
export default function Floaty({ as: Tag = 'div', amp = 8, phase = 0, children, ...props }) {
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined
    const me = { el, dead: false }
    const unregister = registerTarget(me)
    const timers = []
    let x = 0
    let y = 0
    let vx = 0
    let vy = 0
    let last = performance.now()
    let raf = 0
    const smash = (r) => {
      me.dead = true
      reportHit()
      const cx = r.left + r.width / 2
      const cy = r.top + r.height / 2
      el.getAnimations().forEach((a) => a.cancel())
      el.animate(
        [
          { opacity: 1, scale: '1', filter: 'brightness(1)' },
          { opacity: 1, scale: '1.15', filter: 'brightness(3)', offset: 0.25 },
          { opacity: 0, scale: '1.5', filter: 'blur(6px) brightness(2)' },
        ],
        { duration: 320, easing: 'ease-out', fill: 'forwards' },
      )
      for (let i = 0; i < 14; i++) {
        const shard = document.createElement('i')
        const size = 4 + Math.random() * 8
        Object.assign(shard.style, {
          position: 'fixed',
          left: cx - size / 2 + (Math.random() - 0.5) * r.width * 0.6 + 'px',
          top: cy - size / 2 + (Math.random() - 0.5) * r.height * 0.6 + 'px',
          width: size + 'px',
          height: size + 'px',
          background: Math.random() < 0.5 ? '#22d3ee' : '#7dd3fc',
          boxShadow: '0 0 10px #22d3ee',
          pointerEvents: 'none',
          zIndex: 60,
        })
        document.body.appendChild(shard)
        const ang = Math.random() * Math.PI * 2
        const dist = 60 + Math.random() * 120
        shard
          .animate(
            [
              { transform: 'translate(0,0) rotate(0deg)', opacity: 1 },
              { transform: `translate(${Math.cos(ang) * dist}px, ${Math.sin(ang) * dist + 30}px) rotate(${Math.random() * 540}deg)`, opacity: 0 },
            ],
            { duration: 600 + Math.random() * 500, easing: 'cubic-bezier(.2,.7,.3,1)' },
          )
          .finished.then(() => shard.remove())
          .catch(() => shard.remove())
      }
      timers.push(
        setTimeout(() => {
          el.getAnimations().forEach((a) => a.cancel())
          x = 0
          y = 0
          vx = 0
          vy = 0
          el.animate([{ opacity: 0, scale: '0.5' }, { opacity: 1, scale: '1' }], { duration: 600, easing: 'ease-out' })
          me.dead = false
        }, 3500),
      )
    }
    const tick = (now) => {
      const dt = Math.min(0.04, (now - last) / 1000)
      last = now
      const t = now / 1000
      const hx = Math.sin(t * 0.55 + phase) * amp * 0.7
      const hy = Math.sin(t * 0.8 + phase * 1.7) * amp
      if (me.dead) {
        raf = requestAnimationFrame(tick)
        return
      }
      let fx = (hx - x) * 7 - vx * 3.2
      let fy = (hy - y) * 7 - vy * 3.2
      const r = el.getBoundingClientRect()
      let smashed = false
      for (const p of getTouchPoints()) {
        // nearest point of this element to the touch circle
        const nx = Math.max(r.left, Math.min(p.x, r.right))
        const ny = Math.max(r.top, Math.min(p.y, r.bottom))
        let dx = nx - p.x
        let dy = ny - p.y
        let d = Math.hypot(dx, dy)
        if (p.flying) {
          if (d < p.r * 1.1) smashed = true
          continue
        }
        if (d >= p.r) continue
        if (d < 0.001) {
          dx = r.left + r.width / 2 - p.x
          dy = r.top + r.height / 2 - p.y
          d = Math.hypot(dx, dy) || 1
        }
        const depth = p.r - Math.min(d, p.r)
        fx += (dx / d) * (depth * 45 + 60) + p.vx * 0.9
        fy += (dy / d) * (depth * 45 + 60) + p.vy * 0.9
      }
      if (smashed) {
        smash(r)
        raf = requestAnimationFrame(tick)
        return
      }
      vx += fx * dt
      vy += fy * dt
      x += vx * dt
      y += vy * dt
      const m = 90
      x = Math.max(-m, Math.min(m, x))
      y = Math.max(-m, Math.min(m, y))
      el.style.translate = `${x.toFixed(1)}px ${y.toFixed(1)}px`
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => {
      cancelAnimationFrame(raf)
      unregister()
      timers.forEach(clearTimeout)
      el.getAnimations().forEach((a) => a.cancel())
    }
  }, [amp, phase])

  return (
    <Tag ref={ref} {...props}>
      {children}
    </Tag>
  )
}
