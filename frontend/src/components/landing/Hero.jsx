import { createContext, useContext, useEffect, useRef, useState } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
  AnimatePresence,
} from 'framer-motion'
import { ArrowRight, Sparkles, Send, MapPin, Plane, TrendingUp, MousePointer2 } from 'lucide-react'
import { FALLBACK_IMAGE } from '../../utils/destinations'

const u = (id, w = 1000) =>
  `https://images.unsplash.com/${id}?q=80&w=${w}&auto=format&fit=crop`

/* ------------------------------------------------------------------ */
/* Destination preview data for the interactive selector               */
/* ------------------------------------------------------------------ */
const DEST_VIEWS = [
  {
    id: 'switzerland',
    name: 'Swiss Alps',
    country: 'Switzerland',
    tagline: 'Perfect for your mountain escape',
    image: u('photo-1531366936337-7c912a4589a7'),
  },
  {
    id: 'bali',
    name: 'Bali',
    country: 'Indonesia',
    tagline: 'Tropical beaches and jungle villas',
    image: u('photo-1537996194471-e657df975ab4'),
  },
  {
    id: 'japan',
    name: 'Japan',
    country: 'Asia',
    tagline: 'Ancient temples and neon cities',
    image: u('photo-1493976040374-85c8e12f0c0e'),
  },
  {
    id: 'paris',
    name: 'Paris',
    country: 'France',
    tagline: 'Romance, art and café culture',
    image: u('photo-1502602898657-3e91760cbb34'),
  },
]

const CHIPS = ['Bali', 'Switzerland', 'Japan', 'Paris', 'Maldives']

/* Fixed secondary photos in the collage (verified Unsplash assets) */
const SIDE_PHOTOS = [
  {
    src: u('photo-1555400038-63f5ba517a47', 700),
    alt: 'Balinese temple gate in the jungle',
    label: 'Bali',
    className: 'left-0 top-16 w-40 rotate-[-7deg] aspect-square lg:w-44',
    depth: 18,
    dur: 5.2,
  },
  {
    src: u('photo-1570077188670-e3a8d69ac5ff', 700),
    alt: 'Whitewashed buildings above the Santorini caldera',
    label: 'Santorini',
    className: 'left-24 bottom-44 w-32 rotate-[6deg] aspect-[3/4] lg:w-36',
    depth: 26,
    dur: 6.1,
  },
  {
    src: u('photo-1528164344705-47542687000d', 700),
    alt: 'Neon-lit street in Tokyo at night',
    label: 'Tokyo',
    className: 'left-[34%] bottom-8 w-28 rotate-[-5deg] aspect-square lg:w-32',
    depth: 14,
    dur: 5.7,
  },
]

const EASE = [0.22, 1, 0.36, 1]

/* ------------------------------------------------------------------ */
/* Small building blocks                                               */
/* ------------------------------------------------------------------ */

/* Shared motion values for the whole collage (set by parent mouse move). */
const ParallaxCtx = createContext({ sx: null, sy: null })
function useParallaxSource() {
  return useContext(ParallaxCtx)
}

function FloatingCard({ children, className = '', depth = 16, dur = 5.5, delay = 0, reduce }) {
  const { sx, sy } = useParallaxSource()
  const x = useTransform(sx, [-1, 1], [-depth, depth])
  const y = useTransform(sy, [-1, 1], [-depth * 0.7, depth * 0.7])
  return (
    <motion.div
      initial={{ opacity: 0, y: 34, scale: 0.94 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.9, delay, ease: EASE }}
      style={{ x, y }}
      className={`absolute ${className}`}
    >
      <motion.div
        animate={reduce ? {} : { y: [0, -10, 0] }}
        transition={{ duration: dur, repeat: Infinity, ease: 'easeInOut', delay }}
      >
        {children}
      </motion.div>
    </motion.div>
  )
}

function GlassWidget({ icon: Icon, title, children, className = '', delay = 0.9, reduce }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 26, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.8, delay, ease: EASE }}
      className={`rounded-2xl border border-white/12 bg-white/[0.07] p-4 shadow-[0_18px_50px_rgba(8,11,18,0.45)] backdrop-blur-xl ${className}`}
    >
      <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.16em] text-white/50">
        {Icon && <Icon size={12} className="text-brand" />}
        {title}
      </div>
      {children}
    </motion.div>
  )
}

