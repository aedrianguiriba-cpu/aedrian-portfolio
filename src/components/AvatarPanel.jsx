import { Component, lazy, Suspense } from 'react'

// three.js is heavy, so it's loaded on demand and never blocks the first paint.
const Avatar3D = lazy(() => import('./Avatar3D'))

const FADE = '[mask-image:linear-gradient(to_bottom,#000_82%,transparent)]'

function StaticAvatar({ className, fade }) {
  return (
    <div className={`flex w-full justify-center ${className} ${fade ? FADE : ''}`}>
      <img
        src={`${import.meta.env.BASE_URL}avatar.png`}
        alt="Illustration of Aedrian holding a stylus and a tablet"
        className="h-full w-auto object-cover object-top"
      />
    </div>
  )
}

class AvatarBoundary extends Component {
  state = { failed: false }

  static getDerivedStateFromError() {
    return { failed: true }
  }

  render() {
    // No WebGL or the 3D chunk failed to load: fall back to the 2D illustration.
    return this.state.failed ? <StaticAvatar className={this.props.className} fade={this.props.fade} /> : this.props.children
  }
}

export default function AvatarPanel({ className = 'h-96', fade = true }) {
  return (
    <AvatarBoundary className={className} fade={fade}>
      <div
        className={`w-full ${className} ${fade ? FADE : ''}`}
        role="img"
        aria-label="3D cartoon portrait of Aedrian that turns to follow the cursor"
      >
        <Suspense fallback={null}>
          <Avatar3D />
        </Suspense>
      </div>
    </AvatarBoundary>
  )
}
