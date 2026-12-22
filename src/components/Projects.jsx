import { useEffect, useState } from 'react'
import { ArrowUpRight, Star } from 'lucide-react'
import { GithubIcon } from './icons'
import HudPanel from './HudPanel'
import ProjectMockup, { hasMockup } from './ProjectMockups'
import Parallax from './Parallax'
import SectionHeading from './SectionHeading'
import { profile } from '../data'

const REPO_COUNT = 6
const PINNED = ['ovacare', 'power-track-electric-bill-monitoring-mobile-app']
const HIDDEN = ['gotasknorush', 'g-fit-gym-tracker']

function RepoPreview({ owner, repo }) {
  const [failed, setFailed] = useState(false)

  return (
    <div className="relative aspect-[2/1] w-full overflow-hidden border-b border-border bg-background">
      {failed ? (
        <div
          className="flex h-full w-full items-center justify-center bg-[linear-gradient(rgba(59,130,246,0.08)_1px,transparent_1px),linear-gradient(90deg,rgba(59,130,246,0.08)_1px,transparent_1px)] bg-[size:24px_24px]"
          aria-hidden="true"
        >
          <span className="font-mono text-2xl font-bold uppercase tracking-widest text-accent/70">
            {repo.name.slice(0, 2)}
          </span>
        </div>
      ) : (
        <img
          src={`https://opengraph.githubassets.com/1/${owner}/${repo.name}`}
          alt={`${repo.name} repository preview`}
          loading="lazy"
          onError={() => setFailed(true)}
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
      )}
      <span className="pointer-events-none absolute inset-0 bg-gradient-to-t from-surface/60 to-transparent" />
    </div>
  )
}

const CACHE_KEY = 'portfolio:repos:v1'
const CACHE_TTL = 6 * 60 * 60 * 1000 // 6 hours — keeps us far below GitHub's 60 req/hr unauthenticated limit

const FALLBACK = [
  ['ovacare', 'PCOS tracker mobile app', ['Dart', 'C++']],
  ['Power-Track-Electric-Bill-Monitoring-Mobile-App', 'Electric Bill Monitoring System with IoT Device', ['Dart', 'C++']],
  ['OkayNext', 'Setlist manager connected to ableton.', ['Dart', 'C++']],
  ['AquaFresh', 'Inventory Management System and Delivery Tracking for Water Refilling Stations.', ['Dart', 'C++']],
  ['ManageMo', 'Supply Management System for State Universities', ['PHP', 'JavaScript']],
  ['PresentPo', 'Student Attendance Tracker Mobile App', ['Dart', 'C++']],
]

function fallbackRepos(owner) {
  return FALLBACK.map(([name, description, languages], i) => ({
    id: `fallback-${i}`,
    name,
    description,
    languages,
    stargazers_count: 0,
    html_url: `https://github.com/${owner}/${name}`,
  }))
}

function readCache() {
  try {
    const raw = JSON.parse(localStorage.getItem(CACHE_KEY))
    return raw && Array.isArray(raw.repos) ? raw : null
  } catch {
    return null
  }
}

function writeCache(repos) {
  try {
    localStorage.setItem(CACHE_KEY, JSON.stringify({ ts: Date.now(), repos }))
  } catch {
    /* storage unavailable — ignore */
  }
}

