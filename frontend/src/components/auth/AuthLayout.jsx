import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Compass, Plane, MapPin, Sparkles, ArrowRight } from 'lucide-react'

const AUTH_IMAGE =
  'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?q=80&w=1600&auto=format&fit=crop'

const STATS = [
  { icon: Sparkles, label: 'AI agents working per request' },
  { icon: Plane, label: 'Flights, stays & weather researched live' },
  { icon: MapPin, label: 'Day-by-day itineraries, budget-aware' },
]

const EASE = [0.22, 1, 0.36, 1]

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 28 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8, delay, ease: EASE },
})

export default function AuthLayout({ title, subtitle, children, footer }) {
  return (
    <div className="grid min-h-screen lg:grid-cols-[1.1fr_1fr]">
      {/* ---------- Visual side ---------- */}
      <div className="relative hidden overflow-hidden lg:block">
        <motion.img
          src={AUTH_IMAGE}
          alt="Canoe drifting across a mountain lake at golden hour"
          initial={{ scale: 1.12 }}
          animate={{ scale: 1 }}
          transition={{ duration: 2.2, ease: EASE }}
          className="absolute inset-0 h-full w-full object-cover"
        />
        {/* Cinematic overlays */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#070B14]/70 via-[#0B1220]/35 to-[#070B14]/85" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#070B14]/60 via-transparent to-transparent" />
        <div className="absolute -left-24 top-1/3 h-72 w-72 rounded-full bg-brand/25 blur-[110px]" />
        <div className="absolute bottom-0 right-0 h-80 w-80 rounded-full bg-orchid/20 blur-[120px]" />

        <div className="relative flex h-full flex-col justify-between p-12 pt-28">
          {/* Logo — cleared below the floating navbar */}
          <motion.div {...fadeUp(0.1)}>
            <Link to="/" className="inline-flex items-center gap-2.5">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/15 text-white backdrop-blur-md ring-1 ring-white/25">
                <Compass size={20} />
              </span>
              <span className="font-heading text-xl font-bold tracking-tight text-white">
                TripMate <span className="text-gradient-brand">AI</span>
              </span>
            </Link>
          </motion.div>

          {/* Stats — glass chips */}
          <div className="max-w-md space-y-3.5">
            {STATS.map((s, i) => (
              <motion.div
                key={s.label}
                {...fadeUp(0.35 + i * 0.15)}
                className="flex items-center gap-3.5 rounded-2xl border border-white/12 bg-white/[0.08] px-4 py-3 text-sm font-medium text-white/85 backdrop-blur-xl"
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-brand to-orchid text-white shadow-lg shadow-brand/30">
                  <s.icon size={16} />
                </span>
                {s.label}
              </motion.div>
            ))}
          </div>

          {/* Headline */}
          <div className="max-w-lg">
            <motion.h2
              {...fadeUp(0.7)}
              className="font-display text-4xl font-medium italic leading-[1.1] tracking-tight text-white md:text-5xl"
            >
              Travel, <span className="text-gradient-brand">orchestrated</span> by AI.
            </motion.h2>
            <motion.p {...fadeUp(0.85)} className="mt-4 text-sm leading-relaxed text-white/55">
              Your intelligent companion for discovering destinations, comparing options and
              building trips worth remembering.
            </motion.p>
            <motion.p {...fadeUp(1)} className="mt-8 text-xs text-white/35">
              © {new Date().getFullYear()} TripMate AI — Crafted for explorers.
            </motion.p>
          </div>
        </div>
      </div>

      {/* ---------- Form side ---------- */}
      <div className="relative flex items-center justify-center overflow-hidden bg-bg px-6 pb-12 pt-28">
        {/* Soft ambient glows matching the landing palette */}
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute -top-32 right-[-10%] h-80 w-80 rounded-full bg-brand/10 blur-[120px]" />
          <div className="absolute bottom-[-15%] left-[-10%] h-80 w-80 rounded-full bg-orchid/10 blur-[120px]" />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: EASE }}
          className="relative w-full max-w-md"
        >
          <Link to="/" className="mb-10 flex items-center gap-2.5 lg:hidden">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-brand to-orchid text-white shadow-lg shadow-brand/30">
              <Compass size={20} />
            </span>
            <span className="font-heading text-xl font-bold tracking-tight text-navy">
              TripMate <span className="text-gradient-brand">AI</span>
            </span>
          </Link>

          <div className="mb-2 inline-flex items-center gap-1.5 rounded-full border border-brand/20 bg-brand/[0.06] px-3.5 py-1.5 text-[10px] font-bold uppercase tracking-[0.18em] text-brand">
            <Sparkles size={11} />
            Your Intelligent Travel Companion
          </div>
          <h1 className="font-heading mt-4 text-4xl font-bold tracking-tight text-navy">{title}</h1>
          <p className="mt-3 leading-relaxed text-navy/55">{subtitle}</p>

          <div className="mt-9">{children}</div>

          <p className="mt-9 flex items-center justify-center gap-1.5 text-sm text-navy/55">
            {footer}
            <ArrowRight size={14} className="text-brand" />
          </p>
        </motion.div>
      </div>
    </div>
  )
}
