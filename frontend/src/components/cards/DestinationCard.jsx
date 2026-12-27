import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowUpRight, MapPin } from 'lucide-react'
import { FALLBACK_IMAGE } from '../../utils/destinations'

export default function DestinationCard({ destination, index = 0 }) {
  const [loaded, setLoaded] = useState(false)
  const [imgSrc, setImgSrc] = useState(destination.image)
  const d = destination

  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.6, delay: (index % 4) * 0.08, ease: [0.22, 1, 0.36, 1] }}
      className="group relative overflow-hidden rounded-3xl bg-ink shadow-lg"
    >
      <div className="relative aspect-[4/5] overflow-hidden">
        {!loaded && <div className="absolute inset-0 animate-pulse bg-navy-soft" />}
        <img
          src={imgSrc}
          alt={d.name}
          loading="lazy"
          onLoad={() => setLoaded(true)}
          onError={() => setImgSrc((s) => (s === FALLBACK_IMAGE ? s : FALLBACK_IMAGE))}
          className={`h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110 ${
            loaded ? 'opacity-100' : 'opacity-0'
          }`}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/30 to-transparent opacity-90 transition-opacity duration-500 group-hover:opacity-80" />

        <div className="absolute left-4 top-4">
          <span className="rounded-full bg-white/15 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-white backdrop-blur-md">
            {d.category}
          </span>
        </div>

        <div className="absolute inset-x-0 bottom-0 p-5">
          <div className="flex items-center gap-1.5 text-ivory">
            <MapPin size={14} />
            <span className="text-xs font-medium uppercase tracking-wider">{d.country}</span>
          </div>
          <h3 className="font-display mt-1 text-2xl font-semibold text-white">{d.name}</h3>
          <p className="mt-1 line-clamp-2 text-sm text-white/70">{d.tagline}</p>

          <div className="mt-4 flex items-center justify-between">
            <span className="text-xs text-white/50">{d.avgBudget}</span>
            <Link
              to={`/plan-trip?destination=${encodeURIComponent(d.name)}`}
              className="inline-flex items-center gap-1.5 rounded-full bg-bg px-4 py-2 text-xs font-semibold text-navy transition-all duration-300 hover:bg-teal hover:text-bg"
            >
              Explore
              <ArrowUpRight size={14} className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>
        </div>
      </div>
    </motion.article>
  )
}