export default function Projects() {
  const { githubUsername } = profile
  const [repos, setRepos] = useState(() => readCache()?.repos ?? [])
  const [status, setStatus] = useState(() => (readCache() ? 'loaded' : 'loading'))

  useEffect(() => {
    let cancelled = false

    const cached = readCache()
    if (cached && Date.now() - cached.ts < CACHE_TTL) return undefined

    const useFallback = () => {
      if (cancelled) return
      // Rate-limited or offline: keep stale cache if we have it, otherwise the built-in list.
      if (!cached) setRepos(fallbackRepos(githubUsername))
      setStatus('loaded')
    }

    fetch(`https://api.github.com/users/${githubUsername}/repos?per_page=100&sort=updated`)
      .then((res) => (res.ok ? res.json() : Promise.reject(res.status)))
      .then((data) => {
        if (cancelled) return
        const sorted = data
          .filter(
            (repo) =>
              !repo.fork &&
              !repo.name.toLowerCase().includes('portfolio') &&
              !HIDDEN.includes(repo.name.toLowerCase())
          )
          .sort((a, b) => {
            const pa = PINNED.indexOf(a.name.toLowerCase())
            const pb = PINNED.indexOf(b.name.toLowerCase())
            if (pa !== -1 || pb !== -1) return (pa === -1 ? 99 : pa) - (pb === -1 ? 99 : pb)
            return new Date(b.pushed_at) - new Date(a.pushed_at)
          })
          .slice(0, REPO_COUNT)
        setRepos(sorted)
        setStatus('loaded')
        writeCache(sorted)

        Promise.allSettled(
          sorted.map((repo) =>
            fetch(`https://api.github.com/repos/${githubUsername}/${repo.name}/languages`).then((res) =>
              res.ok ? res.json() : Promise.reject(res.status)
            )
          )
        ).then((results) => {
          if (cancelled) return
          const withLanguages = sorted.map((repo, i) => {
            const result = results[i]
            if (result.status !== 'fulfilled') return repo
            const languages = Object.entries(result.value)
              .sort((a, b) => b[1] - a[1])
              .slice(0, 3)
              .map(([name]) => name)
            return languages.length ? { ...repo, languages } : repo
          })
          setRepos(withLanguages)
          writeCache(withLanguages)
        })
      })
      .catch(useFallback)

    return () => {
      cancelled = true
    }
  }, [githubUsername])

  return (
    <section id="projects" className="relative scroll-mt-24 overflow-hidden px-6 py-16 sm:py-24">
      <Parallax
        speed={0.15}
        className="pointer-events-none absolute -right-24 top-10 h-72 w-72 rounded-full bg-accent/10 blur-[100px]"
      />

      <div className="relative mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Projects"
          title="Selected work"
          description="A live look at my contribution history and recent repositories on GitHub."
        />

        <HudPanel className="mt-16 overflow-hidden p-6">
          <img
            src={`https://ghchart.rshah.org/3b82f6/${githubUsername}`}
            alt={`${profile.name}'s GitHub contribution graph`}
            className="w-full"
            loading="lazy"
          />
        </HudPanel>

        {status === 'loaded' && repos.length > 0 && (
          <div className="mt-6 grid gap-6 sm:grid-cols-2">
            {repos.map((repo) => (
              <HudPanel
                key={repo.id}
                as="a"
                href={repo.html_url}
                target="_blank"
                rel="noreferrer"
                className="group flex flex-col overflow-hidden transition-colors duration-200 hover:border-accent/50 cursor-pointer"
              >
                {hasMockup(repo.name) ? (
                  <ProjectMockup name={repo.name} />
                ) : (
                  <RepoPreview owner={githubUsername} repo={repo} />
                )}
                <div className="flex flex-1 flex-col p-6">
                <div className="flex items-start justify-between gap-4">
                  <h3 className="text-lg font-semibold uppercase text-foreground">{repo.name}</h3>
                  <ArrowUpRight
                    size={18}
                    className="shrink-0 text-muted transition-colors duration-200 group-hover:text-accent"
                  />
                </div>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {repo.description || 'No description provided.'}
                </p>
                <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-muted">
                  {(repo.languages ?? (repo.language ? [repo.language] : [])).map((lang) => (
                    <span key={lang} className="inline-flex items-center gap-1.5">
                      <span className="h-2 w-2 rounded-full bg-accent" />
                      {lang}
                    </span>
                  ))}
                  <span className="inline-flex items-center gap-1">
                    <Star size={13} />
                    {repo.stargazers_count}
                  </span>
                </div>
                </div>
              </HudPanel>
            ))}
          </div>
        )}

        {status === 'error' && (
          <p className="mt-6 text-sm text-muted">
            Couldn't load repositories right now. Check them out directly on GitHub below.
          </p>
        )}

        <a
          href={profile.github}
          target="_blank"
          rel="noreferrer"
          className="mt-8 inline-flex items-center gap-2 border border-border px-6 py-3 font-mono text-sm font-semibold uppercase tracking-wide text-foreground hover:border-accent hover:text-accent transition-colors duration-200 cursor-pointer"
        >
          <GithubIcon className="h-4.5 w-4.5" />
          View full profile on GitHub
          <ArrowUpRight size={16} />
        </a>
      </div>
    </section>
  )
}
