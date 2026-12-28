import { motion } from 'framer-motion'
import { Plane, Building2, CloudSun, Map, Sparkles, Check } from 'lucide-react'

const SPRING = { type: 'spring', stiffness: 400, damping: 25 }

const ICONS = { flight: Plane, hotel: Building2, weather: CloudSun, itinerary: Map, supervisor: Sparkles }
const ACCENT = { flight: '#0EA5E9', hotel: '#8B5CF6', weather: '#F59E0B', itinerary: '#10B981', supervisor: '#6366F1' }
const TOOLTIP = {
  flight: 'Scanning optimal flights…', hotel: 'Matching boutique stays…',
  weather: 'Forecasting conditions…', itinerary: 'Drafting day-by-day plan…',
  supervisor: 'Merging agent outputs…',
}
const WORK_ANIM = {
  flight: { x: [0, 3, 0], y: [0, -3, 0] },
  hotel: { scale: [1, 1.12, 1] },
  weather: { x: [-2, 2, -2], rotate: [-4, 4, -4] },
  itinerary: { scale: [1, 1.08, 1], rotate: [0, -5, 5, 0] },
  supervisor: { rotate: [0, 360] },
}

export default function AgentRail({ agents, progress = 0, onSelect }) {
  return (
    <div className="relative overflow-hidden rounded-2xl border border-line bg-card/80 px-4 py-2.5 shadow-sm backdrop-blur-md">
      <div className="flex items-center">
        {agents.map((a, i) => {
          const Icon = ICONS[a.key] || Plane
          const accent = ACCENT[a.key] || '#6366F1'
          const done = a.status === 'done' || a.status === 'simdone' || (a.status === 'empty' && a.hasResult)
          const active = a.status === 'running'
          const waiting = !done && !active
          const next = agents[i + 1]
          const nextDone = next && (next.status === 'done' || next.status === 'simdone' || (next.status === 'empty' && a.hasResult))
          const connDone = done && nextDone
          const connActive = done && next && !nextDone

          return (
            <div key={a.key} className="flex min-w-0 flex-1 items-center">
              {/* compact pill */}
              <motion.button
                onClick={() => onSelect?.(a)}
                whileHover={{ y: -2, scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
                transition={SPRING}
                className="group relative flex w-full items-center gap-2.5 rounded-full border px-3 py-2 text-left outline-none transition-colors duration-200"
                style={{
                  borderColor: active ? `${accent}55` : done ? 'rgba(16,185,129,0.3)' : 'var(--color-line)',
                  background: active ? `${accent}14` : done ? 'rgba(16,185,129,0.06)' : 'var(--color-bg)',
                }}
                aria-label={`${a.name} — ${done ? 'completed' : active ? 'working' : 'waiting'}`}
              >
                {active && (
                  <motion.span
                    layoutId="active-agent-spot"
                    className="absolute inset-0 rounded-full"
                    style={{ background: `radial-gradient(closest-side, ${accent}26, transparent)` }}
                    transition={SPRING}
                  />
                )}
                {/* icon circle */}
                <span className="relative flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-line bg-card">
                  <motion.span
                    animate={active ? WORK_ANIM[a.key] : done ? { scale: [0.92, 1.06, 1] } : {}}
                    transition={active ? { repeat: Infinity, duration: a.key === 'supervisor' ? 3 : 1.5, ease: 'easeInOut' } : { duration: 0.4 }}
                    className="flex"
                    style={{ color: done ? '#10B981' : active ? accent : 'var(--color-navy)', opacity: waiting ? 0.35 : 1 }}
                  >
                    <Icon size={15} strokeWidth={2.2} />
                  </motion.span>
                  {active && (
                    <motion.span
                      className="absolute inset-0 rounded-full border-2"
                      style={{ borderColor: accent }}
                      animate={{ scale: [1, 1.35], opacity: [0.55, 0] }}
                      transition={{ repeat: Infinity, duration: 1.6, ease: 'easeOut' }}
                    />
                  )}
                  {done && (
                    <motion.span
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ type: 'spring', stiffness: 500, damping: 20 }}
                      className="absolute -bottom-0.5 -right-0.5 flex h-3.5 w-3.5 items-center justify-center rounded-full bg-emerald-500 text-white"
                    >
                      <Check size={8} strokeWidth={4} />
                    </motion.span>
                  )}
                </span>
                <span className="min-w-0 flex-1">
                  <span className={`block truncate text-[11px] font-bold leading-tight ${done || active ? 'text-navy' : 'text-navy/45'}`}>
                    {a.name.replace(' Agent', '')}
                  </span>
                  <span className="block text-[8px] font-bold uppercase tracking-wider leading-tight"
                    style={{ color: done ? '#10B981' : active ? accent : 'var(--color-navy)', opacity: waiting ? 0.45 : 1 }}>
                    {done ? 'Done' : active ? 'Working' : 'Waiting'}
                  </span>
                </span>
                {/* hover tooltip — above pill, contained */}
                <span className="pointer-events-none absolute -top-8 left-1/2 z-20 w-max -translate-x-1/2 -translate-y-1 whitespace-nowrap rounded-lg border border-line bg-card px-2.5 py-1 text-[9px] font-semibold text-navy opacity-0 shadow-lg transition-all duration-200 group-hover:-translate-y-0 group-hover:opacity-100">
                  {done ? `${a.name} completed` : active ? TOOLTIP[a.key] : a.desc}
                </span>
              </motion.button>

              {/* connector track */}
              {i < agents.length - 1 && (
                <div className="relative mx-2 h-[2px] min-w-[20px] flex-1 self-center rounded-full bg-slate-200 dark:bg-slate-700">
                  {connDone && (
                    <motion.div
                      className="absolute inset-0 rounded-full bg-gradient-to-r from-emerald-500 to-brand"
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: 1 }}
                      style={{ transformOrigin: 'left' }}
                      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                    />
                  )}
                  {connActive && (
                    <>
                      <motion.div
                        className="absolute inset-0 rounded-full bg-gradient-to-r from-emerald-500/60 to-brand/60"
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: 1 }}
                        style={{ transformOrigin: 'left' }}
                        transition={{ duration: 1.5, ease: 'easeOut' }}
                      />
                      <motion.span
                        className="absolute top-1/2 h-2 w-2 -translate-y-1/2 rounded-full"
                        style={{ background: ACCENT[next.key], boxShadow: `0 0 8px ${ACCENT[next.key]}` }}
                        animate={{ x: ['-20%', '300%'] }}
                        transition={{ repeat: Infinity, duration: 1.4, ease: 'linear' }}
                      />
                    </>
                  )}
                </div>
              )}
            </div>
          )
        })}
      </div>

      {/* bottom progress strip */}
      <div className="absolute inset-x-0 bottom-0 h-[2px] bg-line/50">
        <motion.div
          className="h-full bg-gradient-to-r from-brand via-orchid to-emerald-500"
          animate={{ width: `${Math.round(progress * 100)}%` }}
          transition={{ type: 'spring', stiffness: 120, damping: 24 }}
        />
      </div>
    </div>
  )
}
