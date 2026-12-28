import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
} from 'recharts'
import {
  Plane, BedDouble, CloudSun, CalendarRange, Workflow, Check, Plus,
  Trash2, ArrowRight, Sparkles, TrendingDown, Wallet,
} from 'lucide-react'
import { DESTINATIONS } from '../../utils/destinations'

const EASE = [0.22, 1, 0.36, 1]
const inView = { initial: { opacity: 0, y: 26 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, margin: '-60px' }, transition: { duration: 0.7, ease: EASE } }

/* ------------------------------------------------------------------ */
/* Agent orchestration cards                                            */
/* ------------------------------------------------------------------ */
export const AGENTS = [
  { id: 'flight', name: 'Flight Agent', desc: 'Route & flight intelligence', icon: Plane, progress: 82, status: 'Syncing fares' },
  { id: 'hotel', name: 'Hotel Agent', desc: 'Curated stay research', icon: BedDouble, progress: 64, status: 'Comparing stays' },
  { id: 'weather', name: 'Weather Agent', desc: 'Conditions & forecast', icon: CloudSun, progress: 91, status: 'Scanning forecast' },
  { id: 'itinerary', name: 'Itinerary Agent', desc: 'Day-by-day planning', icon: CalendarRange, progress: 47, status: 'Drafting days' },
  { id: 'supervisor', name: 'Supervisor Agent', desc: 'Orchestrating LangGraph workflow', icon: Workflow, progress: 100, status: 'Always on', always: true },
]

