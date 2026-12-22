import { LineChart, Warehouse, Building2, ClipboardList, BarChart3, FileText, Ban, Users, Settings } from 'lucide-react'
// Stylized in-code replicas of each project's real UI (colors, nav and labels
// taken from the apps' source). Keyed by lowercase repo name.

function Phone({ bg, children }) {
  return (
    <div className="mt-5 h-[330px] shrink-0 w-[158px] rounded-[22px] border-[3px] border-[#2a2a2e] bg-[#111] p-[3px] shadow-xl">
      <div className="relative h-full w-full overflow-hidden rounded-[18px] text-[8px] leading-tight" style={{ background: bg }}>
        {children}
      </div>
    </div>
  )
}

function Pill({ children, style }) {
  return (
    <span className="inline-block rounded-full px-1.5 py-0.5 text-[6.5px] font-semibold" style={style}>
      {children}
    </span>
  )
}

function FloatingNav({ items, active, color }) {
  return (
    <div className="absolute inset-x-2 bottom-2 flex items-center justify-around rounded-full bg-white px-2 py-1.5 shadow-md">
      {items.map((label, i) => (
        <span
          key={label}
          className="flex items-center gap-1 rounded-full px-1.5 py-1 text-[6.5px] font-semibold"
          style={i === active ? { background: `${color}22`, color } : { color: '#ADB5BD' }}
        >
          <span className="h-2 w-2 rounded-sm" style={{ background: i === active ? color : '#ADB5BD' }} />
          {i === active && label}
        </span>
      ))}
    </div>
  )
}

function GoTask() {
  const stats = [
    ['Total Tasks', '#5C6BC0'],
    ['Due Today', '#FF7043'],
    ['Overdue', '#E53935'],
    ['Completed', '#43A047'],
  ]
  return (
    <Phone bg="#F4F6FB">
      <div className="rounded-b-[18px] bg-[#3949AB] px-2.5 pb-3 pt-2.5 text-white">
        <Pill style={{ background: 'rgba(255,255,255,.18)' }}>🎓 GoTaskNoRush</Pill>
        <p className="mt-2 text-[10px] font-bold">Good morning! 👋</p>
        <p className="text-[6.5px] opacity-80">Monday, December 22</p>
        <div className="mt-2 flex items-center justify-between">
          <Pill style={{ background: 'rgba(255,255,255,.18)' }}>3 tasks still going strong.</Pill>
          <span className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-white/80 text-[7px] font-bold">2/5</span>
        </div>
      </div>
      <div className="grid grid-cols-2 gap-1.5 p-2">
        {stats.map(([label, c]) => (
          <div key={label} className="rounded-lg bg-white p-1.5 shadow-sm">
            <span className="block h-2.5 w-2.5 rounded" style={{ background: c }} />
            <p className="mt-1 text-[6.5px] text-gray-500">{label}</p>
          </div>
        ))}
      </div>
      <div className="mx-2 rounded-lg bg-[#3949AB] p-2 text-white">
        <p className="text-[7px] font-semibold">Overall Progress</p>
        <div className="mt-1 h-1 rounded bg-white/25"><div className="h-1 w-1/2 rounded bg-white" /></div>
      </div>
      <div className="mx-2 mt-2 rounded-lg bg-white p-1.5 shadow-sm">
        <p className="text-[7px] font-bold text-gray-800">Today's Tasks</p>
        <div className="mt-1 flex items-center gap-1">
          <span className="h-2.5 w-2.5 rounded-full border border-[#3949AB]" />
          <span className="text-[6.5px] text-gray-700">Submit capstone draft</span>
          <Pill style={{ background: '#FDEBEB', color: '#E53935' }}>High</Pill>
        </div>
      </div>
      <FloatingNav items={['Home', 'Tasks', 'Profile']} active={0} color="#3949AB" />
    </Phone>
  )
}

function AquaFresh() {
  return (
    <Phone bg="#EFF6FF">
      <div className="rounded-b-xl px-2.5 pb-3 pt-2.5 text-white" style={{ background: 'linear-gradient(135deg,#1565C0,#0D47A1)' }}>
        <div className="flex items-center justify-between">
          <span className="text-[9px] font-bold">💧 AquaFresh</span>
          <Pill style={{ background: 'rgba(255,255,255,.18)' }}>Dec 22</Pill>
        </div>
        <p className="mt-2 text-[6.5px] opacity-80">Net Profit</p>
        <p className="text-[18px] font-bold">₱12.4k</p>
        <div className="mt-1 flex gap-1">
          <Pill style={{ background: 'rgba(255,255,255,.18)', color: '#4ADE80' }}>↗ Sales</Pill>
          <Pill style={{ background: 'rgba(255,255,255,.18)', color: '#F87171' }}>↘ Expenses</Pill>
        </div>
      </div>
      <div className="grid grid-cols-3 gap-1 p-2">
        {[['Pending', '#FBBF24'], ['Picked Up', '#60A5FA'], ['Delivered', '#4ADE80']].map(([l, c]) => (
          <div key={l} className="rounded-lg bg-white p-1.5 text-center shadow-sm">
            <span className="mx-auto block h-2 w-2 rounded-full" style={{ background: c }} />
            <p className="mt-0.5 text-[6px] text-[#1A2332]">{l}</p>
          </div>
        ))}
      </div>
      <div className="mx-2 rounded-md bg-[#FFF3E0] px-1.5 py-1 text-[6.5px] font-semibold text-[#FB8C00]">⚠ Low stock: 5-gal container</div>
      <div className="mx-2 mt-2 rounded-lg bg-white p-2 shadow-sm">
        <p className="text-[7px] font-bold text-[#1A2332]">Daily orders overview</p>
        <div className="mt-2 flex h-9 items-end gap-1">
          {[40, 65, 50, 85, 60, 95, 70].map((h, i) => (
            <span key={i} className="flex-1 rounded-t bg-[#1565C0]" style={{ height: `${h}%`, opacity: 0.5 + h / 200 }} />
          ))}
        </div>
      </div>
      <FloatingNav items={['Dashboard', 'Orders', 'Schedule', 'Customers', 'More']} active={0} color="#1565C0" />
    </Phone>
  )
}

