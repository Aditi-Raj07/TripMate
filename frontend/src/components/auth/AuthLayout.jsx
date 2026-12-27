import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Compass, Plane, MapPin, Sparkles } from 'lucide-react'
import { HERO_IMAGE } from '../../utils/destinations'

const STATS = [
  { icon: Sparkles, label: 'AI agents working per request' },
  { icon: Plane, label: 'Flights, stays & weather researched live' },
  { icon: MapPin, label: 'Day-by-day itineraries, budget-aware' },
]

export default function AuthLayout({ title, subtitle, children, footer }) {
  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      {/* Visual side */}
      <div className="relative hidden overflow-hidden lg:block">
        <img src={HERO_IMAGE} alt="Travel destination" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-br from-ink/85 via-ink/60 to-forest/70" />
        <div className="relative flex h-full flex-col justify-between p-12">
          <Link to="/" className="flex items-center gap-2.5">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/15 text-ivory backdrop-blur-md">
              <Compass size={20} />
            </span>
            <span className="font-display text-xl font-semibold text-white">
              TripMate <span className="text-ivory">AI</span>
            </span>
          </Link>

          <div className="max-w-md">
            <motion.h2
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              className="font-display text-4xl font-semibold leading-tight text-white"
            >
              Travel, orchestrated by AI.
            </motion.h2>
            <div className="mt-8 space-y-4">
              {STATS.map((s, i) => (
                <motion.div
                  key={s.label}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.3 + i * 0.15 }}
                  className="flex items-center gap-3 text-sm text-white/75"
                >
                  <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/10 backdrop-blur">
                    <s.icon size={16} className="text-ivory" />
                  </span>
                  {s.label}
                </motion.div>
              ))}
            </div>
          </div>

          <p className="text-xs text-white/40">
            © {new Date().getFullYear()} TripMate AI — Crafted for explorers.
          </p>
        </div>
      </div>

      {/* Form side */}
      <div className="flex items-center justify-center bg-bg px-6 py-12">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="w-full max-w-md"
        >
          <Link to="/" className="mb-8 flex items-center gap-2.5 lg:hidden">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-ink text-ivory">
              <Compass size={20} />
            </span>
            <span className="font-display text-xl font-semibold text-navy">
              TripMate <span className="text-teal-dark">AI</span>
            </span>
          </Link>

          <h1 className="font-display text-4xl font-semibold text-navy">{title}</h1>
          <p className="mt-3 text-navy/60">{subtitle}</p>

          <div className="mt-8">{children}</div>

          <p className="mt-8 text-sm text-navy/60">{footer}</p>
        </motion.div>
      </div>
    </div>
  )
}
