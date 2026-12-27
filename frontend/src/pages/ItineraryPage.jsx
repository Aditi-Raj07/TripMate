import { useMemo, useState } from 'react'
import { Link, useParams, useSearchParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  CalendarDays, Users, Wallet, ArrowLeft, Plane, Building2, CloudSun,
  Map, MapPinned, Workflow, Printer, Pencil, RefreshCcw, Bot,
} from 'lucide-react'
import { getResult, getTrip } from '../services/tripService'
import { formatDate } from '../utils/format'
import Markdown from '../components/common/Markdown'
import TripMap from '../components/map/TripMap'
import NotFoundPage from './NotFoundPage'

export default function ItineraryPage() {
  const { id } = useParams()
  const [searchParams] = useSearchParams()
  const stored = useMemo(() => getResult(id) || getResult(getTrip(id)?.threadId), [id])
  const trip = useMemo(() => getTrip(id), [id])
  const [tab, setTab] = useState('itinerary')
  const [view, setView] = useState(searchParams.get('view') === 'map' ? 'map' : 'plan')

  if (!stored && !trip) return <NotFoundPage />

  const result = stored || {}
  const destination = trip?.destination || extractDestination(result.answer || result.itinerary || '')

  const tabs = [
    { key: 'itinerary', label: 'Day-by-Day', icon: Map, value: result.itinerary },
    { key: 'answer', label: 'Full Plan', icon: Workflow, value: result.answer },
    { key: 'flights', label: 'Flights', icon: Plane, value: result.flight_results },
    { key: 'hotels', label: 'Hotels', icon: Building2, value: result.hotel_results },
    { key: 'weather', label: 'Weather', icon: CloudSun, value: result.weather_results },
  ]

  const days = useMemo(() => parseDays(result.itinerary || result.answer || ''), [result])

  return (
    <div className="mx-auto max-w-5xl space-y-6">
      <Link to="/my-trips" className="inline-flex items-center gap-2 text-sm font-medium text-navy/50 hover:text-navy">
        <ArrowLeft size={15} /> Back to trips
      </Link>

      {/* Trip overview */}
      <motion.header
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative overflow-hidden rounded-3xl bg-navy p-7 text-white md:p-9"
      >
        {trip?.image && (
          <>
            <img src={trip.image} alt="" className="absolute inset-0 h-full w-full object-cover opacity-25" />
            <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/80 to-ink/40" />
          </>
        )}
        <div className="relative">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-ivory">Generated Itinerary</span>
          <h1 className="font-display mt-2 text-4xl font-semibold md:text-5xl">{destination}</h1>
          <div className="mt-5 flex flex-wrap gap-x-8 gap-y-3 text-sm text-white/70">
            <span className="flex items-center gap-2"><CalendarDays size={15} className="text-ivory" />
              {trip ? `${formatDate(trip.startDate)} – ${formatDate(trip.endDate)}` : 'See plan for dates'}
            </span>
            <span className="flex items-center gap-2"><Users size={15} className="text-ivory" /> {trip?.travelers ?? '—'} travellers</span>
            <span className="flex items-center gap-2"><Wallet size={15} className="text-ivory" /> Budget in plan</span>
            <span className="flex items-center gap-2"><Bot size={15} className="text-white/60" /> {result.llm_calls ?? '—'} agent LLM calls</span>
          </div>
          <div className="mt-6 flex flex-wrap gap-3 print:hidden">
            <button onClick={() => window.print()} className="inline-flex items-center gap-2 rounded-full bg-ivory px-5 py-2.5 text-xs font-semibold text-black hover:bg-white">
              <Printer size={14} /> Download / Print PDF
            </button>
            <button
              onClick={() => alert('Edit mode requires the trips API — coming soon. You can regenerate any section via the Agent Workspace.')}
              className="inline-flex items-center gap-2 rounded-full border border-white/25 px-5 py-2.5 text-xs font-semibold text-white/80 hover:bg-white/10"
            >
              <Pencil size={14} /> Edit itinerary
            </button>
            <Link
              to={`/agent-workspace`}
              className="inline-flex items-center gap-2 rounded-full border border-white/25 px-5 py-2.5 text-xs font-semibold text-white/80 hover:bg-white/10"
            >
              <RefreshCcw size={14} /> Regenerate in workspace
            </Link>
          </div>
        </div>
      </motion.header>

      {/* View toggle */}
      <div className="flex justify-center print:hidden">
        <div className="inline-flex rounded-full border border-line bg-card p-1 shadow-sm">
          {[
            { key: 'plan', label: 'Itinerary', icon: Map },
            { key: 'map', label: 'Live Map', icon: MapPinned },
          ].map((v) => (
            <button
              key={v.key}
              onClick={() => setView(v.key)}
              className={`flex items-center gap-1.5 rounded-full px-5 py-2 text-xs font-semibold transition-all ${
                view === v.key ? 'bg-teal text-bg shadow-sm' : 'text-navy/55 hover:text-navy'
              }`}
            >
              <v.icon size={14} /> {v.label}
            </button>
          ))}
        </div>
      </div>

      {view === 'map' ? (
        <section className="rounded-3xl border border-navy/10 bg-card p-4 md:p-6">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="font-display text-xl font-semibold text-navy">Live Trip Map</h2>
              <p className="text-xs text-navy/50">
                Places extracted from your itinerary, routed on real roads. Tap a pin for nearby spots.
              </p>
            </div>
            <span className="rounded-full bg-teal/10 px-3 py-1 text-[11px] font-semibold text-teal">
              {destination}
            </span>
          </div>
          <TripMap itinerary={result.itinerary || result.answer || ''} destination={destination} />
        </section>
      ) : (
      <>
      {/* Day timeline */}
      {days.length > 0 && (
        <section className="rounded-3xl border border-navy/10 bg-card p-6 md:p-8">
          <h2 className="font-display text-2xl font-semibold text-navy">Day-by-Day Timeline</h2>
          <div className="relative mt-8 space-y-8 before:absolute before:bottom-4 before:left-[19px] before:top-4 before:w-px before:bg-gradient-to-b before:from-teal before:via-teal/30 before:to-transparent">
            {days.map((d, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.08 }}
                className="relative flex gap-5"
              >
                <div className="relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-4 border-bg bg-teal font-display text-sm font-bold text-bg">
                  {String(i + 1).padStart(2, '0')}
                </div>
                <div className="flex-1 rounded-2xl border border-navy/10 bg-bg/60 p-5">
                  <h3 className="font-display text-lg font-semibold text-navy">{d.title}</h3>
                  <div className="mt-3">
                    <Markdown text={d.body} />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </section>
      )}

      {/* Tabs for agent outputs */}
      <section className="rounded-3xl border border-navy/10 bg-card">
        <div className="flex gap-1 overflow-x-auto border-b border-navy/10 px-3 dark-scroll">
          {tabs.map((t) => (
            <button
              key={t.key}
              onClick={() => setTab(t.key)}
              className={`flex items-center gap-1.5 whitespace-nowrap border-b-2 px-4 py-3.5 text-xs font-semibold transition-colors ${
                tab === t.key ? 'border-teal text-teal-dark' : 'border-transparent text-navy/50 hover:text-navy'
              }`}
            >
              <t.icon size={14} /> {t.label}
            </button>
          ))}
        </div>
        <div className="p-6 md:p-8">
          {tab === 'itinerary' && days.length === 0 ? (
            <Markdown text={result.itinerary || result.answer} />
          ) : (
            <Markdown text={tabs.find((t) => t.key === tab)?.value} />
          )}
          {!result.answer && !result.itinerary && (
            <p className="text-sm text-navy/50">
              This trip was saved locally but its agent output isn’t stored in this browser. Re-run it
              in the <Link to="/agent-workspace" className="text-teal-dark underline">Agent Workspace</Link>.
            </p>
          )}
        </div>
      </section>
      </>
      )}
    </div>
  )
}

// Split itinerary text into day sections when the model used "Day N" headings.
function parseDays(text) {
  if (!text) return []
  const lines = String(text).split('\n')
  const days = []
  let current = null

  for (const line of lines) {
    const m = line.match(/^#{0,4}\s*(?:day\s*(\d+)|\*?\*?day\s*(\d+))[^\n]*/i) ||
              line.match(/^\s*(?:day\s*(\d+)[\s:–—-].*)$/i)
    if (m && (m[1] || m[2])) {
      if (current) days.push(current)
      const title = line.replace(/^#+\s*/, '').replace(/\*\*/g, '').trim()
      current = { title, body: '' }
    } else if (current) {
      current.body += line + '\n'
    }
  }
  if (current) days.push(current)
  return days.filter((d) => d.body.trim().length > 10)
}

function extractDestination(text) {
  const m = String(text || '').match(/trip to ([^,.\n]+)/i) || String(text || '').match(/(?:in|to)\s+([A-Z][a-zA-Z ]{2,30})/)
  return m ? m[1].trim() : 'Your Trip'
}