export function AgentRow({ onSelect }) {
  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-5">
      {AGENTS.map((a, i) => (
        <motion.button
          key={a.id}
          {...inView}
          transition={{ ...inView.transition, delay: i * 0.06 }}
          onClick={() => onSelect?.(a.id)}
          className="group relative overflow-hidden rounded-2xl border border-navy/[0.08] bg-card p-4 text-left shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-brand/30 hover:shadow-[0_18px_45px_rgba(99,102,241,0.15)]"
        >
          <div className="flex items-start justify-between">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-brand/15 to-orchid/15 text-brand transition-transform duration-300 group-hover:scale-110">
              <a.icon size={18} />
            </span>
            <span className={`relative flex h-2 w-2 ${a.always ? '' : 'animate-pulse'}`}>
              <span className={`absolute inline-flex h-full w-full rounded-full ${a.always ? 'bg-emerald-400' : 'bg-brand'} opacity-60 animate-ping`} />
              <span className={`relative inline-flex h-2 w-2 rounded-full ${a.always ? 'bg-emerald-500' : 'bg-brand'}`} />
            </span>
          </div>
          <p className="mt-3 text-sm font-bold text-navy">{a.name}</p>
          <p className="mt-0.5 line-clamp-1 text-[11px] text-navy/50">{a.desc}</p>
          {a.always ? (
            <span className="mt-2.5 inline-block rounded-full bg-emerald-500/10 px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider text-emerald-600">Always on</span>
          ) : (
            <div className="mt-2.5">
              <div className="h-1 overflow-hidden rounded-full bg-navy/[0.07]">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: `${a.progress}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.1, delay: 0.3 + i * 0.08, ease: EASE }}
                  className="h-full rounded-full bg-gradient-to-r from-brand to-orchid"
                />
              </div>
              <p className="mt-1.5 text-[10px] font-medium text-navy/45">{a.status} · {a.progress}%</p>
            </div>
          )}
        </motion.button>
      ))}
    </div>
  )
}

/* ------------------------------------------------------------------ */
/* Price tracker chart (recharts)                                       */
/* ------------------------------------------------------------------ */
const PRICE_DATA = [
  { d: 'W1', actual: 8420, predicted: 8600 }, { d: 'W2', actual: 8150, predicted: 8500 },
  { d: 'W3', actual: 7980, predicted: 8350 }, { d: 'W4', actual: 7760, predicted: 8150 },
  { d: 'W5', actual: 7610, predicted: 7950 }, { d: 'W6', actual: null, predicted: 7800 },
  { d: 'W7', actual: null, predicted: 7650 }, { d: 'W8', actual: null, predicted: 7480 },
]

export function PriceChart() {
  return (
    <motion.section {...inView} className="rounded-3xl border border-navy/[0.08] bg-card p-6 shadow-sm">
      <div className="mb-4 flex flex-wrap items-start justify-between gap-3">
        <div>
          <h3 className="flex items-center gap-2 font-heading text-lg font-bold text-navy">
            <TrendingDown size={17} className="text-brand" /> Route Price Tracker
          </h3>
          <p className="mt-1 text-xs text-navy/50">Historical vs AI-predicted fares · Delhi → Bali</p>
        </div>
        <div className="flex gap-5 text-right">
          <div><p className="font-heading text-xl font-bold text-navy">₹7,480</p><p className="text-[10px] uppercase tracking-wider text-navy/45">Est. low</p></div>
          <div><p className="font-heading text-xl font-bold text-emerald-600">₹1,120</p><p className="text-[10px] uppercase tracking-wider text-navy/45">Savings</p></div>
        </div>
      </div>
      <div className="h-56">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={PRICE_DATA} margin={{ top: 6, right: 6, bottom: 0, left: -14 }}>
            <defs>
              <linearGradient id="priceFill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#6366F1" stopOpacity={0.45} />
                <stop offset="100%" stopColor="#8B5CF6" stopOpacity={0.02} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 6" stroke="rgba(148,163,184,0.18)" vertical={false} />
            <XAxis dataKey="d" tick={{ fontSize: 10, fill: '#94A3B8' }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fontSize: 10, fill: '#94A3B8' }} axisLine={false} tickLine={false} tickFormatter={(v) => `₹${(v / 1000).toFixed(1)}k`} />
            <Tooltip
              contentStyle={{ borderRadius: 14, border: '1px solid rgba(148,163,184,0.25)', background: 'rgba(15,23,42,0.92)', color: '#fff', fontSize: 12, backdropFilter: 'blur(8px)' }}
              labelStyle={{ color: '#C4B5FD' }}
              formatter={(v, name) => [`₹${v?.toLocaleString('en-IN')}`, name === 'actual' ? 'Booked price' : 'AI prediction']}
            />
            <Area type="monotone" dataKey="actual" stroke="#6366F1" strokeWidth={2.5} fill="none" dot={false} connectNulls={false} />
            <Area type="monotone" dataKey="predicted" stroke="#8B5CF6" strokeWidth={2} strokeDasharray="6 5" fill="url(#priceFill)" dot={false} />
          </AreaChart>
        </ResponsiveContainer>
      </div>
      <p className="mt-3 flex items-center gap-1.5 text-[11px] text-navy/50">
        <Sparkles size={12} className="text-orchid" /> Optimal booking window detected: <span className="font-semibold text-brand">Weeks 5–7</span>
      </p>
    </motion.section>
  )
}

/* ------------------------------------------------------------------ */
/* Smart checklist (localStorage persisted)                            */
/* ------------------------------------------------------------------ */
const DEFAULT_ITEMS = [
  'Passport & ID verification', 'Hotel confirmations', 'Flight check-in (24h prior)',
  'Local transport & SIM card', 'Travel insurance', 'Packing essentials',
]
const LS_KEY = 'tripmate-checklist-v1'

export function Checklist() {
  const [items, setItems] = useState(() => {
    try { return JSON.parse(localStorage.getItem(LS_KEY)) || DEFAULT_ITEMS.map((t) => ({ t, done: false })) }
    catch { return DEFAULT_ITEMS.map((t) => ({ t, done: false })) }
  })
  const [draft, setDraft] = useState('')
  useEffect(() => { try { localStorage.setItem(LS_KEY, JSON.stringify(items)) } catch {} }, [items])

  const pct = items.length ? Math.round((items.filter((i) => i.done).length / items.length) * 100) : 0
  const toggle = (i) => setItems((s) => s.map((it, j) => (j === i ? { ...it, done: !it.done } : it)))
  const add = () => {
    const t = draft.trim()
    if (!t) return
    setItems((s) => [...s, { t, done: false }])
    setDraft('')
  }

  return (
    <motion.section {...inView} className="rounded-3xl border border-navy/[0.08] bg-card p-6 shadow-sm">
      <div className="flex items-center justify-between">
        <h3 className="flex items-center gap-2 font-heading text-lg font-bold text-navy">
          <Check size={17} className="text-emerald-500" /> Smart Checklist
        </h3>
        <span className="rounded-full bg-brand/10 px-2.5 py-1 text-[10px] font-bold text-brand">{pct}% ready</span>
      </div>
      <div className="mt-4 h-2 overflow-hidden rounded-full bg-navy/[0.07]">
        <motion.div animate={{ width: `${pct}%` }} transition={{ duration: 0.6, ease: EASE }} className="h-full rounded-full bg-gradient-to-r from-brand to-orchid" />
      </div>
      <ul className="mt-4 space-y-1">
        <AnimatePresence initial={false}>
          {items.map((it, i) => (
            <motion.li
              key={it.t + i}
              layout
              initial={{ opacity: 0, x: -12 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 12 }}
              className="group flex items-center gap-3 rounded-xl px-2 py-2 hover:bg-navy/[0.04]"
            >
              <button
                onClick={() => toggle(i)}
                aria-label={it.done ? 'Mark incomplete' : 'Mark complete'}
                className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-md border transition-all duration-300 ${
                  it.done ? 'border-brand bg-gradient-to-br from-brand to-orchid text-white' : 'border-navy/25 hover:border-brand'
                }`}
              >
                {it.done && <Check size={12} strokeWidth={3} />}
              </button>
              <span className={`flex-1 text-sm transition-all duration-300 ${it.done ? 'text-navy/40 line-through decoration-brand/50' : 'text-navy/80'}`}>
                {it.t}
              </span>
              <button onClick={() => setItems((s) => s.filter((_, j) => j !== i))} aria-label="Remove item" className="text-navy/25 opacity-0 transition-opacity hover:text-red-500 group-hover:opacity-100">
                <Trash2 size={14} />
              </button>
            </motion.li>
          ))}
        </AnimatePresence>
      </ul>
      <div className="mt-3 flex gap-2">
        <input
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), add())}
          placeholder="Add a custom item…"
          className="min-w-0 flex-1 rounded-xl border border-navy/10 bg-bg px-3.5 py-2.5 text-sm text-navy placeholder:text-navy/35 focus:border-brand focus:outline-none"
        />
        <button onClick={add} className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-brand to-orchid text-white shadow-md shadow-brand/30 transition-transform hover:scale-105" aria-label="Add item">
          <Plus size={16} />
        </button>
      </div>
    </motion.section>
  )
}

