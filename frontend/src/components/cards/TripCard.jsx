import { Link } from 'react-router-dom'
import { CalendarDays, ArrowRight, Trash2, MapPinned } from 'lucide-react'
import { formatDate, formatDateShort } from '../../utils/format'

export default function TripCard({ trip, onDelete, showDelete = true }) {
  return (
    <article className="group overflow-hidden rounded-2xl border border-navy/10 bg-card shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-navy/10">
      <div className="relative h-44 overflow-hidden">
        <img
          src={trip.image}
          alt={trip.destination}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/70 to-transparent" />
        <span className="absolute left-3 top-3 rounded-full bg-ink/80 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-ivory backdrop-blur">
          {trip.status ?? 'Planned'}
        </span>
        <div className="absolute bottom-3 left-3 right-3 flex items-end justify-between">
          <div>
            <h3 className="font-display text-xl font-semibold text-white">{trip.destination}</h3>
            <p className="flex items-center gap-1.5 text-xs text-white/75">
              <CalendarDays size={12} />
              {formatDateShort(trip.startDate)} – {formatDateShort(trip.endDate)} · {trip.travelers ?? 1} traveller{(trip.travelers ?? 1) > 1 ? 's' : ''}
            </p>
          </div>
        </div>
      </div>
      <div className="flex items-center justify-between p-4">
        <p className="text-xs text-navy/50">Created {formatDate(trip.createdAt)}</p>
        <div className="flex items-center gap-2">
          {showDelete && onDelete && (
            <button
              onClick={() => onDelete(trip.id)}
              aria-label="Delete trip"
              className="rounded-lg p-2 text-navy/40 transition-colors hover:bg-navy/5 hover:text-navy"
            >
              <Trash2 size={16} />
            </button>
          )}
          <Link
            to={`/itinerary/${trip.threadId || trip.id}?view=map`}
            className="inline-flex items-center gap-1.5 rounded-full border border-navy/15 px-3.5 py-2 text-xs font-semibold text-navy/70 transition-colors hover:border-teal hover:text-teal"
          >
            <MapPinned size={13} /> Map
          </Link>
          <Link
            to={`/itinerary/${trip.threadId || trip.id}`}
            className="inline-flex items-center gap-1.5 rounded-full bg-navy px-4 py-2 text-xs font-semibold text-bg transition-colors hover:bg-navy-soft"
          >
            View itinerary <ArrowRight size={13} />
          </Link>
        </div>
      </div>
    </article>
  )
}
