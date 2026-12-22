// Screen-space "touch points" of the robot (head, body, hands, ball), shared with the hero's floating
// elements so they can be pushed around. Positions are client px, velocities px/s.
const store = { pts: [] }

export function setTouchPoints(pts) {
  store.pts = pts
}

export function getTouchPoints() {
  return store.pts
}

// Elements the robot can smash with a thrown ball: { el, dead }
const targets = new Set()
let hit = false

export function registerTarget(target) {
  targets.add(target)
  return () => targets.delete(target)
}

export function getTargets() {
  return targets
}

export function reportHit() {
  hit = true
}

export function consumeHit() {
  const h = hit
  hit = false
  return h
}
