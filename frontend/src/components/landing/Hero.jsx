import { useEffect, useRef, useState } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight, Sparkles, Send, MapPin } from 'lucide-react'
import { HERO_IMAGE } from '../../utils/destinations'

const SUGGESTIONS = ['Bali', 'Switzerland', 'Japan', 'Paris', 'Maldives', 'Manali']

export default function Hero() {
  const [query, setQuery] = useState('')
  const [params] = useSearchParams()
  const navigate = useNavigate()
  const inputRef = useRef(null)

  // Allow other sections (e.g. interest cards) to prefill the planner.
  useEffect(() => {
    const prefill = params.get('prefill')
    if (prefill) {
      setQuery(prefill)
      inputRef.current?.focus()
    }
  }, [params])

  const submit = (e) => {
    e?.preventDefault()
    const text = query.trim()
    if (!text) {
      inputRef.current?.focus()
      return
    }
    navigate(`/agent-workspace?prompt=${encodeURIComponent(text)}`)
  }

  const chip = (dest) => setQuery(`Plan a trip to ${dest}`)

  return (
    <section className="relative flex min-h-screen items-center overflow-hidden bg-abyss">
      {/* Cinematic background */}
      <motion.div
        initial={{ scale: 1.08, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1] }}
        className="absolute inset-0"
      >
        <img
          src={HERO_IMAGE}
          alt="Canoe on a turquoise mountain lake surrounded by peaks"
          className="h-full w-full object-cover"
          fetchPriority="high"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-abyss/70 via-abyss/35 to-abyss/85" />
        <div className="absolute inset-0 bg-gradient-to-r from-brand/20 via-transparent to-orchid/20 mix-blend-multiply" />
      </motion.div>

      {/* Content */}
      <div className="relative z-10 mx-auto w-full max-w-5xl px-5 pb-24 pt-36 text-center sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="mb-7 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-white/85 backdrop-blur-md"
        >
          <Sparkles size={13} className="text-brand" style={{ color: '#8FA8FF' }} />
          AI-powered trip planning
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 36 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          className="font-heading text-[2.9rem] font-bold leading-[1.04] tracking-tight text-white sm:text-6xl md:text-7xl"
        >
          Your Journey,
          <br />
          <span className="text-gradient-brand">Reimagined by AI.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.28 }}
          className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-white/70 sm:text-lg md:text-xl"
        >
          Discover extraordinary destinations, create personalized itineraries, and plan
          your next adventure with your intelligent AI travel companion.
        </motion.p>

        {/* AI planner input */}
        <motion.form
          onSubmit={submit}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto mt-10 max-w-2xl"
        >
          <div className="flex items-center gap-3 rounded-[22px] border border-white/20 bg-white/95 p-2.5 pl-5 shadow-[0_24px_70px_rgba(8,11,18,0.45)] backdrop-blur-xl transition-shadow duration-300 focus-within:shadow-[0_24px_80px_rgba(53,99,246,0.35)]">
            <Sparkles size={20} className="shrink-0 text-brand" />
            <input
              ref={inputRef}
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Tell TripMate about your next adventure..."
              aria-label="Describe your trip"
              className="min-w-0 flex-1 bg-transparent py-2.5 text-[15px] text-coal placeholder:text-fog/70 focus:outline-none"
            />
            <button
              type="submit"
              aria-label="Plan my trip"
              className="group flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-brand to-orchid text-white shadow-lg shadow-brand/40 transition-all duration-300 hover:scale-105 hover:shadow-brand/60"
            >
              <Send size={18} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>
          </div>

          {/* Suggestion chips */}
          <div className="mt-5 flex flex-wrap items-center justify-center gap-2.5">
            <span className="text-xs font-medium text-white/50">Try:</span>
            {SUGGESTIONS.map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => chip(s)}
                className="rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-semibold text-white/85 backdrop-blur-md transition-all duration-300 hover:border-white/40 hover:bg-white/20"
              >
                {s}
              </button>
            ))}
          </div>
        </motion.form>

        {/* Quick links */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.9, duration: 0.8 }}
          className="mt-12 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-xs font-medium text-white/50"
        >
          <Link to="/discover" className="group inline-flex items-center gap-1.5 transition-colors hover:text-white">
            <MapPin size={13} className="text-brand" style={{ color: '#8FA8FF' }} /> Explore destinations
          </Link>
          <Link to="/plan-trip" className="group inline-flex items-center gap-1.5 transition-colors hover:text-white">
            Plan step-by-step <ArrowRight size={13} className="transition-transform group-hover:translate-x-0.5" />
          </Link>
        </motion.div>
      </div>

      {/* Scroll cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4 }}
        className="absolute bottom-7 left-1/2 z-10 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.8, repeat: Infinity }}
          className="h-10 w-6 rounded-full border border-white/30 p-1.5"
        >
          <div className="mx-auto h-2 w-1 rounded-full bg-white/70" />
        </motion.div>
      </motion.div>
    </section>
  )
}
