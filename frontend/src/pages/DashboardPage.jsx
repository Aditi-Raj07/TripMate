import { useMemo, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  MapPin, CalendarDays, Users, Wallet, Sparkles, ArrowRight,
  Compass, Workflow, MessagesSquare, Route, TrendingUp, Heart,
} from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import { greeting } from '../utils/format'
import { getTrips } from '../services/tripService'
import { DESTINATIONS } from '../utils/destinations'
import TripCard from '../components/cards/TripCard'

const inputCls =
  'w-full rounded-xl border border-navy/10 bg-card px-4 py-3 text-sm text-navy placeholder:text-navy/35 focus:border-teal focus:outline-none focus:ring-2 focus:ring-teal/20 transition'

const QUICK_ACTIONS = [
  { to: '/plan-trip', label: 'Plan a New Trip', icon: MapPin, bg: 'bg-teal/10 text-teal-dark' },
  { to: '/discover', label: 'Explore Destinations', icon: Compass, bg: 'bg-navy/10 text-navy' },
  { to: '/agent-workspace', label: 'Ask AI Assistant', icon: MessagesSquare, bg: 'bg-ai/10 text-ai' },
  { to: '/my-trips', label: 'View My Trips', icon: Route, bg: 'bg-navy/10 text-navy/70' },
]

