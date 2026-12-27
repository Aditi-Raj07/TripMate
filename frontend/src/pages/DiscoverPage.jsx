import { useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Search, SlidersHorizontal, Compass } from 'lucide-react'
import { DESTINATIONS } from '../utils/destinations'
import DestinationCard from '../components/cards/DestinationCard'

const SORTS = {
  'Featured': (a, b) => 0,
  'Name A–Z': (a, b) => a.name.localeCompare(b.name),
  'Budget: Low→High': (a, b) => parseInt(a.avgBudget) - parseInt(b.avgBudget),
}

const ALL_CATEGORIES = ['All', ...new Set(DESTINATIONS.map((d) => d.category))]

export default function DiscoverPage() {
  const [params, setParams] = useSearchParams()
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState(params.get('category') || 'All')
  const [sort, setSort] = useState('Featured')

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    let list = DESTINATIONS.filter((d) => {
      const matchQ =
        !q ||
        d.name.toLowerCase().includes(q) ||
        d.country.toLowerCase().includes(q) ||
        d.category.toLowerCase().includes(q) ||
        d.tagline.toLowerCase().includes(q)
      const matchC = category === 'All' || d.category === category
      return matchQ && matchC
    })
    if (sort !== 'Featured') list = [...list].sort(SORTS[sort])
    return list
  }, [query, category, sort])

  const trending = DESTINATIONS.slice(0, 4)

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      {/* Header */}
      <div className="relative overflow-hidden rounded-3xl bg-navy px-6 py-14 text-white md:px-12">
        <div
          className="pointer-events-none absolute inset-0 opacity-25"
          style={{ backgroundImage: 'radial-gradient(circle at 80% 20%, rgba(255,255,255,0.14), transparent 45%)' }}
        />
        <div className="relative max-w-2xl">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-ivory">Explore</span>
          <h1 className="font-display mt-3 text-4xl font-semibold md:text-5xl">Destinations worth the jet lag</h1>
          <p className="mt-3 text-white/60">
            Search curated escapes across beaches, mountains, cities and culture — then hand the
            shortlist to your AI agents.
          </p>
          <div className="relative mt-6 max-w-lg">
            <Search size={17} className="absolute left-4 top-1/2 -translate-y-1/2 text-white/40" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search destinations, countries, vibes…"
              className="w-full rounded-full border border-white/15 bg-white/10 py-3.5 pl-11 pr-4 text-sm text-white placeholder:text-white/40 backdrop-blur focus:border-white/50 focus:outline-none"
            />
          </div>
        </div>
      </div>

      {/* Trending strip */}
      <section className="mt-10">
        <h2 className="font-display text-xl font-semibold text-navy">Trending now</h2>
        <div className="mt-4 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {trending.map((d, i) => (
            <motion.button
              key={d.id}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.06 }}
              onClick={() => setQuery(d.name)}
              className="group relative h-28 overflow-hidden rounded-2xl text-left"
            >
              <img src={d.image} alt={d.name} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110" />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/80 to-transparent" />
              <p className="absolute bottom-3 left-4 font-display text-lg font-semibold text-white">{d.name}</p>
            </motion.button>
          ))}
        </div>
      </section>

      {/* Filters */}
      <section className="mt-10 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap gap-2">
          {ALL_CATEGORIES.map((c) => (
            <button
              key={c}
              onClick={() => {
                setCategory(c)
                setParams(c === 'All' ? {} : { category: c })
              }}
              className={`rounded-full px-4 py-2 text-xs font-semibold transition-all ${
                category === c ? 'bg-teal text-bg' : 'bg-card text-navy/60 ring-1 ring-navy/10 hover:ring-teal'
              }`}
            >
              {c}
            </button>
          ))}
        </div>
        <div className="flex items-center gap-2 text-sm text-navy/60">
          <SlidersHorizontal size={15} />
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            className="rounded-lg border border-navy/10 bg-card px-3 py-2 text-sm text-navy focus:border-teal focus:outline-none"
          >
            {Object.keys(SORTS).map((s) => (
              <option key={s}>{s}</option>
            ))}
          </select>
        </div>
      </section>

      {/* Grid */}
      {filtered.length ? (
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filtered.map((d, i) => (
            <DestinationCard key={d.id} destination={d} index={i} />
          ))}
        </div>
      ) : (
        <div className="mt-8 flex flex-col items-center rounded-3xl border border-dashed border-navy/15 bg-card/60 py-20 text-center">
          <Compass size={36} className="text-navy/25" />
          <p className="mt-4 font-medium text-navy/70">No destinations match your search</p>
          <p className="mt-1 text-sm text-navy/45">Try a different keyword or category.</p>
          <button
            onClick={() => { setQuery(''); setCategory('All') }}
            className="mt-5 rounded-full bg-navy px-5 py-2.5 text-xs font-semibold text-bg hover:bg-navy-soft"
          >
            Clear filters
          </button>
        </div>
      )}
    </div>
  )
}