function MainDestinationCard({ dest, reduce }) {
  const [img, setImg] = useState(dest.image)
  useEffect(() => setImg(dest.image), [dest.image])
  return (
    <div className="relative h-full w-full overflow-hidden rounded-[26px] border border-white/12 shadow-[0_40px_90px_rgba(8,11,18,0.6)]">
      <AnimatePresence mode="wait">
        <motion.img
          key={dest.id}
          src={img}
          alt={`${dest.name} — ${dest.country}`}
          onError={() => setImg((s) => (s === FALLBACK_IMAGE ? s : FALLBACK_IMAGE))}
          initial={{ opacity: 0, scale: 1.06 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.98 }}
          transition={{ duration: 0.6, ease: EASE }}
          className="absolute inset-0 h-full w-full object-cover"
        />
      </AnimatePresence>
      <div className="absolute inset-0 bg-gradient-to-t from-abyss/70 via-transparent to-abyss/20" />
      <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-3">
        <div>
          <p className="flex items-center gap-1 text-[10px] font-bold uppercase tracking-[0.16em] text-white/70">
            <MapPin size={11} /> {dest.country}
          </p>
          <p className="font-heading text-xl font-bold text-white">{dest.name}</p>
        </div>
        <span className="rounded-full bg-white/15 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-white backdrop-blur-md">
          AI Pick
        </span>
      </div>
    </div>
  )
}

/* ------------------------------------------------------------------ */
/* Hero                                                                */
/* ------------------------------------------------------------------ */