export default function DashboardPage() {
  const { user } = useAuth()
  const navigate = useNavigate()
  const trips = useMemo(() => getTrips(), [])
  const [form, setForm] = useState({ destination: '', dates: '', budget: '', travelers: '2' })

  const upcoming = trips.slice(0, 3)
  const insights = {
    trips: trips.length,
    destinations: new Set(trips.map((t) => t.destination)).size,
  }

  const submit = (e) => {
    e.preventDefault()
    const prompt = [
      `Plan a trip to ${form.destination || 'my dream destination'}`,
      form.dates ? `around ${form.dates}` : '',
      `for ${form.travelers} travellers`,
      form.budget ? `with budget ${form.budget}` : '',
    ].filter(Boolean).join(' ')
    navigate(`/agent-workspace?prompt=${encodeURIComponent(prompt)}`)
  }

  return (
    <div className="mx-auto max-w-6xl space-y-8">
      {/* Welcome */}
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-display text-4xl font-semibold text-navy"
          >
            {greeting()}, {user?.name?.split(' ')[0] ?? 'Traveller'}!
          </motion.h1>
          <p className="mt-2 text-navy/60">Where would you like to explore next?</p>
        </div>
        <Link
          to="/agent-workspace"
          className="inline-flex items-center gap-2 rounded-full bg-navy px-6 py-3 text-sm font-semibold text-bg transition-colors hover:bg-navy-soft"
        >
          <Sparkles size={15} className="text-ivory" /> Start planning
        </Link>
      </div>

      {/* Quick planner */}
      <motion.section
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="rounded-3xl border border-white/10 bg-ink p-6 text-white shadow-xl md:p-8"
      >
        <h2 className="font-display text-2xl font-semibold">Quick Trip Planner</h2>
        <p className="mt-1 text-sm text-white/60">Describe your trip in seconds — agents handle the rest.</p>
        <form onSubmit={submit} className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr_auto]">
          <input
            className="rounded-xl border border-white/15 bg-white/10 px-4 py-3 text-sm text-white placeholder:text-white/40 backdrop-blur focus:border-teal focus:outline-none"
            placeholder="Destination (e.g. Kashmir)"
            value={form.destination}
            onChange={(e) => setForm({ ...form, destination: e.target.value })}
          />
          <input
            className="rounded-xl border border-white/15 bg-white/10 px-4 py-3 text-sm text-white placeholder:text-white/40 backdrop-blur focus:border-teal focus:outline-none"
            placeholder="Dates or month"
            value={form.dates}
            onChange={(e) => setForm({ ...form, dates: e.target.value })}
          />
          <input
            className="rounded-xl border border-white/15 bg-white/10 px-4 py-3 text-sm text-white placeholder:text-white/40 backdrop-blur focus:border-teal focus:outline-none"
            placeholder="Budget (₹)"
            value={form.budget}
            onChange={(e) => setForm({ ...form, budget: e.target.value })}
          />
          <select
            className="rounded-xl border border-white/15 bg-white/10 px-4 py-3 text-sm text-white backdrop-blur focus:border-teal focus:outline-none"
            value={form.travelers}
            onChange={(e) => setForm({ ...form, travelers: e.target.value })}
          >
            {[1, 2, 3, 4, 5, 6].map((n) => (
              <option key={n} value={n} className="text-navy">{n} traveller{n > 1 ? 's' : ''}</option>
            ))}
          </select>
          <button className="rounded-xl bg-teal px-6 py-3 text-sm font-semibold text-bg transition-colors hover:bg-teal-dark">
            Plan
          </button>
        </form>
      </motion.section>

      {/* Quick actions */}
      <section>
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {QUICK_ACTIONS.map((a, i) => (
            <motion.div
              key={a.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 + i * 0.06 }}
            >
              <Link
                to={a.to}
                className="flex h-full flex-col items-start gap-3 rounded-2xl border border-navy/10 bg-card p-5 transition-all hover:-translate-y-1 hover:shadow-lg hover:shadow-navy/8"
              >
                <span className={`flex h-11 w-11 items-center justify-center rounded-xl ${a.bg}`}>
                  <a.icon size={20} />
                </span>
                <span className="text-sm font-semibold text-navy">{a.label}</span>
                <ArrowRight size={14} className="mt-auto text-navy/30" />
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Upcoming + insights */}
      <div className="grid gap-6 lg:grid-cols-[1.6fr_1fr]">
        <section className="rounded-3xl border border-navy/10 bg-card p-6">
          <div className="mb-5 flex items-center justify-between">
            <h2 className="font-display text-xl font-semibold text-navy">Upcoming Trips</h2>
            <Link to="/my-trips" className="text-sm font-medium text-teal-dark hover:underline">View all</Link>
          </div>
          {upcoming.length ? (
            <div className="grid gap-4 sm:grid-cols-2">
              {upcoming.map((t) => (
                <TripCard key={t.id} trip={t} showDelete={false} />
              ))}
            </div>
          ) : (
            <EmptyTrips />
          )}
        </section>

        <aside className="space-y-4">
          <div className="rounded-3xl bg-ink p-6 text-white">
            <h3 className="flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-white/50">
              <TrendingUp size={15} className="text-ivory" /> Travel Insights
            </h3>
            <div className="mt-5 grid grid-cols-2 gap-4">
              <div className="rounded-2xl bg-white/5 p-4">
                <p className="font-display text-3xl font-semibold text-ivory">{insights.trips}</p>
                <p className="mt-1 text-xs text-white/50">Trips planned</p>
              </div>
              <div className="rounded-2xl bg-white/5 p-4">
                <p className="font-display text-3xl font-semibold text-ai-soft">{insights.destinations}</p>
                <p className="mt-1 text-xs text-white/50">Destinations</p>
              </div>
            </div>
            <p className="mt-4 text-xs leading-relaxed text-white/40">
              Stats reflect trips saved in this browser. Server-side history arrives with the trips API.
            </p>
          </div>

          <div className="rounded-3xl border border-navy/10 bg-card p-5">
            <h3 className="flex items-center gap-2 text-sm font-semibold text-navy">
              <Heart size={15} className="text-navy/50" /> Dream destinations
            </h3>
            <div className="mt-4 flex flex-wrap gap-2">
              {DESTINATIONS.slice(0, 6).map((d) => (
                <Link
                  key={d.id}
                  to={`/plan-trip?destination=${encodeURIComponent(d.name)}`}
                  className="rounded-full bg-beige px-3.5 py-1.5 text-xs font-medium text-navy/70 transition-colors hover:bg-teal hover:text-bg"
                >
                  {d.name}
                </Link>
              ))}
            </div>
          </div>
        </aside>
      </div>
    </div>
  )
}

function EmptyTrips() {
  return (
    <div className="flex flex-col items-center rounded-2xl border border-dashed border-navy/15 bg-bg/60 px-6 py-12 text-center">
      <Route size={32} className="text-navy/25" />
      <p className="mt-3 font-medium text-navy/70">No trips yet</p>
      <p className="mt-1 max-w-xs text-sm text-navy/45">
        Plan your first journey with the AI agents and it will appear here.
      </p>
      <Link
        to="/plan-trip"
        className="mt-5 inline-flex items-center gap-2 rounded-full bg-navy px-5 py-2.5 text-xs font-semibold text-bg hover:bg-navy-soft"
      >
        Plan a trip <ArrowRight size={13} />
      </Link>
    </div>
  )
}
