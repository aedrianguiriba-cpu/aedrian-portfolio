import { useState } from 'react'
import { ArrowDown, ArrowUpRight, Check, MapPin } from 'lucide-react'
import { GithubIcon, LinkedinIcon } from './icons'
import Floaty from './Floaty'
import AvatarPanel from './AvatarPanel'
import HudPanel from './HudPanel'
import Parallax from './Parallax'
import ResumeModal from './ResumeModal'
import { profile, stats } from '../data'

const roles = profile.role.split('|').map((role) => role.trim())

/** A little circuit trace with nodes at both ends. */
function Circuit({ className = '' }) {
  return (
    <svg viewBox="0 0 72 36" fill="none" className={className} aria-hidden="true">
      <path d="M4 30h18l8-12h20l8-10h8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="4" cy="30" r="3" fill="currentColor" />
      <circle cx="66" cy="8" r="3" fill="currentColor" />
    </svg>
  )
}

/** HUD corner brackets for a frame. */
function Brackets() {
  const base = 'pointer-events-none absolute h-6 w-6 border-cyan-300/70'
  return (
    <>
      <span className={`${base} left-0 top-0 border-l-2 border-t-2`} />
      <span className={`${base} right-0 top-0 border-r-2 border-t-2`} />
      <span className={`${base} bottom-0 left-0 border-b-2 border-l-2`} />
      <span className={`${base} bottom-0 right-0 border-b-2 border-r-2`} />
    </>
  )
}

/** The visual side: a neon holo-slab, the 3D robot, HUD cards and circuitry. */
function HeroVisual() {
  return (
    <div className="relative mx-auto h-[30rem] w-full max-w-xl sm:h-[34rem]">
      <Brackets />
      <p className="pointer-events-none absolute left-8 top-1 font-mono text-[10px] uppercase tracking-[0.25em] text-cyan-300/70">
        sys.01 // avatar.live
      </p>
      <p className="pointer-events-none absolute bottom-1 right-8 font-mono text-[10px] uppercase tracking-[0.25em] text-cyan-300/70">
        unit: aed-01 · online
      </p>

      {/* holo slab */}
      {/* neon decor */}
      <Floaty as="span" amp={9} phase={0.5} className="pointer-events-none absolute left-[56%] top-[0%] h-9 w-9 rounded-full border-2 border-cyan-300 shadow-[0_0_18px_#22d3ee,inset_0_0_10px_#22d3ee]" />
      <Floaty as="span" amp={11} phase={2} className="pointer-events-none absolute left-[3%] top-[66%] h-10 w-10 rounded-full border-2 border-cyan-300 shadow-[0_0_16px_#22d3ee]" />
      <Floaty as="span" amp={7} phase={3.3} className="pointer-events-none absolute right-0 top-[14%] flex h-20 w-20 items-center justify-center rounded-full border border-cyan-300/80 shadow-[0_0_18px_rgba(34,211,238,0.6)]">
        <span className="h-9 w-9 rounded-full border border-cyan-200/80" />
        <span className="absolute h-px w-24 bg-cyan-200/60" />
        <span className="absolute h-24 w-px bg-cyan-200/60" />
      </Floaty>
      <Floaty as="span" amp={6} phase={1.3} className="pointer-events-none absolute -right-1 top-[34%] block h-9 w-16"><Circuit className="h-full w-full text-cyan-300" /></Floaty>
      <Floaty as="span" amp={10} phase={4.4} className="pointer-events-none absolute bottom-[20%] left-[14%] h-12 w-12 rounded-full border-2 border-cyan-300 shadow-[0_0_18px_#22d3ee]" />
      <Floaty as="span" amp={6} phase={5.1} className="pointer-events-none absolute bottom-[12%] left-[6%] block h-9 w-16"><Circuit className="h-full w-full -scale-x-100 text-cyan-200" /></Floaty>

      {/* the robot */}
      <div className="absolute inset-0 z-10">
        <div className="absolute inset-x-0 -top-[4%] h-[108%]">
          <AvatarPanel className="h-full" fade={false} />
        </div>
      </div>

      {/* HUD cards */}
      <Floaty amp={10} phase={0} className="pointer-events-none absolute left-[2%] top-[10%] z-20 w-56">
      <HudPanel className="chip-float flex w-full items-center gap-3 !bg-white/[0.06] p-3 backdrop-blur-xl">
        <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center border border-cyan-300/60 bg-cyan-400/10 font-mono font-bold text-cyan-200">
          A
        </span>
        <div className="min-w-0 flex-1">
          <p className="truncate font-mono text-[10px] uppercase tracking-widest text-cyan-300">status</p>
          <p className="truncate text-sm font-semibold leading-tight">Open to work</p>
          <p className="mt-0.5 flex items-center gap-1 text-xs text-muted">
            <MapPin size={11} />
            {profile.location.split(',')[0]}
          </p>
        </div>
        <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center border border-cyan-300/70 bg-cyan-400/10 text-cyan-200">
          <Check size={16} />
        </span>
      </HudPanel>
      </Floaty>

      <Floaty amp={10} phase={2.6} className="pointer-events-none absolute -right-4 top-[58%] z-20 w-48">
      <HudPanel
        className="chip-float flex w-full items-center gap-3 !bg-white/[0.06] p-3 backdrop-blur-xl"
        style={{ animationDelay: '1.2s' }}
      >
        <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center border border-cyan-300/60 bg-cyan-400/10 font-mono text-sm font-bold text-cyan-200">
          {stats[0].value}
        </span>
        <div className="min-w-0 flex-1">
          <p className="font-mono text-[10px] uppercase tracking-widest text-cyan-300">{stats[0].label}</p>
          <div className="mt-2 h-1 bg-white/10">
            <div className="h-full w-4/5 bg-cyan-400 shadow-[0_0_8px_#22d3ee]" />
          </div>
          <div className="mt-1.5 h-1 w-3/5 bg-sky-400 shadow-[0_0_8px_#38bdf8]" />
        </div>
      </HudPanel>
      </Floaty>

      {/* role tags */}
      <Floaty as="span" amp={9} phase={1.1} className="pointer-events-none absolute -left-2 top-[46%] z-20 block">
        <span className="chip-float block bg-cyan-400 px-5 py-1.5 font-mono text-[11px] font-bold uppercase tracking-wider text-slate-900" style={{ animationDelay: '0.6s' }}>
          {roles[1]}
        </span>
      </Floaty>
      <Floaty as="span" amp={9} phase={3.9} className="pointer-events-none absolute bottom-[8%] right-[2%] z-20 block">
        <span className="chip-float block bg-blue-500 px-5 py-1.5 font-mono text-[11px] font-bold uppercase tracking-wider text-white" style={{ animationDelay: '1.8s' }}>
          {roles[2]}
        </span>
      </Floaty>
    </div>
  )
}

