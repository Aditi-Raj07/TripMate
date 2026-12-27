import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { motion, useScroll, useTransform } from 'framer-motion'
import { ArrowRight, MapPin, Sparkles, ChevronDown, Plane, Hotel, Umbrella } from 'lucide-react'
import { HERO_IMAGE, DESTINATIONS } from '../../utils/destinations'

const floatCards = [
  { dest: DESTINATIONS[1], className: 'left-[4%] top-[22%]', delay: 0 },
  { dest: DESTINATIONS[0], className: 'right-[5%] top-[30%]', delay: 0.8 },
  { dest: DESTINATIONS[7], className: 'right-[12%] bottom-[16%]', delay: 1.6 },
]

export default function Hero() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '22%'])
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0])

  return (
    <section ref={ref} className="relative flex min-h-screen items-center overflow-hidden bg-ink">
      <motion.div style={{ y }} className="absolute inset-0">
        <img src={HERO_IMAGE} alt="Turquoise ocean and limestone cliffs" className="h-[115%] w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-b from-ink/70 via-ink/40 to-ink" />
        <div className="absolute inset-0 bg-gradient-to-r from-ink/60 via-transparent to-ink/40" />
      </motion.div>

      {/* Floating destination cards */}
      {floatCards.map(({ dest, className, delay }) => (
        <motion.div
          key={dest.id}
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.1 + delay * 0.4, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className={`absolute z-10 hidden w-44 xl:block ${className}`}
        >
          <motion.div
            animate={{ y: [0, -12, 0] }}
            transition={{ duration: 5 + delay, repeat: Infinity, ease: 'easeInOut', delay }}
            className="overflow-hidden rounded-2xl border border-white/15 bg-white/10 shadow-2xl backdrop-blur-xl"
          >
            <img src={dest.image} alt={dest.name} className="h-24 w-full object-cover" />
            <div className="p-3">
              <p className="flex items-center gap-1 text-[10px] font-semibold uppercase tracking-wider text-ivory">
                <MapPin size={10} /> {dest.country}
              </p>
              <p className="font-display text-sm font-semibold text-white">{dest.name}</p>
            </div>
          </motion.div>
        </motion.div>
      ))}

      <motion.div style={{ opacity }} className="relative z-10 mx-auto w-full max-w-7xl px-6 pt-28 pb-24">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-medium text-white backdrop-blur-md"
        >
          <Sparkles size={13} className="text-ivory" />
          Multi-agent AI travel planning · LangGraph powered
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 36 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="font-display max-w-3xl text-5xl font-semibold leading-[1.05] text-white md:text-7xl"
        >
          Your Next Adventure,
          <br />
          <span className="italic text-ivory">Powered by Intelligence.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.3 }}
          className="mt-6 max-w-xl text-lg leading-relaxed text-white/70"
        >
          Meet your personal AI travel team. Discover destinations, compare stays, plan
          experiences and build your perfect journey — all in one place.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.45 }}
          className="mt-10 flex flex-wrap items-center gap-4"
        >
          <Link
            to="/plan-trip"
            className="group inline-flex items-center gap-2 rounded-full bg-ivory px-7 py-3.5 text-sm font-semibold text-black shadow-xl transition-all hover:bg-white"
          >
            Plan My Journey
            <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
          </Link>
          <Link
            to="/discover"
            className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-7 py-3.5 text-sm font-semibold text-white backdrop-blur-md transition-all hover:bg-white/20"
          >
            Explore Destinations
          </Link>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 1 }}
          className="mt-16 flex flex-wrap items-center gap-x-8 gap-y-3 text-xs text-white/45"
        >
          <span className="flex items-center gap-1.5"><Plane size={13} className="text-ivory" /> Flight intelligence</span>
          <span className="flex items-center gap-1.5"><Hotel size={13} className="text-ivory" /> Stay research</span>
          <span className="flex items-center gap-1.5"><Umbrella size={13} className="text-ivory" /> Live weather</span>
        </motion.div>
      </motion.div>

      <motion.a
        href="#search"
        aria-label="Scroll down"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6 }}
        className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2 text-white/50"
      >
        <motion.div animate={{ y: [0, 8, 0] }} transition={{ duration: 1.8, repeat: Infinity }}>
          <ChevronDown size={26} />
        </motion.div>
      </motion.a>
    </section>
  )
}
