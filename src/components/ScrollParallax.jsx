import { useEffect } from 'react'

/**
 * Page-wide scroll parallax. Elements marked `data-depth="n"` drift relative to the scroll position:
 * positive depths move faster than the page (foreground), negative ones lag behind (background).
 * Children of a `data-parallax-grid` container get alternating depths so columns slide past each other.
 * Uses the CSS `translate` property so it composes with other transforms and animations.
 */
const COLUMN_DEPTHS = [0.05, -0.025, 0.08]

export default function ScrollParallax() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined

    const items = []
    const collect = () => {
      items.length = 0
      document.querySelectorAll('[data-depth]').forEach((el) => items.push({ el, depth: Number(el.dataset.depth), dy: 0 }))
      document.querySelectorAll('[data-parallax-grid]').forEach((grid) => {
        Array.from(grid.children).forEach((el, i) => items.push({ el, depth: COLUMN_DEPTHS[i % COLUMN_DEPTHS.length], dy: 0 }))
      })
    }
    collect()

    let frame = 0
    const apply = () => {
      frame = 0
      const vh = window.innerHeight
      const strength = window.innerWidth < 768 ? 0.5 : 1
      for (const item of items) {
        const rect = item.el.getBoundingClientRect()
        const home = rect.top - item.dy + rect.height / 2 // centre without our own offset
        if (home < -vh * 1.5 || home > vh * 2.5) continue
        const dy = (home - vh / 2) * -item.depth * strength
        item.dy = dy
        item.el.style.translate = `0 ${dy.toFixed(1)}px`
      }
    }
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(apply)
    }
    // content (the repo list) can arrive after mount
    const mo = new MutationObserver(() => {
      collect()
      schedule()
    })
    mo.observe(document.getElementById('main') ?? document.body, { childList: true, subtree: true })
    apply()
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    return () => {
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
      mo.disconnect()
      cancelAnimationFrame(frame)
      items.forEach(({ el }) => {
        el.style.translate = ''
      })
    }
  }, [])

  return null
}
