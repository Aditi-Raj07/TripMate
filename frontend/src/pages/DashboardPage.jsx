import { useMemo } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  MapPin, ArrowRight, Compass, Workflow, MessagesSquare, Route,
} from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import { getTrips } from '../services/tripService'
import TripCard from '../components/cards/TripCard'
import RouteSection from '../components/dashboard/RouteSection'
import QuickPlanner from '../components/dashboard/QuickPlanner'
import AgentPipeline from '../components/dashboard/AgentPipeline'
import { PriceChart, Checklist, SyncRing, Recommendations } from '../components/dashboard/widgets'

const EASE = [0.22, 1, 0.36, 1]

const QUICK_ACTIONS = [
  { to: '/plan-trip', label: 'Plan a New Trip', icon: MapPin },
  { to: '/dashboard/explore', label: 'Explore Destinations', icon: Compass },
  { to: '/agent-workspace', label: 'Ask AI Assistant', icon: MessagesSquare },
  { to: '/my-trips', label: 'View My Trips', icon: Route },
]

export default function DashboardPage() {
  const { user } = useAuth()
  const trips = useMemo(() => getTrips(), [])
  const upcoming = trips.slice(0, 3)

  return (
    <div className="mx-auto max-w-7xl space-y-8">
      {/* Page heading */}
      <motion.div
        initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, ease: EASE }}
        className="flex flex-wrap items-end justify-between gap-4"
      >
        <div>
          <p className="text-[10px] font-bold uppercase tracking-[0.24em] text-brand">Multi-Agent Command Center</p>
          <h1 className="mt-1 font-heading text-3xl font-bold tracking-tight text-navy md:text-4xl">
            Where to next, <span className="text-gradient-brand italic">{user?.name?.split(' ')[0] ?? 'Traveller'}?</span>
          </h1>
          <p className="mt-1.5 text-sm text-navy/50">Your AI travel team is online and ready to plan.</p>
        </div>
        <Link
          to="/agent-workspace"
          className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-brand to-orchid px-6 py-3 text-sm font-bold text-white shadow-lg shadow-brand/30 transition-all hover:brightness-110"
        >
          <Workflow size={15} /> Ask your agents
        </Link>
      </motion.div>

      {/* 1 — Quick Trip Planner */}
      <QuickPlanner />

      {/* Quick actions */}
      <section className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {QUICK_ACTIONS.map((a, i) => (
          <motion.div
            key={a.label}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.06, duration: 0.6, ease: EASE }}
          >
            <Link
              to={a.to}
              className="group flex h-full items-center gap-3.5 rounded-2xl border border-navy/[0.08] bg-card p-4 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-brand/30 hover:shadow-[0_18px_40px_rgba(99,102,241,0.15)]"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-brand/12 to-orchid/12 text-brand transition-transform duration-300 group-hover:scale-110">
                <a.icon size={19} />
              </span>
              <span className="text-sm font-bold text-navy">{a.label}</span>
              <ArrowRight size={15} className="ml-auto text-navy/25 transition-transform group-hover:translate-x-1 group-hover:text-brand" />
            </Link>
          </motion.div>
        ))}
      </section>

      {/* 3 — Active AI Travel Agents pipeline */}
      <AgentPipeline />

      {/* 4 — Live Route & Itinerary map */}
      <RouteSection />

      {/* Analytics bento */}
      <div className="grid gap-5 lg:grid-cols-3">
        <div className="lg:col-span-2"><PriceChart /></div>
        <div className="space-y-5"><SyncRing /><Checklist /></div>
      </div>

      {/* Upcoming trips */}
      <section className="rounded-3xl border border-navy/[0.08] bg-card p-6 shadow-sm md:p-7">
        <div className="mb-5 flex items-center justify-between">
          <div>
            <h2 className="font-heading text-xl font-bold text-navy">Upcoming Trips</h2>
            <p className="mt-0.5 text-xs text-navy/45">{trips.length} trip{trips.length === 1 ? '' : 's'} saved in this browser</p>
          </div>
          <Link to="/my-trips" className="text-sm font-bold text-brand hover:underline">View all</Link>
        </div>
        {upcoming.length ? (
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {upcoming.map((t) => <TripCard key={t.id} trip={t} showDelete={false} />)}
          </div>
        ) : (
          <div className="flex flex-col items-center rounded-2xl border border-dashed border-navy/15 bg-bg/60 px-6 py-14 text-center">
            <span className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-brand/12 to-orchid/12 text-brand">
              <Route size={28} />
            </span>
            <p className="mt-4 font-heading text-lg font-bold text-navy">No trips yet</p>
            <p className="mt-1 max-w-xs text-sm text-navy/45">Plan your first journey with the AI agents and it will appear here.</p>
            <Link to="/plan-trip" className="mt-5 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-brand to-orchid px-6 py-3 text-sm font-bold text-white shadow-lg shadow-brand/30 transition-all hover:brightness-110">
              Plan Your First Trip <ArrowRight size={14} />
            </Link>
          </div>
        )}
      </section>

      {/* Recommendations */}
      <Recommendations onPlan={(d) => navigate(`/plan-trip?destination=${encodeURIComponent(d.name)}`)} />
    </div>
  )
}
