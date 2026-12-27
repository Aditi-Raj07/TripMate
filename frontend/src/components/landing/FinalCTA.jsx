import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'

const BG =
  'https://images.unsplash.com/photo-1501785888041-af3ef285b470?q=80&w=2000&auto=format&fit=crop'

export default function FinalCTA() {
  return (
    <section className="relative overflow-hidden bg-abyss px-5 py-28 sm:px-6 sm:py-36">
      <img
        src={BG}
        alt=""
        aria-hidden="true"
        loading="lazy"
        className="absolute inset-0 h-full w-full object-cover opacity-45"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-abyss/80 via-abyss/55 to-abyss/85" />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-brand/25 via-transparent to-orchid/25 mix-blend-multiply" />

      <div className="relative mx-auto max-w-3xl text-center">
        <motion.h2
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.8 }}
          className="font-heading text-4xl font-bold tracking-tight text-white sm:text-5xl md:text-6xl md:leading-[1.08]"
        >
          Your next adventure is waiting.
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.8, delay: 0.12 }}
          className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-white/70 sm:text-lg"
        >
          Stop wondering where to go. Start planning your next unforgettable journey with TripMate AI.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.8, delay: 0.24 }}
          className="mt-10"
        >
          <Link
            to="/plan-trip"
            className="group inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-brand to-orchid px-9 py-4 text-[15px] font-bold text-white shadow-[0_18px_50px_rgba(53,99,246,0.45)] transition-all duration-300 hover:scale-[1.03] hover:shadow-[0_22px_60px_rgba(128,101,246,0.5)]"
          >
            Plan My Trip
            <ArrowRight size={17} className="transition-transform group-hover:translate-x-1" />
          </Link>
        </motion.div>
      </div>
    </section>
  )
}