/* ------------------------------------------------------------------ */
/* Agent sync ring                                                      */
/* ------------------------------------------------------------------ */
export function SyncRing() {
  const pct = 86
  const r = 34, c = 2 * Math.PI * r
  return (
    <motion.div {...inView} className="flex items-center gap-4 rounded-3xl border border-navy/[0.08] bg-card p-5 shadow-sm">
      <div className="relative h-20 w-20">
        <svg viewBox="0 0 84 84" className="h-full w-full -rotate-90">
          <circle cx="42" cy="42" r={r} fill="none" stroke="rgba(148,163,184,0.18)" strokeWidth="7" />
          <motion.circle
            cx="42" cy="42" r={r} fill="none" stroke="url(#ringGrad)" strokeWidth="7" strokeLinecap="round"
            strokeDasharray={c} initial={{ strokeDashoffset: c }} whileInView={{ strokeDashoffset: c * (1 - pct / 100) }} viewport={{ once: true }} transition={{ duration: 1.4, ease: EASE }}
          />
          <defs>
            <linearGradient id="ringGrad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#6366F1" /><stop offset="100%" stopColor="#8B5CF6" />
            </linearGradient>
          </defs>
        </svg>
        <span className="absolute inset-0 flex items-center justify-center font-heading text-sm font-bold text-navy">{pct}%</span>
      </div>
      <div>
        <p className="flex items-center gap-1.5 text-sm font-bold text-navy"><Workflow size={15} className="text-brand" /> Agent Sync</p>
        <p className="mt-0.5 text-xs text-navy/50">5 active agents · workflow ready</p>
      </div>
    </motion.div>
  )
}