export default function Hero() {
  const [resumeOpen, setResumeOpen] = useState(false)
  const first = profile.name.split(' ')[0]

  return (
    <section
      id="home"
      className="relative flex min-h-dvh flex-col justify-center overflow-hidden px-6 pt-24 pb-20 md:pt-16"
    >
      <Parallax
        speed={0.08}
        className="bg-grid pointer-events-none absolute inset-0"
      />
      <Parallax
        speed={0.22}
        className="pointer-events-none absolute -top-32 left-1/2 h-96 w-[36rem] -translate-x-1/2 rounded-full bg-accent/20 blur-[120px]"
      />

      <div className="relative mx-auto grid w-full max-w-6xl items-center gap-14 md:pl-36 xl:grid-cols-2 xl:gap-10 2xl:pl-0">
        <div>
          {/* cmd-style intro */}
          <div className="w-full max-w-[30rem] border border-white/20 bg-[#0c0c0c] font-mono shadow-[0_0_40px_-12px_rgba(34,211,238,0.35)]">
            <div className="flex items-center gap-2 bg-[#1b1b1b] pl-2 text-xs text-white/85">
              <span className="flex h-4 w-4 items-center justify-center bg-black text-[8px] font-bold leading-none text-white ring-1 ring-white/30">&gt;_</span>
              <span className="flex-1 truncate py-1.5">C:\Windows\System32\cmd.exe</span>
              <span className="flex">
                <span className="w-11 py-1.5 text-center hover:bg-white/10">&#x2500;</span>
                <span className="w-11 py-1.5 text-center hover:bg-white/10">&#x25A1;</span>
                <span className="w-11 py-1.5 text-center hover:bg-[#c42b1c]">&#x2715;</span>
              </span>
            </div>
            <div className="space-y-1 p-4 text-[13.5px] leading-relaxed text-[#cccccc] sm:text-sm">
              <p className="text-white/55">Microsoft Windows [Version 10.0.26300.0]</p>
              <p className="pb-2 text-white/55">(c) Aedrian Guiriba. All rights reserved.</p>

              <h1 className="font-normal">
                <span className="text-cyan-300">C:\Users\{first}&gt;</span>{' '}
                <span className="cmd-type" style={{ '--n': 6, '--dur': '0.5s', '--d': '0.4s' }}>whoami</span>
              </h1>
              <p className="cmd-line text-2xl font-bold text-white sm:text-[1.75rem]" style={{ '--d': '1s' }}>
                Hi, I&apos;m{' '}
                <span className="name-fx" data-text={first}>
                  {first}
                </span>
              </p>
              <p className="cmd-line pb-2 text-white/70" style={{ '--d': '1.1s' }}>
                {roles[0]} · online
              </p>

              <p>
                <span className="text-cyan-300">C:\Users\{first}&gt;</span>{' '}
                <span className="cmd-type" style={{ '--n': 9, '--dur': '0.7s', '--d': '1.6s' }}>cat about</span>
              </p>
              <p className="cmd-line pb-2 text-white/85" style={{ '--d': '2.4s' }}>{profile.tagline}</p>

              <p>
                <span className="text-cyan-300">C:\Users\{first}&gt;</span>{' '}
                <span className="cmd-type text-cyan-200" style={{ '--n': 25, '--dur': '1.3s', '--d': '3s' }}>open_to_new_opportunities</span>
                <span className="hud-blink ml-0.5 inline-block h-[1.05em] w-2.5 translate-y-0.5 bg-[#cccccc]" />
              </p>
            </div>
          </div>

          <div className="mt-6 flex w-full max-w-[30rem] flex-wrap items-center gap-3">
            <a
              href="#experience"
              className="inline-flex flex-1 items-center justify-center gap-2 whitespace-nowrap bg-gradient-to-r from-cyan-400 to-blue-500 px-5 py-3.5 font-mono text-xs font-bold uppercase tracking-wider text-slate-950 transition-[filter] duration-200 hover:brightness-110 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent cursor-pointer"
            >
              View my experience
              <ArrowUpRight size={18} />
            </a>
            <button
              type="button"
              onClick={() => setResumeOpen(true)}
              className="inline-flex items-center gap-2 whitespace-nowrap border border-cyan-300/50 px-5 py-3.5 font-mono text-xs font-semibold uppercase tracking-wider text-cyan-100 transition-all duration-200 hover:bg-cyan-400/10 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent cursor-pointer"
            >
              View resume
            </button>
            <div className="flex items-center gap-2">
              <a
                href={profile.github}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub profile"
                className="inline-flex h-11 w-11 items-center justify-center border border-border text-muted transition-all duration-200 hover:scale-[1.05] hover:border-accent hover:text-foreground focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent cursor-pointer"
              >
                <GithubIcon className="h-5 w-5" />
              </a>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn profile"
                className="inline-flex h-11 w-11 items-center justify-center border border-border text-muted transition-all duration-200 hover:scale-[1.05] hover:border-accent hover:text-foreground focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent cursor-pointer"
              >
                <LinkedinIcon className="h-5 w-5" />
              </a>
            </div>
          </div>

          <dl className="mt-8 flex w-full max-w-[30rem] justify-between gap-6 border-t border-cyan-300/20 pt-6">
            {stats.map((s) => (
              <div key={s.label} className="border-l-2 border-cyan-300/60 pl-3">
                <dd className="font-mono text-2xl font-bold tabular-nums text-cyan-100 [text-shadow:0_0_14px_rgba(34,211,238,0.55)]">{s.value}</dd>
                <dt className="mt-0.5 max-w-[7rem] font-mono text-[10px] uppercase leading-snug tracking-wider text-muted">{s.label}</dt>
              </div>
            ))}
          </dl>
        </div>

        <HeroVisual />
      </div>

      <a
        href="#about"
        aria-label="Scroll to About section"
        className="absolute bottom-8 left-6 hidden h-11 w-11 items-center justify-center border border-cyan-300/40 bg-surface/60 text-cyan-200 transition-colors hover:border-cyan-300 hover:text-foreground focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent sm:inline-flex md:left-40 2xl:left-[max(1.5rem,calc((100vw-72rem)/2))]"
      >
        <ArrowDown size={18} className="animate-bounce" />
      </a>

      <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />
    </section>
  )
}
