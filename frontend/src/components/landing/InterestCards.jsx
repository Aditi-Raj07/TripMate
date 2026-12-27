import { useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ChevronLeft, ChevronRight } from 'lucide-react'

const u = (id, w = 700) =>
  `https://images.unsplash.com/${id}?q=80&w=${w}&auto=format&fit=crop`

const INTERESTS = [
  { label: 'Beaches', image: u('photo-1507525428034-b723cf961d3e'), prompt: 'I want a beach escape with turquoise water and soft sand' },
  { label: 'Mountains', image: u('photo-1464822759023-fed622ff2c3b'), prompt: 'I want a mountain vacation with scenic views and cool air' },
  { label: 'Cities', image: u('photo-1477959858617-67f85cf4f1df'), prompt: 'I want a vibrant city break full of culture and food' },
  { label: 'Nature', image: u('photo-1470071459604-3b5ec3a7fe05'), prompt: 'I want a peaceful nature retreat surrounded by forests and hills' },
  { label: 'Adventure', image: u('photo-1551632811-561732d1e306'), prompt: 'I want an adventurous trip with hiking and outdoor activities' },
  { label: 'Culture', image: u('photo-1548013146-72479768bada'), prompt: 'I want a culturally rich trip with historic landmarks and traditions' },
  { label: 'Wildlife', image: u('photo-1516426122078-c23e76319801'), prompt: 'I want a wildlife-focused trip to see animals in their natural habitat' },
  { label: 'Hidden Gems', image: u('photo-1516483638261-f4dbaf036963'), prompt: 'I want to discover hidden gems and off-the-beaten-path destinations' },
]

export default function InterestCards() {
  const trackRef = useRef(null)
  const navigate = useNavigate()

  const scroll = (dir) => {
    const el = trackRef.current
    if (!el) return
    el.scrollBy({ left: dir * el.clientWidth * 0.8, behavior: 'smooth' })
  }

  const pick = (interest) => {
    navigate(`/?prefill=${encodeURIComponent(`Plan a trip for me: ${interest.prompt}`)}`)
  }

  return (
    <section className="bg-mist px-5 py-20 sm:px-6 sm:py-24">
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7 }}
          className="flex flex-wrap items-end justify-between gap-6"
        >
          <div className="max-w-xl">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-brand">Explore</span>
            <h2 className="font-heading mt-3 text-3xl font-bold tracking-tight text-coal sm:text-4xl md:text-[2.75rem] md:leading-[1.1]">
              Explore by Interest
            </h2>
            <p className="mt-3 text-base leading-relaxed text-fog">
              Find the kind of experience that inspires your next journey.
            </p>
          </div>
          <div className="hidden gap-3 sm:flex">
            <button
              onClick={() => scroll(-1)}
              aria-label="Scroll interests left"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-slate-200 bg-white text-coal shadow-sm transition-all hover:border-brand hover:text-brand"
            >
              <ChevronLeft size={20} />
            </button>
            <button
              onClick={() => scroll(1)}
              aria-label="Scroll interests right"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-slate-200 bg-white text-coal shadow-sm transition-all hover:border-brand hover:text-brand"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </motion.div>

        <div
          ref={trackRef}
          className="no-scrollbar mt-10 flex snap-x snap-mandatory gap-6 overflow-x-auto pb-4"
        >
          {INTERESTS.map((it, i) => (
            <motion.button
              key={it.label}
              type="button"
              onClick={() => pick(it)}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55, delay: i * 0.06 }}
              className="group w-36 shrink-0 snap-start sm:w-40"
            >
              <div className="relative aspect-square overflow-hidden rounded-full border-4 border-white shadow-[0_12px_30px_rgba(16,24,40,0.15)] transition-all duration-500 group-hover:scale-[1.04] group-hover:shadow-[0_18px_40px_rgba(53,99,246,0.25)]">
                <img
                  src={it.image}
                  alt={it.label}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-abyss/70 via-transparent to-transparent opacity-80 transition-opacity group-hover:opacity-95" />
                <span className="absolute inset-x-0 bottom-4 text-center text-sm font-bold text-white">
                  {it.label}
                </span>
              </div>
            </motion.button>
          ))}
        </div>
      </div>
    </section>
  )
}