function GFit() {
  const stats = [['Workouts', '#3B82F6'], ['Hours', '#22C55E'], ['Total Volume', '#F97316'], ['Total Sets', '#A855F7']]
  return (
    <Phone bg="#0A0A0A">
      <div className="px-2.5 pb-2 pt-2.5" style={{ background: 'linear-gradient(180deg,rgba(59,130,246,.25),#0A0A0A)' }}>
        <div className="flex items-center gap-1.5">
          <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#3B82F6] text-[8px] font-bold text-white">A</span>
          <div>
            <p className="text-[8px] font-bold text-white">Hello, Aedrian! 👋</p>
            <Pill style={{ background: 'rgba(249,115,22,.2)', color: '#FB923C' }}>🔥 4 day streak</Pill>
          </div>
        </div>
      </div>
      <div className="mx-2 rounded-xl p-2 text-white" style={{ background: 'linear-gradient(135deg,#3B82F6,#8B5CF6)' }}>
        <p className="text-[8px] font-bold">Keep Pushing!</p>
        <p className="text-[6.5px] opacity-85">You're doing great this month!</p>
      </div>
      <p className="mx-2 mt-2 text-[8px] font-bold text-white">This Month</p>
      <div className="grid grid-cols-2 gap-1.5 p-2 pt-1">
        {stats.map(([l, c]) => (
          <div key={l} className="rounded-lg border border-white/5 bg-[#1A1A1A] p-1.5">
            <span className="block h-2 w-2 rounded" style={{ background: c }} />
            <p className="mt-0.5 text-[6.5px] text-white/60">{l}</p>
          </div>
        ))}
      </div>
      <div className="absolute inset-x-0 bottom-0 flex justify-around border-t border-white/5 bg-[#1A1A1A] py-2 text-[6.5px]">
        {['Home', 'Exercises', 'History', 'Profile'].map((l, i) => (
          <span key={l} className={i === 0 ? 'font-semibold text-[#3B82F6]' : 'text-white/50'}>{l}</span>
        ))}
      </div>
      <span className="absolute bottom-8 right-2 rounded-full bg-[#3B82F6] px-2 py-1 text-[7px] font-semibold text-white shadow-lg">+ Start Workout</span>
    </Phone>
  )
}

