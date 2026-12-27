import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowUpRight, MapPin } from 'lucide-react'
import { DESTINATIONS, FALLBACK_IMAGE } from '../../utils/destinations'

const FEATURED = ['santorini', 'switzerland', 'bali', 'paris', 'japan', 'maldives']

function Tile({ d, index, large = false }) {
  const [img, setImg] = useState(d.image)
  return (
    <motion.div
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.65, delay: (index % 3) * 0.1, ease: [0.22, 1, 0.36, 1] }}
      className={`group relative overflow-hidden rounded-[26px] ${
        large ? 'lg:col-span-2 lg:row-span-2' : ''
      }`}
    >
      <div className={`relative w-full overflow-hidden ${large ? 'aspect-[4/3] lg:aspect-auto lg:h-full lg:min-h-[480px]' : 'aspect-[4/3]'}`}>
        <img
          src={img}
          alt={`${d.name}, ${d.country}`}
          loading="lazy"
          onError={() => setImg((s) => (s === FALLBACK_IMAGE ? s : FALLBACK_IMAGE))}
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-abyss/85 via-abyss/25 to-transparent" />

        <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5 sm:p-6">
          <div>
            <p className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.16em] text-white/70">
              <MapPin size={12} /> {d.country}
            </p>
            <h3 className={`font-heading font-bold tracking-tight text-white ${large ? 'mt-1.5 text-3xl sm:text-4xl' : 'mt-1 text-2xl'}`}>
              {d.name}
            </h3>
            {large && (
              <p className="mt-2 max-w-sm text-sm leading-relaxed text-white/65">{d.tagline}</p>
            )}
          </div>
          <Link
            to={`/plan-trip?destination=${encodeURIComponent(d.name)}`}
            aria-label={`Plan a trip to ${d.name}`}
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white/15 text-white backdrop-blur-md transition-all duration-300 hover:bg-white hover:text-coal"
          >
            <ArrowUpRight size={18} />
          </Link>
        </div>
      </div>
    </motion.div>
  )
}

export default function Destinations() {
  const list = FEATURED.map((id) => DESTINATIONS.find((d) => d.id === id)).filter(Boolean)
  return (
    <section id="destinations" className="bg-white px-5 py-24 sm:px-6 sm:py-32">
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7 }}
          className="mx-auto max-w-2xl text-center"
        >
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-brand">Destinations</span>
          <h2 className="font-heading mt-3 text-3xl font-bold tracking-tight text-coal sm:text-4xl md:text-[2.75rem] md:leading-[1.1]">
            Popular Destinations
          </h2>
          <p className="mt-4 text-base leading-relaxed text-fog sm:text-lg">
            Get inspired by places worth exploring.
          </p>
        </motion.div>

        <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((d, i) => (
            <Tile key={d.id} d={d} index={i} large={i === 0} />
          ))}
        </div>

        <div className="mt-10 text-center">
          <Link
            to="/discover"
            className="group inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-7 py-3.5 text-sm font-bold text-coal shadow-sm transition-all duration-300 hover:border-brand/50 hover:text-brand"
          >
            View all destinations
            <ArrowUpRight size={16} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>
      </div>
    </section>
  )
}
