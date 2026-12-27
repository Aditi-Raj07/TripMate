import { useMemo, useState } from 'react'
import { getTrips, deleteTrip } from '../services/tripService'
import TripCard from '../components/cards/TripCard'
import { Plus, Compass } from 'lucide-react'
import { Link } from 'react-router-dom'

const TABS = ['All', 'Upcoming', 'Completed', 'Drafts']

export default function MyTripsPage() {
  const [tab, setTab] = useState('All')
  const [, force] = useState(0)
  const trips = useMemo(() => getTrips(), [])

  const filtered = trips.filter((t) => {
    if (tab === 'Upcoming') return (t.status ?? 'Planned') !== 'Completed'
    if (tab === 'Completed') return t.status === 'Completed'
    if (tab === 'Drafts') return t.status === 'Draft'
    return true
  })

  const remove = (id) => {
    if (window.confirm('Delete this trip?')) {
      deleteTrip(id)
      force((n) => n + 1)
    }
  }

  return (
    <div className="mx-auto max-w-6xl space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-4xl font-semibold text-navy">My Trips</h1>
          <p className="mt-2 text-navy/60">{trips.length} saved {trips.length === 1 ? 'journey' : 'journeys'}</p>
        </div>
        <Link
          to="/plan-trip"
          className="inline-flex items-center gap-2 rounded-full bg-teal px-6 py-3 text-sm font-semibold text-bg transition-colors hover:bg-teal-dark"
        >
          <Plus size={16} /> New trip
        </Link>
      </div>

      <div className="flex gap-2">
        {TABS.map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`rounded-full px-4 py-2 text-xs font-semibold transition-all ${
              tab === t ? 'bg-teal text-bg' : 'bg-card text-navy/60 ring-1 ring-navy/10 hover:ring-teal'
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      {filtered.length ? (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((t) => (
            <TripCard key={t.id} trip={t} onDelete={remove} />
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center rounded-3xl border border-dashed border-navy/15 bg-card/60 px-6 py-20 text-center">
          <Compass size={40} className="text-navy/25" />
          <h2 className="font-display mt-5 text-2xl font-semibold text-navy">Nothing here yet</h2>
          <p className="mt-2 max-w-sm text-sm text-navy/50">
            Trips you generate in the Agent Workspace can be saved and will show up here.
          </p>
          <Link
            to="/agent-workspace"
            className="mt-6 rounded-full bg-navy px-6 py-3 text-sm font-semibold text-bg hover:bg-navy-soft"
          >
            Open Agent Workspace
          </Link>
        </div>
      )}
    </div>
  )
}