function OkayNext() {
  const songs = [
    ['01', 'Intro', '4/4', '#F43F5E'],
    ['02', 'Midnight Run', '6/8', '#38BDF8'],
    ['03', 'Golden Hour', '4/4', '#8B5CF6'],
    ['04', 'Slow Burn', '3/4', '#10B981'],
    ['05', 'Encore', '4/4', '#EC4899'],
    ['06', 'Closer', '6/8', '#14B8A6'],
    ['07', 'Outro', '4/4', '#F97316'],
  ]
  const btn = (label, c, primary) => (
    <span
      className="rounded px-1.5 py-[3px] text-[5.5px] font-semibold"
      style={primary ? { background: c, color: '#000' } : { background: `${c}22`, color: c, border: `1px solid ${c}55` }}
    >
      {label}
    </span>
  )
  return (
    <div className="mx-auto mt-5 w-[90%] overflow-hidden rounded-t-lg border border-[#252525] bg-[#080808] text-[7px] shadow-xl">
      <div className="flex h-[30px] items-center gap-2 border-b border-[#252525] bg-[#161616] px-2">
        <span className="h-3.5 w-3.5 rounded-sm bg-[#F59E0B]" />
        <div className="leading-none">
          <p className="text-[8px] font-extrabold tracking-tight text-[#F59E0B]">OkayNext</p>
          <p className="mt-0.5 text-[5px] text-[#C4C4C4]">Sunday Gig.als</p>
        </div>
        <div className="ml-auto flex items-center gap-1.5">
          <div>
            <p className="text-[4px] tracking-widest text-[#8a8a8a]">SETLIST · 5 SONGS</p>
            <p className="w-14 rounded border border-[#252525] bg-[#0F0F0F] px-1 py-[2px] text-[5.5px] text-[#E4E4E4]">Main Set ▾</p>
          </div>
          <div>
            <p className="text-[4px] tracking-widest text-[#8a8a8a]">MIDI</p>
            <p className="rounded border border-[#252525] bg-[#0F0F0F] px-1 py-[2px] text-[5.5px] text-[#E4E4E4]">♪ No MIDI ▾</p>
          </div>
          <div>
            <p className="text-[4px] tracking-widest text-[#8a8a8a]">ABLETON</p>
            <p className="rounded-full bg-[#22C55E]/15 px-1.5 py-[2px] text-[5.5px] font-semibold text-[#22C55E]">● Live</p>
          </div>
          <span className="h-4 w-px bg-[#252525]" />
          {btn('▦ Scenes', '#8B5CF6')}
          {btn('♫ Samples', '#10B981')}
          {btn('⛶ Perform', '#F59E0B', true)}
          <span className="text-[8px] text-[#C4C4C4]">⚙</span>
        </div>
      </div>
      <div className="h-px bg-gradient-to-r from-[#F59E0B] via-[#F59E0B] to-transparent" />
      <div className="flex h-[235px]">
        <div className="flex-1 space-y-1 px-2 py-1.5">
          {songs.map(([n, s, t, c], i) => (
            <div
              key={n}
              className="relative flex h-[24px] items-center overflow-hidden rounded-[7px]"
              style={{
                background: i === 1 ? 'rgba(245,158,11,.06)' : '#0F0F0F',
                border: `1px solid ${i === 1 ? 'rgba(245,158,11,.5)' : '#252525'}`,
              }}
            >
              <span
                className="flex h-full w-6 items-center justify-center text-[8.5px] font-black"
                style={{ background: i === 1 ? 'rgba(245,158,11,.15)' : `${c}22`, color: i === 1 ? '#F59E0B' : c }}
              >
                {n}
              </span>
              <span className="flex-1 px-2 text-[7.5px] text-[#FAFAFA]" style={{ fontWeight: i === 1 ? 700 : 500 }}>{s}</span>
              <span className="mr-1 rounded bg-[#1E1E1E] px-1 text-[5.5px] text-[#C4C4C4]">{t}</span>
              {i === 2 && <span className="mr-2 rounded border border-[#F59E0B]/40 bg-[#F59E0B]/15 px-1 text-[5px] font-bold text-[#F59E0B]">NEXT</span>}
              {i === 1 && <span className="absolute bottom-0 left-6 h-[2px] bg-gradient-to-r from-[#D97706] via-[#F59E0B] to-transparent" style={{ width: '45%' }} />}
            </div>
          ))}
        </div>
        <div className="flex w-[30%] flex-col gap-1.5 py-1.5 pr-1.5">
          <div className="flex-1 rounded-[14px] border border-[#252525] bg-[#0F0F0F] px-2 py-1.5">
            <div className="text-center leading-none">
              <p className="text-[11px] font-bold text-[#F59E0B]">120.0</p>
              <p className="mt-0.5 text-[6px] font-medium text-[#C4C4C4]">4/4</p>
            </div>
            <div className="my-1.5 h-px bg-[#252525]" />
            <div className="flex items-center justify-between">
              <span className="text-[9px] text-[#F59E0B]">⏮</span>
              <span
                className="flex h-[22px] w-[22px] items-center justify-center rounded-full border border-[#F59E0B] text-[8px] text-[#F59E0B]"
                style={{ background: 'linear-gradient(135deg,rgba(245,158,11,.28),rgba(245,158,11,.1))' }}
              >
                ▶
              </span>
              <span className="text-[9px] text-[#F59E0B]">⏭</span>
            </div>
            <div className="mt-1.5 flex items-center justify-evenly rounded-[7px] border border-[#252525] bg-[#161616] p-[2px]">
              <span className="flex h-[14px] w-[14px] items-center justify-center text-[7px] text-[#EF4444]">■</span>
              <span className="h-3 w-px bg-[#252525]" />
              <span className="flex h-[14px] w-[14px] items-center justify-center text-[7px] text-[#EF4444]">●</span>
            </div>
            <p className="mt-1.5 flex items-center justify-center gap-1 rounded-[6px] border border-[#252525] py-[3px] text-[5.5px] font-bold tracking-widest text-[#C4C4C4]">
              ↻ LOOP
            </p>
            <div className="my-1.5 h-px bg-[#252525]" />
            <div className="flex justify-around">
              {[['MAIN', 0.75, '#F59E0B', '-3.2 dB'], ['CUE', 0.5, '#448AFF', '-12 dB']].map(([l, v, c, t]) => (
                <div key={l} className="flex flex-col items-center">
                  <svg viewBox="0 0 36 36" className="h-[22px] w-[22px]">
                    <circle cx="18" cy="18" r="14" fill="none" stroke="#252525" strokeWidth="3.5" strokeDasharray="66 88" strokeLinecap="round" transform="rotate(135 18 18)" />
                    <circle cx="18" cy="18" r="14" fill="none" stroke={c} strokeWidth="3.5" strokeDasharray={`${66 * v} 88`} strokeLinecap="round" transform="rotate(135 18 18)" />
                  </svg>
                  <span className="text-[4.5px] text-[#FAFAFA]">{t}</span>
                  <span className="text-[4px] tracking-wider text-[#8a8a8a]">{l}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="rounded-[14px] border border-[#252525] bg-[#0F0F0F] p-1.5">
            <div className="flex items-center rounded-[7px] border border-[#252525] bg-[#161616] px-1 py-[2px] text-[6px] text-[#C4C4C4]">
              <span>‹</span>
              <span className="flex-1 text-center text-[5.5px] font-bold">Pads 1–4</span>
              <span>›</span>
            </div>
            <div className="mt-1 grid grid-cols-2 gap-1">
              {['#F43F5E', '#38BDF8', '#8B5CF6', '#10B981'].map((c, i) => (
                <span
                  key={c}
                  className="flex aspect-square items-center justify-center rounded-[7px] text-[5px] text-[#FAFAFA]"
                  style={{ background: `${c}2a`, border: `1px solid ${i === 1 ? c : '#252525'}` }}
                >
                  Pad {i + 1}
                </span>
              ))}
            </div>
            <p className="mt-1 rounded-[6px] border border-[#EF4444]/40 bg-[#EF4444]/10 py-[3px] text-center text-[5.5px] font-bold text-[#EF4444]">■ Stop</p>
          </div>
        </div>
      </div>
    </div>
  )
}

function ManageMo() {
  const kpis = [['Total Items', '#b91c1c'], ['Available', '#15803d'], ['Borrowed', '#d97706'], ['Maintenance', '#2563eb'], ['User-Owned', '#7c3aed']]
  const nav = [
    ['Dashboard', LineChart],
    ['All Items', Warehouse],
    ['By Department', Building2],
    ['Requests', ClipboardList],
    ['Analytics', BarChart3],
    ['Reports', FileText],
    ['Condemnation', Ban],
    ['Users', Users],
    ['Settings', Settings],
  ]
  return (
    <div className="mx-auto mt-5 w-[88%] overflow-hidden rounded-t-lg border border-[#e5e7eb] bg-white text-[8px] shadow-xl">
      <div className="flex h-[250px]">
        <div className="flex w-[22%] flex-col border-r border-[#e5e7eb] bg-white">
          <div className="flex items-center justify-between gap-1 border-b border-[#f0f0f0] px-2 py-1.5">
            <span className="flex min-w-0 items-center gap-1">
              <img src={`${import.meta.env.BASE_URL}projects/managemo-logo.png`} alt="" className="h-3.5 w-auto shrink-0 object-contain" />
              <span className="truncate text-[7.5px] font-extrabold tracking-tight text-[#111]">ManageMo</span>
            </span>
            <span className="text-[6px] text-[#999]">✕</span>
          </div>
          <div className="flex-1 space-y-px p-1">
            {nav.map(([n, Icon], i) => (
              <p
                key={n}
                className="flex items-center gap-1 whitespace-nowrap rounded-[4px] px-1 py-[2.5px] text-[6px] font-medium"
                style={i === 0 ? { background: '#8B0000', color: '#fff', fontWeight: 600 } : { color: '#555' }}
              >
                <Icon size={7} strokeWidth={2.2} className="shrink-0" />
                {n}
              </p>
            ))}
          </div>
        </div>
        <div className="flex-1 bg-white">
          <div className="flex h-[22px] items-center justify-between border-b border-[#e5e7eb] px-2">
            <span className="text-[7.5px] font-bold text-[#111]">Dashboard</span>
            <span className="flex items-center gap-1.5">
              <span className="relative h-2.5 w-2.5 rounded-full bg-[#9ca3af]">
                <span className="absolute -right-1 -top-1 h-2 w-2 rounded-full bg-[#8B0000]" />
              </span>
              <span className="flex items-center gap-1 rounded-md border border-[#e5e7eb] px-1 py-px">
                <span className="h-3 w-3 rounded-sm bg-[#8B0000]" />
                <span className="leading-none">
                  <span className="block text-[5.5px] font-semibold text-[#111]">Administrator</span>
                  <span className="block text-[4.5px] text-[#999]">Admin</span>
                </span>
                <span className="text-[4.5px] text-[#999]">▼</span>
              </span>
            </span>
          </div>
          <div className="grid grid-cols-5 gap-1 p-2">
            {kpis.map(([l]) => (
              <div key={l} className="rounded border border-[#e5e7eb] bg-white p-1">
                <p className="text-[5.5px] text-[#999]">{l}</p>
                <p className="text-[9px] font-bold text-[#111]">{[248, 176, 41, 17, 14][kpis.findIndex((k) => k[0] === l)]}</p>
              </div>
            ))}
          </div>
          <div className="grid grid-cols-3 gap-1.5 px-2">
            <div className="flex h-14 items-center justify-center rounded border border-[#e5e7eb]">
              <span className="h-8 w-8 rounded-full" style={{ background: 'conic-gradient(#16a34a 0 70%, #d97706 70% 88%, #2563eb 88% 100%)', mask: 'radial-gradient(circle,transparent 45%,#000 46%)', WebkitMask: 'radial-gradient(circle,transparent 45%,#000 46%)' }} />
            </div>
            <div className="flex h-14 items-center justify-center rounded border border-[#e5e7eb]">
              <span className="h-8 w-8 rounded-full" style={{ background: 'conic-gradient(#d97706 0 30%, #16a34a 30% 85%, #dc2626 85% 100%)', mask: 'radial-gradient(circle,transparent 45%,#000 46%)', WebkitMask: 'radial-gradient(circle,transparent 45%,#000 46%)' }} />
            </div>
            <div className="flex h-14 items-end rounded border border-[#e5e7eb] p-1">
              <svg viewBox="0 0 60 30" className="h-full w-full"><polyline fill="none" stroke="#8B0000" strokeWidth="2" points="0,24 10,18 20,22 30,10 40,14 50,6 60,9" /></svg>
            </div>
          </div>
          <div className="mx-2 mt-1.5 rounded border border-[#e5e7eb] p-1.5">
            <p className="text-[6px] font-semibold text-[#111]">Department Inventory Overview</p>
            <div className="mt-1 flex h-9 items-end justify-around">
              {[[60, 20, 8, 12], [45, 15, 5, 9], [80, 30, 10, 16], [35, 10, 4, 6], [55, 22, 6, 11], [70, 18, 9, 14]].map((g, i) => (
                <span key={i} className="flex h-full items-end gap-px">
                  {g.map((h, j) => (
                    <span key={j} className="w-1 rounded-t-sm" style={{ height: `${h}%`, background: ['#8B0000', '#d97706', '#2563eb', '#7c3aed'][j] }} />
                  ))}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

function PresentPo() {
  return (
    <Phone bg="#F7F9FC">
      <div className="rounded-b-xl px-2.5 pb-3 pt-2.5 text-white" style={{ background: 'linear-gradient(135deg,#0D47A1,#1565C0 50%,#1976D2)' }}>
        <div className="flex items-center justify-between">
          <div>
            <p className="text-[6.5px] opacity-80">Good morning!</p>
            <p className="text-[10px] font-bold">Prof. Aedrian</p>
          </div>
          <span className="flex h-5 w-5 items-center justify-center rounded-full bg-white/25 text-[8px] font-bold">A</span>
        </div>
        <Pill style={{ background: 'rgba(255,255,255,.18)', marginTop: 6 }}>📅 Monday, December 22</Pill>
      </div>
      <div className="grid grid-cols-3 gap-1 px-2 pt-2">
        {[['Total', '32', '#1565C0'], ['Present', '27', '#16a34a'], ['Absent', '5', '#FF6E6E']].map(([l, n, c]) => (
          <div key={l} className="rounded-lg bg-white p-1.5 text-center shadow-sm">
            <p className="text-[10px] font-bold" style={{ color: c }}>{n}</p>
            <p className="text-[6px] text-gray-500">{l}</p>
          </div>
        ))}
      </div>
      <div className="mx-2 mt-2 flex items-center gap-2 rounded-lg bg-white p-2 shadow-sm">
        <span className="flex h-9 w-9 items-center justify-center rounded-full border-[3px] border-[#16a34a] text-[8px] font-bold text-[#16a34a]">84%</span>
        <div>
          <p className="text-[7px] font-bold text-gray-800">Today's Attendance Rate</p>
          <p className="text-[6.5px] text-gray-500">27 of 32 students present</p>
        </div>
      </div>
      <div className="mx-2 mt-2 rounded-lg py-1.5 text-center text-[8px] font-bold text-white" style={{ background: 'linear-gradient(90deg,#1565C0,#1E88E5)' }}>Scan Faces</div>
      <p className="mx-2 mt-2 text-[7px] font-bold text-gray-800">Recent Scans</p>
      <div className="mx-2 mt-1 flex items-center gap-1.5 rounded-lg bg-white p-1.5 shadow-sm">
        <span className="flex h-4 w-4 items-center justify-center rounded-full bg-[#1976D2] text-[6px] text-white">M</span>
        <span className="flex-1 text-[6.5px] font-semibold text-gray-800">Maria Santos</span>
        <Pill style={{ background: '#E8F5E9', color: '#16a34a' }}>Present</Pill>
      </div>
      <FloatingNav items={['Dashboard', 'Students', 'Records', 'Classes']} active={0} color="#1565C0" />
    </Phone>
  )
}

function LingapApu() {
  const stats = [['TOTAL SENIORS', '1,284', '#22c55e'], ['ACTIVE', '412', '#3b82f6'], ['TRANSACTIONS', '3,906', '#8b5cf6'], ['DISTRIBUTED', '₱2.1M', '#f59e0b']]
  return (
    <div className="mx-auto mt-5 w-[88%] overflow-hidden rounded-t-lg border border-[#e5e7eb] bg-[#f8fafc] text-[8px] shadow-xl">
      <div className="flex items-center justify-between border-b border-[#e5e7eb] bg-white px-3 py-1.5">
        <span className="font-bold text-[#0f172a]">LingapApu</span>
        <span className="flex gap-1.5 text-[7px] text-[#64748b]">
          {['Dashboard', 'Seniors', 'Register', 'Benefits', 'Staff'].map((n, i) => (
            <span key={n} className="rounded-full px-1.5 py-0.5" style={i === 0 ? { background: '#22c55e', color: '#fff' } : undefined}>{n}</span>
          ))}
        </span>
      </div>
      <div className="m-2 flex items-center justify-between rounded-lg bg-[#22c55e] px-3 py-2 text-white">
        <div>
          <p className="text-[10px] font-bold">Admin Dashboard</p>
          <p className="text-[6.5px] opacity-90">Welcome back, Administrator</p>
        </div>
        <span className="rounded bg-white/20 px-2 py-1 font-mono text-[9px]">09:41 AM</span>
      </div>
      <div className="grid grid-cols-4 gap-1.5 px-2">
        {stats.map(([l, v, c]) => (
          <div key={l} className="rounded border border-[#e5e7eb] bg-white p-1.5" style={{ borderLeft: `3px solid ${c}` }}>
            <p className="text-[5.5px] font-semibold text-[#64748b]">{l}</p>
            <p className="text-[10px] font-bold text-[#0f172a]">{v}</p>
          </div>
        ))}
      </div>
      <div className="grid grid-cols-2 gap-1.5 p-2">
        <div className="flex h-14 items-center justify-center rounded border border-[#e5e7eb] bg-white">
          <span className="h-9 w-9 rounded-full" style={{ background: 'conic-gradient(#3b82f6 0 44%, #ec4899 44% 100%)', mask: 'radial-gradient(circle,transparent 45%,#000 46%)', WebkitMask: 'radial-gradient(circle,transparent 45%,#000 46%)' }} />
        </div>
        <div className="flex h-14 items-end gap-1 rounded border border-[#e5e7eb] bg-white p-2">
          {[30, 55, 80, 65, 40].map((h, i) => (
            <span key={i} className="flex-1 rounded-t bg-[#22c55e]" style={{ height: `${h}%` }} />
          ))}
        </div>
      </div>
    </div>
  )
}

function OvaCare() {
  const nav = [['Home', '#EC407A'], ['Health', '#757575'], ['Risk', '#757575'], ['Learn', '#757575'], ['Workout', '#757575']]
  return (
    <Phone bg="#FEF7FA">
      <div className="bg-white/80 px-2.5 py-1.5 text-[7px] font-semibold text-gray-800">OvaCare Dashboard</div>
      <div className="mx-2 mt-1 rounded-[14px] p-2 text-white shadow-md" style={{ background: 'linear-gradient(135deg,#EC407A,#BA68C8 50%,#64B5F6)', boxShadow: '0 4px 10px rgba(236,64,122,.3)' }}>
        <div className="flex items-center gap-1.5">
          <span className="h-5 w-5 rounded-md bg-white/90" />
          <div className="flex-1 leading-tight">
            <p className="text-[6px] opacity-90">Welcome back,</p>
            <p className="text-[10px] font-bold">Maria</p>
          </div>
          <span className="relative flex h-4 w-4 items-center justify-center rounded-full bg-white/25 text-[7px]">
            🔔
            <span className="absolute -right-1 -top-1 flex h-2.5 w-2.5 items-center justify-center rounded-full bg-[#EF5350] text-[5px] font-bold">3</span>
          </span>
        </div>
        <div className="mt-1.5 grid grid-cols-3 gap-1">
          {[['Weight', '62 kg'], ['Age', '24'], ['Height', '160 cm']].map(([l, v]) => (
            <div key={l} className="rounded-lg border border-white/30 bg-white/15 py-1 text-center">
              <p className="text-[8px] font-bold">{v}</p>
              <p className="text-[5.5px] opacity-85">{l}</p>
            </div>
          ))}
        </div>
      </div>
      <p className="mx-2.5 mt-2 text-[8px] font-bold text-[#C2185B]">Health Overview</p>
      <div className="mx-2 mt-1 space-y-1">
        {[['Last Menstrual Cycle', 'Dec 3', '#E91E63'], ["Today's Hydration", '1200 ml', '#009688'], ['Latest Symptom', 'Mild fatigue', '#FF9800']].map(([t, v, c]) => (
          <div key={t} className="flex items-center gap-1.5 rounded-lg bg-white p-1.5 shadow-sm">
            <span className="h-4 w-4 rounded-full" style={{ background: `${c}26`, border: `2px solid ${c}` }} />
            <div className="leading-tight">
              <p className="text-[6.5px] font-semibold text-gray-800">{t}</p>
              <p className="text-[6px] text-gray-500">{v}</p>
            </div>
          </div>
        ))}
      </div>
      <p className="mx-2.5 mt-2 text-[8px] font-bold text-[#388E3C]">Lifestyle &amp; Wellness</p>
      <div className="mx-2 mt-1 rounded-lg bg-white p-1.5 shadow-sm">
        <p className="text-[7px] font-bold text-gray-800">🥗 Healthy Eating</p>
        <p className="mt-0.5 flex items-center gap-1 text-[6px] text-gray-600"><span className="text-[#388E3C]">●</span>Low-GI carbohydrates</p>
      </div>
      <div className="absolute inset-x-0 bottom-0 flex justify-around rounded-t-[14px] bg-white px-1 pb-1.5 pt-1.5 shadow-[0_-2px_8px_rgba(0,0,0,.08)]">
        {nav.map(([l, c], i) => (
          <span key={l} className="flex flex-col items-center gap-0.5 rounded-lg px-1 py-0.5 text-[5px]" style={i === 0 ? { background: `${c}26`, color: c, fontWeight: 600 } : { color: c }}>
            <span className="h-2.5 w-2.5 rounded-sm" style={{ background: c, opacity: i === 0 ? 1 : 0.45 }} />
            {l}
          </span>
        ))}
      </div>
    </Phone>
  )
}

function PowerTrack() {
  const sections = [['Generation and Transmission', '₱ 612.40', '#2962FF'], ['Distribution', '₱ 238.15', '#E040FB'], ['Others', '₱ 96.80', '#FF1744']]
  return (
    <Phone bg="#FFFFFF">
      <div className="flex items-center justify-between bg-[#4CAF50] px-2.5 py-1.5 text-white">
        <span className="text-[7px] font-bold">⚡ PowerTrack</span>
        <span className="text-[8px]">☰</span>
      </div>
      <div className="mx-2 mt-2 flex items-center justify-between rounded-[8px] bg-[#4CAF50] p-2 text-white" style={{ boxShadow: '0 3px 2px rgba(158,158,158,.7)' }}>
        <div>
          <p className="text-[6px]">Account Number: 123456</p>
          <p className="text-[28px] font-bold leading-none">500</p>
        </div>
        <span className="rounded bg-[#FF9800] px-1 py-2 text-[6px] font-bold [writing-mode:vertical-rl]">KW/H</span>
      </div>
      <div className="mx-2 mt-1.5 flex items-center justify-between rounded-[8px] bg-white p-1.5 shadow-md">
        <div>
          <p className="text-[6px] text-gray-500">Total Amount:</p>
          <p className="text-[10px] font-bold text-[#4CAF50]">₱ 1500</p>
        </div>
        <span className="flex h-5 w-5 items-center justify-center bg-[#4CAF50] text-[8px] text-white">💳</span>
      </div>
      {sections.map(([t, v, c]) => (
        <div key={t} className="mx-2 mt-1.5">
          <p className="text-[6.5px] font-bold text-gray-900">{t}</p>
          <div className="mt-0.5 flex items-center justify-between rounded-[7px] bg-white px-1.5 py-1 shadow-sm ring-1 ring-black/5">
            <span className="text-[6px] font-bold text-gray-800">Charges</span>
            <span className="text-[8px] font-bold" style={{ color: c }}>{v}</span>
          </div>
        </div>
      ))}
      <div className="absolute inset-x-0 bottom-0 flex justify-around border-t border-gray-200 bg-white py-1.5 text-[5.5px]">
        <span className="font-semibold text-[#4CAF50]">▦ Dashboard</span>
        <span className="text-gray-500">📈 Monthly Consumption</span>
      </div>
    </Phone>
  )
}

function OvaCare2() {
  const weights = [['Cycle Regularity', '35%'], ['Symptom Patterns', '25%'], ['Weight Stability', '20%'], ['Hydration', '10%']]
  const factors = [
    ['Cycle Regularity', 'Moderate', '#F57C00', 62],
    ['Symptom Patterns', 'Moderate', '#F57C00', 48],
    ['Weight Stability', 'Low', '#388E3C', 18],
    ['Hydration Level', 'Low', '#388E3C', 22],
  ]
  return (
    <Phone bg="#FEF7FA">
      <div className="bg-white/80 px-2.5 py-1.5 text-[7px] font-semibold text-gray-800">OvaCare Dashboard</div>
      <div className="grid grid-cols-2 gap-1.5 px-2 pt-2">
        <div className="rounded-[12px] p-2 text-center" style={{ background: 'rgba(245,124,0,.09)', boxShadow: '0 3px 8px rgba(245,124,0,.1)' }}>
          <span className="text-[14px] text-[#F57C00]">⚠</span>
          <p className="text-[7.5px] font-semibold text-gray-900">PCOS Risk</p>
          <p className="text-[7px] font-medium text-[#F57C00]">Moderate</p>
        </div>
        <div className="rounded-[12px] bg-white p-2 text-center shadow-sm">
          <p className="text-[6.5px] text-gray-500">Score</p>
          <p className="text-[14px] font-bold leading-none text-[#F57C00]">42.5</p>
          <p className="text-[5.5px] text-gray-500">/100</p>
          <p className="text-[4.5px] text-gray-400">Updated: 2026-12-22</p>
        </div>
      </div>
      <div className="mx-2 mt-1.5 rounded-[9px] border border-gray-200 bg-gray-50 p-1.5">
        <p className="text-[6.5px] font-semibold text-gray-900">Scoring Weights</p>
        <div className="mt-1 grid grid-cols-4 gap-1">
          {weights.map(([l, w]) => (
            <div key={l} className="leading-tight">
              <p className="text-[5px] text-gray-800">{l}</p>
              <p className="text-[5.5px] font-medium text-gray-500">{w}</p>
            </div>
          ))}
        </div>
      </div>
      <div className="mx-2 mt-1.5 rounded-[12px] bg-white p-2 shadow-sm">
        <p className="text-[7.5px] font-bold text-gray-900">Key Factors</p>
        <div className="mt-1 space-y-1.5">
          {factors.map(([n, sev, c, v]) => (
            <div key={n}>
              <div className="flex items-center justify-between">
                <span className="text-[6.5px] font-semibold text-gray-800">{n}</span>
                <span className="rounded-full px-1.5 py-px text-[5px] font-bold text-white" style={{ background: c }}>{sev}</span>
              </div>
              <div className="mt-0.5 h-1 rounded-full bg-gray-200">
                <div className="h-1 rounded-full" style={{ width: `${v}%`, background: c }} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </Phone>
  )
}

function PowerTrack2() {
  const months = ['J', 'F', 'M', 'A', 'M', 'J', 'J', 'A', 'S', 'O', 'N', 'D']
  return (
    <Phone bg="#FFFFFF">
      <div className="bg-[#4CAF50] px-2.5 py-1.5 text-[7px] font-bold text-white">Monthly Consumption</div>
      <div className="grid grid-cols-2 gap-1.5 p-2">
        <div className="rounded-lg bg-[#FF9800] p-1.5 text-white">
          <p className="text-[7px]">🕒</p>
          <p className="text-[9px] font-bold">10:42:18</p>
        </div>
        <div className="rounded-lg bg-[#4CAF50] p-1.5 text-white">
          <p className="text-[7px]">📅</p>
          <p className="text-[9px] font-bold">Dec 22</p>
        </div>
      </div>
      <div className="mx-2 rounded-lg bg-white p-1.5 shadow-md ring-1 ring-black/5">
        <p className="text-[6.5px] font-bold text-gray-800">kWh per month</p>
        <svg viewBox="0 0 120 70" className="mt-1 h-[90px] w-full">
          {[15, 30, 45, 60].map((y) => <line key={y} x1="0" x2="120" y1={y} y2={y} stroke="#eee" strokeWidth="0.6" />)}
          <polyline fill="rgba(76,175,80,.15)" stroke="none" points="0,60 0,44 11,40 22,46 33,32 44,36 55,24 66,28 77,18 88,30 99,22 110,12 120,16 120,60" />
          <polyline fill="none" stroke="#4CAF50" strokeWidth="1.6" strokeLinejoin="round" points="0,44 11,40 22,46 33,32 44,36 55,24 66,28 77,18 88,30 99,22 110,12 120,16" />
        </svg>
        <div className="flex justify-between text-[5px] text-gray-500">
          {months.map((m, i) => <span key={i}>{m}</span>)}
        </div>
      </div>
      <div className="mx-2 mt-1.5 flex items-center justify-between rounded-lg bg-white p-1.5 shadow-sm ring-1 ring-black/5">
        <span className="text-[6.5px] font-bold text-gray-800">Peak month</span>
        <span className="text-[8px] font-bold text-[#FF9800]">Oct · 540 kWh</span>
      </div>
      <div className="absolute inset-x-0 bottom-0 flex justify-around border-t border-gray-200 bg-white py-1.5 text-[5.5px]">
        <span className="text-gray-500">▦ Dashboard</span>
        <span className="font-semibold text-[#4CAF50]">📈 Monthly Consumption</span>
      </div>
    </Phone>
  )
}

function AquaFresh2() {
  return (
    <Phone bg="#EFF6FF">
      <div className="flex items-center justify-between rounded-b-xl px-2.5 py-2 text-white" style={{ background: 'linear-gradient(135deg,#1565C0,#0D47A1)' }}>
        <span className="text-[8px] font-bold">Hello, Customer</span>
        <span className="text-[8px]">⎋</span>
      </div>
      <p className="mx-2.5 mt-2 text-[9px] font-bold text-[#1A2332]">Place a New Order</p>
      <div className="mx-2 mt-1.5 space-y-1">
        {['5-gallon round', '5-gallon slim', '1-gallon bottle'].map((c, i) => (
          <div key={c} className="flex items-center gap-1.5 rounded-lg bg-white p-1.5 shadow-sm" style={i === 0 ? { outline: '1.5px solid #1565C0' } : undefined}>
            <span className="flex h-2.5 w-2.5 items-center justify-center rounded-full border border-[#1565C0]">
              {i === 0 && <span className="h-1.5 w-1.5 rounded-full bg-[#1565C0]" />}
            </span>
            <span className="text-[6.5px] text-[#1A2332]">{c}</span>
          </div>
        ))}
      </div>
      <div className="mx-2 mt-2 grid grid-cols-2 overflow-hidden rounded-full border border-[#1565C0]/40 text-center text-[6.5px] font-semibold">
        <span className="bg-[#1565C0]/15 py-1 text-[#1565C0]">✓ Pay Now</span>
        <span className="py-1 text-gray-500">Unpaid</span>
      </div>
      <p className="mx-2.5 mt-2 flex items-center gap-1 text-[6.5px] text-[#1A2332]">
        <span className="h-2.5 w-2.5 rounded-sm border border-gray-400" /> Unscheduled Pickup
      </p>
      <p className="mx-2 mt-2 rounded-full bg-[#1565C0] py-1.5 text-center text-[7.5px] font-bold text-white">Place Order</p>
      <FloatingNav items={['Place Order', 'My Orders']} active={0} color="#1565C0" />
    </Phone>
  )
}

function PresentPo2() {
  return (
    <Phone bg="linear-gradient(160deg,#0D47A1,#1565C0 55%,#1976D2)">
      <div className="mt-6 flex flex-col items-center text-white">
        <span className="flex h-9 w-9 items-center justify-center rounded-2xl bg-white/20 text-[16px]">🙂</span>
        <p className="mt-1.5 text-[12px] font-bold">PresentPo</p>
      </div>
      <div className="mx-2.5 mt-3 rounded-xl bg-white p-2.5 shadow-lg">
        <p className="text-[9px] font-bold text-gray-900">Welcome Back</p>
        <p className="text-[6px] text-gray-500">Sign in to continue</p>
        <p className="mt-2 rounded-md border border-gray-300 px-1.5 py-1 text-[6.5px] text-gray-500">👤 Username</p>
        <p className="mt-1.5 rounded-md border border-gray-300 px-1.5 py-1 text-[6.5px] text-gray-500">🔒 Password</p>
        <p className="mt-1 text-right text-[5.5px] font-semibold text-[#1565C0]">Forgot Password?</p>
        <p className="mt-1.5 rounded-md py-1.5 text-center text-[7.5px] font-bold text-white" style={{ background: 'linear-gradient(90deg,#1565C0,#1E88E5)' }}>Sign In</p>
      </div>
      <p className="mt-3 text-center text-[6px] text-white/80">Student Attendance Tracker</p>
    </Phone>
  )
}

const MOCKUPS = {
  'power-track-electric-bill-monitoring-mobile-app': { bg: 'radial-gradient(circle at 50% 0%,#4CAF5055,transparent 70%)', node: PowerTrack, second: PowerTrack2 },
  ovacare: { bg: 'radial-gradient(circle at 50% 0%,#EC407A55,transparent 70%)', node: OvaCare, second: OvaCare2 },
  presentpo: { bg: 'radial-gradient(circle at 50% 0%,#1565C066,transparent 70%)', node: PresentPo, second: PresentPo2 },
  lingapapu: { bg: 'radial-gradient(circle at 50% 0%,#22c55e44,transparent 70%)', node: LingapApu },
  gotasknorush: { bg: 'radial-gradient(circle at 50% 0%,#3949AB55,transparent 70%)', node: GoTask },
  aquafresh: { bg: 'radial-gradient(circle at 50% 0%,#1565C066,transparent 70%)', node: AquaFresh, second: AquaFresh2 },
  'g-fit-gym-tracker': { bg: 'radial-gradient(circle at 50% 0%,#3B82F633,transparent 70%)', node: GFit },
  okaynext: { bg: 'radial-gradient(circle at 50% 0%,#F59E0B33,transparent 70%)', node: OkayNext },
  managemo: { bg: 'radial-gradient(circle at 50% 0%,#8B000044,transparent 70%)', node: ManageMo },
}

export function hasMockup(name) {
  return name.toLowerCase() in MOCKUPS
}

export default function ProjectMockup({ name }) {
  const entry = MOCKUPS[name.toLowerCase()]
  if (!entry) return null
  const Node = entry.node
  const Second = entry.second
  return (
    <div className="relative aspect-[2/1] w-full overflow-hidden border-b border-border bg-background" style={{ backgroundImage: entry.bg }} aria-hidden="true">
      <div className="flex justify-center gap-4 transition-transform duration-300 group-hover:-translate-y-1.5">
        <Node />
        {Second && (
          <div className="mt-6">
            <Second />
          </div>
        )}
      </div>
      <span className="pointer-events-none absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-surface to-transparent" />
    </div>
  )
}