export default function Hero() {
  const [query, setQuery] = useState('')
  const [destId, setDestId] = useState('switzerland')
  const [params] = useSearchParams()
  const navigate = useNavigate()
  const inputRef = useRef(null)
  const reduce = useReducedMotion()

  // Parallax motion values shared by the collage
  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const sx = useSpring(mx, { stiffness: 55, damping: 16 })
  const sy = useSpring(my, { stiffness: 55, damping: 16 })

  const onMouseMove = (e) => {
    if (reduce) return
    const r = e.currentTarget.getBoundingClientRect()
    mx.set(((e.clientX - r.left) / r.width - 0.5) * 2)
    my.set(((e.clientY - r.top) / r.height - 0.5) * 2)
  }
  const onMouseLeave = () => { mx.set(0); my.set(0) }

  const dest = DEST_VIEWS.find((d) => d.id === destId) ?? DEST_VIEWS[0]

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

  const chip = (d) => setQuery(`Plan a trip to ${d}`)

  const fadeUp = (delay) => ({
    initial: { opacity: 0, y: 30 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.8, delay, ease: EASE },
  })

  return (
    <ParallaxCtx.Provider value={{ sx, sy }}>
      <section
        onMouseMove={onMouseMove}
        onMouseLeave={onMouseLeave}
        className="relative overflow-hidden bg-[#080D19] text-white"
      >
        {/* Ambient background */}
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute -top-40 left-1/4 h-[480px] w-[480px] rounded-full bg-brand/20 blur-[140px]" />
          <div className="absolute -bottom-40 right-0 h-[420px] w-[420px] rounded-full bg-orchid/20 blur-[140px]" />
          <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.035)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.035)_1px,transparent_1px)] bg-[size:56px_56px] [mask-image:radial-gradient(ellipse_75%_65%_at_50%_35%,black,transparent)]" />
        </div>

        <div className="relative mx-auto grid min-h-screen w-full max-w-7xl grid-cols-1 items-center gap-14 px-5 pb-20 pt-36 sm:px-6 lg:grid-cols-[46%_54%] lg:gap-8 lg:pt-32">
          {/* ---------------- LEFT ---------------- */}
          <div className="relative z-10">
            <motion.div {...fadeUp(0.1)}>
              <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.18em] text-white/75 backdrop-blur-md">
                <Sparkles size={12} className="text-brand" />
                Your Intelligent Travel Companion
              </span>
            </motion.div>

            <motion.h1
              {...fadeUp(0.22)}
              className="font-heading mt-6 text-[2.6rem] font-bold leading-[1.06] tracking-tight sm:text-6xl lg:text-[4.2rem] xl:text-[4.6rem]"
            >
              Travel beyond
              <br />
              <span className="text-gradient-brand">ordinary.</span>
              <br />
              Explore without
              <br />
              <span className="relative inline-block">
                limits.
                <svg className="absolute -bottom-1 left-0 w-full" viewBox="0 0 200 10" preserveAspectRatio="none" aria-hidden="true">
                  <motion.path
                    d="M2 7 C 60 2, 140 2, 198 6"
                    fill="none"
                    stroke="#8065F6"
                    strokeWidth="4"
                    strokeLinecap="round"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 0.9, delay: 0.9, ease: 'easeOut' }}
                  />
                </svg>
              </span>
            </motion.h1>

            <motion.p
              {...fadeUp(0.38)}
              className="mt-6 max-w-lg text-base leading-relaxed text-[#B8C2D6] sm:text-lg"
            >
              Discover extraordinary destinations, design personalized itineraries, and turn
              your travel ideas into unforgettable journeys with your intelligent AI travel companion.
            </motion.p>

            {/* CTAs */}
            <motion.div {...fadeUp(0.5)} className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                to="/plan-trip"
                className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-brand to-orchid px-7 py-3.5 text-sm font-bold text-white shadow-[0_16px_45px_rgba(53,99,246,0.4)] transition-all duration-300 hover:scale-[1.03] hover:shadow-[0_20px_55px_rgba(128,101,246,0.5)]"
              >
                Plan My Journey
                <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
              </Link>
              <Link
                to="/discover"
                className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/[0.06] px-7 py-3.5 text-sm font-bold text-white backdrop-blur-md transition-all duration-300 hover:border-white/40 hover:bg-white/[0.12]"
              >
                Explore Destinations
              </Link>
            </motion.div>

            {/* AI planner card */}
            <motion.div {...fadeUp(0.62)} className="mt-9 max-w-xl">
              <form
                onSubmit={submit}
                className="rounded-[22px] border border-white/12 bg-white/[0.06] p-2.5 pl-4 shadow-[0_24px_70px_rgba(8,11,18,0.5)] backdrop-blur-xl transition-shadow duration-300 focus-within:border-brand/50 focus-within:shadow-[0_24px_80px_rgba(53,99,246,0.3)]"
              >
                <div className="flex items-center gap-3">
                  <Sparkles size={19} className="shrink-0 text-brand" />
                  <input
                    ref={inputRef}
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Where would you like to travel next?"
                    aria-label="Describe your trip"
                    className="min-w-0 flex-1 bg-transparent py-2.5 text-[15px] text-white placeholder:text-white/35 focus:outline-none"
                  />
                  <button
                    type="submit"
                    aria-label="Plan my trip"
                    className="group flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-brand to-orchid text-white shadow-lg shadow-brand/40 transition-all duration-300 hover:scale-105"
                  >
                    <Send size={17} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </button>
                </div>
              </form>
              <div className="mt-4 flex flex-wrap items-center gap-2">
                <span className="text-xs font-medium text-white/40">Try:</span>
                {CHIPS.map((c) => (
                  <button
                    key={c}
                    type="button"
                    onClick={() => chip(c)}
                    className="rounded-full border border-white/15 bg-white/[0.06] px-3.5 py-1.5 text-xs font-semibold text-white/75 backdrop-blur-md transition-all duration-300 hover:border-brand/60 hover:bg-brand/20 hover:text-white"
                  >
                    {c}
                  </button>
                ))}
              </div>
            </motion.div>
          </div>

          {/* ---------------- RIGHT : floating collage ---------------- */}
          <div className="relative hidden h-[620px] lg:block xl:h-[660px]">
            {/* Animated travel route */}
            <svg
              className="pointer-events-none absolute inset-0 h-full w-full"
              viewBox="0 0 640 640"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <path
                id="heroRoute"
                d="M 60 130 C 180 60, 300 200, 420 150 S 560 300, 590 210"
                fill="none"
                stroke="url(#routeGrad)"
                strokeWidth="2"
                strokeDasharray="5 9"
                strokeLinecap="round"
                className="hero-route-dash"
              />
              <circle r="4" fill="#9B8CFF">
                <animateMotion dur="7s" repeatCount="indefinite" rotate="auto">
                  <mpath href="#heroRoute" />
                </animateMotion>
              </circle>
              <defs>
                <linearGradient id="routeGrad" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#4F6BFF" />
                  <stop offset="100%" stopColor="#9B6BFF" />
                </linearGradient>
              </defs>
            </svg>

            {/* Main destination card */}
            <FloatingCard depth={12} dur={6.5} delay={0.55} reduce={reduce} className="right-0 top-8 h-[480px] w-[58%] xl:top-4 xl:h-[520px]">
              <motion.div
                initial={{ opacity: 0, y: 40, rotate: 3 }}
                animate={{ opacity: 1, y: 0, rotate: 2 }}
                transition={{ duration: 1, delay: 0.55, ease: EASE }}
                className="h-full w-full"
              >
                <MainDestinationCard dest={dest} />
              </motion.div>
            </FloatingCard>

            {/* Side photos */}
            {SIDE_PHOTOS.map((p, i) => (
              <FloatingCard key={p.label} depth={p.depth} dur={p.dur} delay={0.8 + i * 0.15} reduce={reduce} className={p.className}>
                <motion.div
                  initial={{ opacity: 0, scale: 0.85 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.9, delay: 0.85 + i * 0.15, ease: EASE }}
                  className="group relative overflow-hidden rounded-3xl border border-white/12 shadow-[0_25px_60px_rgba(8,11,18,0.55)]"
                >
                  <img
                    src={p.src}
                    alt={p.alt}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-abyss/55 to-transparent" />
                  <span className="absolute bottom-2.5 left-3 text-[10px] font-bold uppercase tracking-[0.14em] text-white/85">
                    {p.label}
                  </span>
                </motion.div>
              </FloatingCard>
            ))}

            {/* Widget A — AI Destination Match (with selector) */}
            <FloatingCard depth={22} dur={5.8} delay={1.1} reduce={reduce} className="left-0 top-[54%] w-60 xl:w-64">
              <GlassWidget icon={Sparkles} title="AI Destination Match" delay={1.1}>
                <AnimatePresence mode="wait">
                  <motion.div
                    key={dest.id}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.35 }}
                  >
                    <p className="font-heading mt-2 text-lg font-bold text-white">{dest.name}</p>
                    <p className="mt-0.5 text-xs leading-relaxed text-white/55">{dest.tagline}</p>
                  </motion.div>
                </AnimatePresence>
                <div className="mt-3 flex gap-1.5">
                  {DEST_VIEWS.map((d) => (
                    <button
                      key={d.id}
                      onClick={() => setDestId(d.id)}
                      aria-label={`Preview ${d.name}`}
                      aria-pressed={destId === d.id}
                      className={`h-2 rounded-full transition-all duration-300 ${
                        destId === d.id ? 'w-6 bg-gradient-to-r from-brand to-orchid' : 'w-2 bg-white/25 hover:bg-white/50'
                      }`}
                    />
                  ))}
                </div>
              </GlassWidget>
            </FloatingCard>

            {/* Widget B — travel route */}
            <FloatingCard depth={18} dur={6.8} delay={1.25} reduce={reduce} className="bottom-2 left-1 w-56 xl:w-60">
              <GlassWidget icon={Plane} title="Your next adventure" delay={1.25}>
                <p className="mt-2 flex items-center gap-1.5 text-[13px] font-semibold text-white">
                  <span className="h-1.5 w-1.5 rounded-full bg-brand" />
                  Paris
                  <span className="mx-0.5 h-px w-4 bg-white/25" />
                  <span className="h-1.5 w-1.5 rounded-full bg-orchid" />
                  Swiss Alps
                  <span className="mx-0.5 h-px w-4 bg-white/25" />
                  <span className="h-1.5 w-1.5 rounded-full bg-brand" />
                  Milan
                </p>
              </GlassWidget>
            </FloatingCard>

            {/* Widget C — trip insight */}
            <FloatingCard depth={20} dur={6.2} delay={1.4} reduce={reduce} className="right-2 top-0 w-52 xl:w-56">
              <GlassWidget icon={TrendingUp} title="Trip insight" delay={1.4}>
                <p className="mt-2 text-[13px] font-semibold leading-snug text-white">
                  Trip planning made smarter
                </p>
                <p className="mt-1 text-xs text-white/55">Personalized recommendations</p>
              </GlassWidget>
            </FloatingCard>
          </div>

          {/* ---------------- Mobile collage (simplified) ---------------- */}
          <div className="relative lg:hidden">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.5, ease: EASE }}
              className="relative mx-auto aspect-[4/3] w-full max-w-md overflow-hidden rounded-[26px] border border-white/12 shadow-[0_30px_80px_rgba(8,11,18,0.6)]"
            >
              <MainDestinationCard dest={dest} />
            </motion.div>
            <div className="mx-auto mt-4 flex max-w-md items-center justify-center gap-2">
              {DEST_VIEWS.map((d) => (
                <button
                  key={d.id}
                  onClick={() => setDestId(d.id)}
                  className={`rounded-full px-4 py-2 text-xs font-bold transition-all duration-300 ${
                    destId === d.id
                      ? 'bg-gradient-to-r from-brand to-orchid text-white shadow-lg shadow-brand/30'
                      : 'border border-white/15 bg-white/[0.06] text-white/70 hover:border-white/35'
                  }`}
                >
                  {d.name}
                </button>
              ))}
            </div>
            <p className="mt-3 flex items-center justify-center gap-1.5 text-center text-[11px] text-white/40">
              <MousePointer2 size={11} /> Tap a destination to preview it
            </p>
          </div>
        </div>

        <style>{`
          .hero-route-dash {
            animation: routeMarch 3.2s linear infinite;
          }
          @keyframes routeMarch {
            to { stroke-dashoffset: -28; }
          }
        `}</style>
      </section>
    </ParallaxCtx.Provider>
  )
}