/* ------------------------------------------------------------------ */
/* Recommendations carousel                                             */
/* ------------------------------------------------------------------ */
const TAGS = {
  santorini: ['Beach', 'Culture'], bali: ['Beach', 'Nature'], switzerland: ['Mountains', 'Nature'],
  paris: ['City', 'Culture'], japan: ['City', 'Culture'], kashmir: ['Mountains', 'Nature'],
  dubai: ['City', 'Luxury'], manali: ['Mountains', 'Adventure'], maldives: ['Beach', 'Luxury'],
  iceland: ['Nature', 'Adventure'], rome: ['City', 'Culture'], 'new-zealand': ['Nature', 'Adventure'],
}
const FILTERS = ['Trending', 'Beach', 'Mountains', 'City', 'Culture', 'Nature', 'Luxury', 'Adventure']
const score = (id) => 90 + (id.length * 7 + id.charCodeAt(0)) % 10

export function Recommendations({ onPlan }) {
  const [filter, setFilter] = useState('Trending')
  const list = useMemo(() => {
    if (filter === 'Trending') return DESTINATIONS.slice(0, 8)
    return DESTINATIONS.filter((d) => (TAGS[d.id] || []).includes(filter))
  }, [filter])

  return (
    <motion.section {...inView}>
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <h3 className="font-heading text-xl font-bold text-navy">Explore Personalized Picks</h3>
        <div className="flex gap-1.5 overflow-x-auto pb-1">
          {FILTERS.map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`relative shrink-0 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                filter === f ? 'text-white' : 'border border-navy/10 bg-card text-navy/60 hover:border-brand/40 hover:text-brand'
              }`}
            >
              {filter === f && <motion.span layoutId="rec-pill" className="absolute inset-0 rounded-full bg-gradient-to-r from-brand to-orchid" transition={{ type: 'spring', damping: 30, stiffness: 350 }} />}
              <span className="relative">{f}</span>
            </button>
          ))}
        </div>
      </div>
      <div className="flex gap-4 overflow-x-auto pb-3 [scrollbar-width:thin]">
        {list.map((d, i) => (
          <motion.article
            key={d.id}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55, delay: (i % 6) * 0.05, ease: EASE }}
            className="group w-[240px] shrink-0 overflow-hidden rounded-2xl border border-navy/[0.08] bg-card shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_20px_45px_rgba(99,102,241,0.18)]"
          >
            <div className="relative h-36 overflow-hidden">
              <img src={d.image} alt={d.name} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0B0F19]/80 via-transparent to-transparent" />
              <span className="absolute left-3 top-3 rounded-full bg-white/90 px-2 py-0.5 text-[10px] font-bold text-brand backdrop-blur">{score(d.id)}% Match</span>
              <div className="absolute bottom-2.5 left-3 right-3">
                <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-white/60">{d.country}</p>
                <p className="font-heading text-base font-bold text-white">{d.name}</p>
              </div>
            </div>
            <div className="p-3.5">
              <p className="flex items-center gap-1 text-[11px] font-medium text-navy/50">
                <Wallet size={11} className="text-brand" /> {d.avgBudget}
              </p>
              <button
                onClick={() => onPlan?.(d)}
                className="mt-2.5 flex w-full items-center justify-center gap-1.5 rounded-xl bg-navy/[0.06] py-2 text-xs font-bold text-navy transition-all duration-300 group-hover:bg-gradient-to-r group-hover:from-brand group-hover:to-orchid group-hover:text-white"
              >
                Plan This <ArrowRight size={12} />
              </button>
            </div>
          </motion.article>
        ))}
      </div>
    </motion.section>
  )
}
