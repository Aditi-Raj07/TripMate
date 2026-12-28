import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Plane, BedDouble, CloudSun, CalendarRange, Workflow, CheckCircle2, ChevronDown, ArrowRight } from 'lucide-react'
import { AGENTS } from './widgets'

const EASE = [0.22, 1, 0.36, 1]
const ICONS = { flight: Plane, hotel: BedDouble, weather: CloudSun, itinerary: CalendarRange, supervisor: Workflow }

/* status: 'done' | 'active' | 'idle' — parent decides; dashboard shows
   supervisor live + others ready. Workspace passes real execution states. */
export default function AgentPipeline({ statuses = {}, className = '' }) {
  const [open, setOpen] = useState(false)

  const statusOf = (id, i) => statuses[id] || (id === 'supervisor' ? 'active' : 'idle')

  return (
    <motion.section
      initial={{ opacity: 0, y: 26 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.7, ease: EASE }}
      className={`rounded-[28px] border border-line bg-card p-6 shadow-sm md:p-7 ${className}`}
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-brand">Multi-Agent System</p>
          <h3 className="mt-1 font-heading text-xl font-bold text-navy">Active AI Travel Agents</h3>
        </div>
        <div className="flex items-center gap-2">
          <Link to="/agent-workspace" className="flex items-center gap-1 text-xs font-bold text-brand hover:underline">
            Open workspace <ArrowRight size={12} />
          </Link>
          <button
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            className="flex items-center gap-1 rounded-full border border-line bg-bg/60 px-3.5 py-1.5 text-[11px] font-bold text-navy/60 transition-colors hover:text-navy"
          >
            {open ? 'Hide details' : 'View details'}
            <motion.span animate={{ rotate: open ? 180 : 0 }} transition={{ duration: 0.25 }}>
              <ChevronDown size={13} />
            </motion.span>
          </button>
        </div>
      </div>

      {/* Pipeline — compact by default */}
      <div className="mt-6 flex items-center">
        {AGENTS.map((a, i) => {
          const Icon = ICONS[a.id] || Plane
          const status = statusOf(a.id, i)
          const done = status === 'done'
          const active = status === 'active'
          return (
            <div key={a.id} className="flex min-w-0 flex-1 items-center last:flex-none">
              <motion.div
                animate={active ? { scale: [1, 1.04, 1] } : {}}
                transition={active ? { repeat: Infinity, duration: 1.6 } : {}}
                className={`group relative flex w-[104px] shrink-0 flex-col items-center gap-2 rounded-2xl border px-2 py-3.5 text-center transition-all duration-300 ${
                  done ? 'border-emerald-500/30 bg-emerald-500/[0.07]'
                    : active ? 'border-brand/40 bg-brand/[0.08] shadow-[0_0_24px_rgba(99,102,241,0.18)]'
                    : 'border-line bg-bg/50 hover:border-navy/20'
                }`}
              >
                <span className={`relative flex h-10 w-10 items-center justify-center rounded-xl transition-colors ${
                  done ? 'bg-emerald-500/15 text-emerald-500'
                    : active ? 'bg-gradient-to-br from-brand to-orchid text-white'
                    : 'bg-navy/[0.06] text-navy/40 group-hover:text-navy/70'
                }`}>
                  {done ? <CheckCircle2 size={18} /> : <Icon size={17} />}
                  {active && (
                    <span className="absolute -inset-1 -z-10 animate-ping rounded-xl bg-brand/30" />
                  )}
                </span>
                <span className="w-full truncate text-[10px] font-bold leading-tight text-navy">
                  {a.name.replace(' Agent', '')}
                </span>
                <span className={`text-[8px] font-bold uppercase tracking-wider ${
                  done ? 'text-emerald-500' : active ? 'text-brand' : 'text-navy/35'
                }`}>
                  {done ? 'Done' : active ? (a.always ? 'Always on' : 'Running') : 'Ready'}
                </span>
              </motion.div>
              {i < AGENTS.length - 1 && (
                <div className="relative mx-1 h-px min-w-[14px] flex-1 bg-line">
                  <motion.span
                    className="absolute inset-y-0 left-0 bg-gradient-to-r from-brand to-orchid"
                    initial={{ width: '0%' }}
                    animate={{ width: done || active ? '100%' : '0%' }}
                    transition={{ duration: 0.8, ease: EASE }}
                  />
                </div>
              )}
            </div>
          )
        })}
      </div>

      {/* Expanded details */}
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: EASE }}
            className="overflow-hidden"
          >
            <div className="mt-5 grid gap-2.5 border-t border-line pt-5 sm:grid-cols-2 lg:grid-cols-5">
              {AGENTS.map((a) => {
                const Icon = ICONS[a.id] || Plane
                const status = statusOf(a.id)
                return (
                  <div key={a.id} className="rounded-xl border border-line bg-bg/50 p-3">
                    <div className="flex items-center gap-2">
                      <Icon size={14} className={status === 'active' ? 'text-brand' : status === 'done' ? 'text-emerald-500' : 'text-navy/35'} />
                      <p className="truncate text-xs font-bold text-navy">{a.name}</p>
                    </div>
                    <p className="mt-1.5 text-[10px] leading-relaxed text-navy/45">{a.desc}</p>
                    <p className="mt-2 flex items-center gap-1 text-[9px] font-bold uppercase tracking-wider text-navy/35">
                      <span className={`h-1.5 w-1.5 rounded-full ${status === 'done' ? 'bg-emerald-500' : status === 'active' ? 'animate-pulse bg-brand' : 'bg-navy/20'}`} />
                      {status === 'done' ? 'Completed' : status === 'active' ? (a.always ? 'Always on' : 'Executing') : 'Standing by'}
                    </p>
                  </div>
                )
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.section>
  )
}
