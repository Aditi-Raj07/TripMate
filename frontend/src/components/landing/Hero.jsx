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
import { ArrowRight, Sparkles, Send, MapPin, Plane } from 'lucide-react'
import { FALLBACK_IMAGE } from '../../utils/destinations'

const u = (id, w = 1000) =>
  `https://images.unsplash.com/${id}?q=80&w=${w}&auto=format&fit=crop`

/* Cinematic full-screen backdrop — Santorini blue domes & caldera */
const BG_IMAGE = u('photo-1467269204594-9661b134dd2b', 2000)

/* Floating destination photographs (verified Unsplash assets) */
const FLOATERS = [
  {
    id: 'kyoto',
    name: 'Kyoto',
    country: 'Japan',
    image: u('photo-1493976040374-85c8e12f0c0e', 700),
    className: 'left-[9%] bottom-[15%] w-[150px] aspect-square rotate-[4deg]',
    depth: 30, dur: 5.8, delay: 1.2,
  },
]

/* Glass information widgets — destination discovery previews */
const WIDGETS = [
  {
    id: 'bali',
    name: 'Bali',
    country: 'Indonesia',
    category: 'Island Escape',
    features: 'Beaches • Culture • Nature',
    image: u('photo-1537996194471-e657df975ab4', 300),
    className: 'left-[25%] top-[50%] w-[270px]',
    depth: 14, dur: 7.4, delay: 1.7,
  },
  {
    id: 'switzerland',
    name: 'Swiss Alps',
    country: 'Switzerland',
    category: 'Mountain Retreat',
    features: 'Alpine lakes • Scenic rail',
    image: u('photo-1531366936337-7c912a4589a7', 300),
    className: 'right-[25%] top-[48%] w-[270px]',
    depth: 16, dur: 6.9, delay: 1.85,
  },
  {
    id: 'kyoto',
    name: 'Kyoto',
    country: 'Japan',
    category: 'Culture & Heritage',
    features: 'Temples • Old streets • Cuisine',
    image: u('photo-1493976040374-85c8e12f0c0e', 300),
    className: 'left-[33%] bottom-[8%] w-[250px]',
    depth: 12, dur: 7.8, delay: 2.0,
  },
]

const EASE = [0.22, 1, 0.36, 1]

/* Glowing particle positions (atmospheric, kept subtle) */
const PARTICLES = [
  { x: '18%', y: '18%', s: 3, d: 0 }, { x: '30%', y: '12%', s: 2, d: 0.6 },
  { x: '55%', y: '8%', s: 2.5, d: 1.1 }, { x: '72%', y: '15%', s: 3, d: 0.3 },
  { x: '85%', y: '30%', s: 2, d: 0.9 }, { x: '12%', y: '42%', s: 2.5, d: 1.4 },
  { x: '90%', y: '55%', s: 3, d: 0.5 }, { x: '8%', y: '68%', s: 2, d: 1.0 },
  { x: '22%', y: '80%', s: 2.5, d: 0.2 }, { x: '78%', y: '78%', s: 2, d: 1.2 },
  { x: '48%', y: '88%', s: 3, d: 0.8 }, { x: '62%', y: '70%', s: 2, d: 1.5 },
]

const ParallaxCtx = createContext({ sx: null, sy: null })
function useParallaxSource() {
  return useContext(ParallaxCtx)
}

function Floating({ children, depth = 16, className = '', delay = 0, dur = 6.5, reduce, rotate = 0 }) {
  const { sx, sy } = useParallaxSource()
  const x = useTransform(sx, [-1, 1], [-depth, depth])
  const y = useTransform(sy, [-1, 1], [-depth * 0.7, depth * 0.7])
  return (
    <motion.div
      initial={{ opacity: 0, y: 42, scale: 0.92 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 1.05, delay, ease: EASE }}
      style={{ x, y }}
      className={`absolute ${className}`}
    >
      <motion.div
        animate={reduce ? { rotate } : { y: [0, -11, 0] }}
        transition={{
          y: { duration: dur, repeat: Infinity, ease: 'easeInOut', delay },
          rotate: { duration: 0.9, delay, ease: EASE },
        }}
        style={reduce ? { rotate } : undefined}
      >
        {children}
      </motion.div>
    </motion.div>
  )
}

function SafeImg({ src, alt, className = '' }) {
  const [img, setImg] = useState(src)
  useEffect(() => setImg(src), [src])
  return (
    <img
      src={img}
      alt={alt}
      loading="lazy"
      onError={() => setImg((s) => (s === FALLBACK_IMAGE ? s : FALLBACK_IMAGE))}
      className={className}
    />
  )
}

/* ------------------------------------------------------------------ */
/* AI assistant card — submits to the real agent-workspace pipeline    */
/* ------------------------------------------------------------------ */
function AIAssistantCard({ query, setQuery, onSubmit, compact = false }) {
  return (
    <form
      onSubmit={onSubmit}
      className={`rounded-2xl border border-white/15 bg-white/[0.08] shadow-[0_25px_70px_rgba(8,11,18,0.5)] backdrop-blur-xl ${compact ? 'w-full max-w-sm p-3' : 'w-full max-w-md p-3.5'}`}
    >
      <div className="flex items-center gap-2 px-1.5 pb-2.5">
        <Sparkles size={13} className="text-[#9DB4FF]" />
        <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/60">TripMate AI</span>
      </div>
      <div className="flex items-center gap-2.5">
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Describe your dream trip..."
          aria-label="Ask TripMate AI"
          className="min-w-0 flex-1 bg-transparent px-1.5 text-sm text-white placeholder:text-white/40 focus:outline-none"
        />
        <button
          type="submit"
          aria-label="Send"
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white/15 text-white transition-all duration-300 hover:bg-white hover:text-[#101828]"
        >
          <Send size={15} />
        </button>
      </div>
    </form>
  )
}

/* ------------------------------------------------------------------ */
/* Hero                                                                */
/* ------------------------------------------------------------------ */

export default function Hero() {
  const [query, setQuery] = useState('')
  const [activeId, setActiveId] = useState(null)
  const [dragOffsets, setDragOffsets] = useState({})
  const suppressClick = useRef({})
  const [params] = useSearchParams()
  const navigate = useNavigate()
  const inputRef = useRef(null)
  const reduce = useReducedMotion()

  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const sx = useSpring(mx, { stiffness: 50, damping: 16 })
  const sy = useSpring(my, { stiffness: 50, damping: 16 })

  const onMouseMove = (e) => {
    if (reduce) return
    const r = e.currentTarget.getBoundingClientRect()
    mx.set(((e.clientX - r.left) / r.width - 0.5) * 2)
    my.set(((e.clientY - r.top) / r.height - 0.5) * 2)
  }
  const onMouseLeave = () => { mx.set(0); my.set(0) }

  useEffect(() => {
    const prefill = params.get('prefill')
    if (prefill) setQuery(prefill)
  }, [params])

  const submit = (e) => {
    e?.preventDefault()
    const text = query.trim()
    if (!text) return
    navigate(`/agent-workspace?prompt=${encodeURIComponent(text)}`)
  }

  const pick = (id) => {
    setActiveId(id)
    const label = [...FLOATERS, ...WIDGETS].find((d) => d.id === id)
    if (label) setQuery(`Plan a trip to ${label.name}`)
  }

  // Drag-to-reposition for floating photo cards (mouse only).
  const startDrag = (e, id) => {
    if (e.pointerType !== 'mouse' || e.button !== 0) return
    e.preventDefault()
    const startX = e.clientX
    const startY = e.clientY
    const base = dragOffsets[id] || { x: 0, y: 0 }
    let moved = false

    const move = (ev) => {
      const dx = ev.clientX - startX
      const dy = ev.clientY - startY
      if (Math.abs(dx) + Math.abs(dy) > 4) moved = true
      setDragOffsets((d) => ({ ...d, [id]: { x: base.x + dx, y: base.y + dy } }))
    }
    const up = () => {
      window.removeEventListener('pointermove', move)
      window.removeEventListener('pointerup', up)
      if (moved) suppressClick.current[id] = true
    }
    window.addEventListener('pointermove', move)
    window.addEventListener('pointerup', up)
  }

  const words1 = 'Travel beyond'.split(' ')
  const words2 = 'the ordinary.'.split(' ')

  return (
    <ParallaxCtx.Provider value={{ sx, sy }}>
      <section
        onMouseMove={onMouseMove}
        onMouseLeave={onMouseLeave}
        className="relative flex min-h-screen flex-col overflow-hidden"
      >
        {/* ---------- Cinematic background ---------- */}
        <motion.div
          initial={{ scale: 1.12, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 2, ease: EASE }}
          className="absolute inset-0"
        >
          <motion.img
            src={BG_IMAGE}
            alt="Santorini's blue domes and caldera under a clear sky"
            fetchpriority="high"
            className="h-full w-full object-cover"
            animate={reduce ? {} : { scale: [1, 1.08, 1] }}
            transition={{ duration: 26, repeat: Infinity, ease: 'easeInOut' }}
          />
        </motion.div>
        {/* Readability + depth gradients */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#0A1428]/55 via-[#0A1428]/25 to-[#0A1428]/80" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_50%_38%,rgba(255,255,255,0.10),transparent_70%)]" />

        {/* ---------- Digital particles ---------- */}
        <div className="pointer-events-none absolute inset-0" aria-hidden="true">
          {PARTICLES.map((p, i) => (
            <motion.span
              key={i}
              className="absolute rounded-full bg-[#9DB4FF]"
              style={{
                left: p.x, top: p.y, width: p.s, height: p.s,
                boxShadow: '0 0 8px 2px rgba(157,180,255,0.55)',
              }}
              animate={reduce ? {} : { opacity: [0.25, 0.9, 0.25], scale: [0.8, 1.2, 0.8] }}
              transition={{ duration: 3.4, repeat: Infinity, delay: p.d, ease: 'easeInOut' }}
            />
          ))}
        </div>

        {/* ---------- Animated travel route ---------- */}
        <svg
          className="pointer-events-none absolute inset-0 hidden h-full w-full lg:block"
          viewBox="0 0 1440 900"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path
            d="M 210 300 C 420 180, 640 260, 760 330 S 1180 300, 1240 380 S 900 620, 700 700 S 320 760, 260 640"
            fill="none"
            stroke="rgba(255,255,255,0.35)"
            strokeWidth="1.6"
            strokeDasharray="3 12"
            strokeLinecap="round"
            className="hero-route"
          />
          <circle cx="210" cy="300" r="4" fill="#9DB4FF" />
          <circle cx="1240" cy="380" r="4" fill="#C4B5FD" />
          <circle cx="260" cy="640" r="4" fill="#9DB4FF" />
        </svg>

        {/* ---------- Floating destination photographs ---------- */}
        <div className="pointer-events-none absolute inset-0 hidden lg:block">
          {FLOATERS.map((f, i) => (
            <div key={f.id} className="pointer-events-auto">
              <Floating depth={f.depth} dur={f.dur} delay={f.delay} reduce={reduce}>
                <motion.button
                  type="button"
                  onPointerDown={(e) => startDrag(e, f.id)}
                  onClick={() => {
                    if (suppressClick.current[f.id]) {
                      suppressClick.current[f.id] = false
                      return
                    }
                    pick(f.id)
                  }}
                  aria-label={`Explore ${f.name}`}
                  initial={{ opacity: 0, y: 46 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 1.1, delay: f.delay, ease: EASE }}
                  whileHover={{ scale: 1.045 }}
                  style={
                    dragOffsets[f.id]
                      ? { translate: `${dragOffsets[f.id].x}px ${dragOffsets[f.id].y}px` }
                      : undefined
                  }
                  className={`group relative block cursor-grab select-none overflow-hidden rounded-[22px] border border-white/25 shadow-[0_30px_70px_rgba(8,11,18,0.5)] active:cursor-grabbing ${f.className} ${
                    activeId === f.id ? 'ring-2 ring-[#9DB4FF]' : ''
                  }`}
                >
                  <SafeImg
                    src={f.image}
                    alt={`${f.name}, ${f.country}`}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0A1428]/45 to-transparent" />
                  <span className="absolute bottom-2.5 left-3 flex items-center gap-1 text-[10px] font-bold uppercase tracking-[0.14em] text-white">
                    <MapPin size={10} /> {f.name}
                  </span>
                </motion.button>
              </Floating>
            </div>
          ))}
        </div>

        {/* ---------- Floating info widgets ---------- */}
        <div className="pointer-events-none absolute inset-0 hidden lg:block">
          {WIDGETS.map((w) => (
            <div key={w.id} className="pointer-events-auto">
              <Floating depth={w.depth} dur={w.dur} delay={w.delay} reduce={reduce}>
                <button
                  type="button"
                  onClick={() => pick(w.id)}
                  className={`group flex w-full items-center gap-3 rounded-2xl border border-white/20 bg-white/[0.10] p-2.5 pr-4 text-left shadow-[0_20px_50px_rgba(8,11,18,0.45)] backdrop-blur-xl transition-all duration-300 hover:border-white/40 hover:bg-white/[0.16] ${w.className} ${
                    activeId === w.id ? 'ring-2 ring-[#9DB4FF]' : ''
                  }`}
                >
                  <span className="h-14 w-14 shrink-0 overflow-hidden rounded-xl">
                    <SafeImg src={w.image} alt={w.name} className="h-full w-full object-cover" />
                  </span>
                  <span className="min-w-0">
                    <span className="flex items-center gap-1 text-[9px] font-bold uppercase tracking-[0.18em] text-white/55">
                      <MapPin size={9} /> {w.country}
                    </span>
                    <span className="mt-0.5 block font-heading text-[15px] font-bold leading-tight text-white">
                      {w.name}
                    </span>
                    <span className="mt-0.5 block truncate text-[11px] font-medium text-white/60">
                      {w.category} · {w.features}
                    </span>
                  </span>
                </button>
              </Floating>
            </div>
          ))}
        </div>

        {/* ---------- Center stage : headline + CTA ---------- */}
        <div className="relative z-10 mx-auto flex w-full max-w-4xl flex-1 flex-col items-center justify-center px-5 pb-10 pt-24 text-center sm:px-6 lg:pb-48">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.15 }}
            className="text-[11px] font-bold uppercase tracking-[0.32em] text-white/60"
          >
            TripMate AI · Intelligent Travel
          </motion.p>

          <h1 className="mt-6 font-display text-[3.4rem] font-medium leading-[1.04] tracking-tight text-white sm:text-7xl md:text-[5.6rem]">
            {words1.map((w, i) => (
              <motion.span
                key={w + i}
                className="mr-[0.28em] inline-block last:mr-0"
                initial={{ opacity: 0, y: 50, rotate: 2 }}
                animate={{ opacity: 1, y: 0, rotate: 0 }}
                transition={{ duration: 0.9, delay: 0.3 + i * 0.12, ease: EASE }}
              >
                {w}
              </motion.span>
            ))}
            <br />
            {words2.map((w, i) => (
              <motion.span
                key={w + i}
                className={`mr-[0.28em] inline-block italic last:mr-0 ${i === 0 ? 'text-gradient-brand' : ''}`}
                initial={{ opacity: 0, y: 50, rotate: -2 }}
                animate={{ opacity: 1, y: 0, rotate: 0 }}
                transition={{ duration: 0.9, delay: 0.55 + i * 0.12, ease: EASE }}
              >
                {w}
              </motion.span>
            ))}
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.85 }}
            className="mt-6 max-w-xl text-base leading-relaxed text-white/70 sm:text-lg"
          >
            Discover extraordinary destinations and create unforgettable journeys with your
            intelligent AI travel companion.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 1.0, ease: EASE }}
            className="mt-9"
          >
            <Link
              to="/plan-trip"
              className="group inline-flex items-center gap-2.5 rounded-full border border-white/25 bg-[#0A1428]/45 px-8 py-3.5 text-sm font-bold text-white shadow-[0_15px_45px_rgba(8,11,18,0.45)] backdrop-blur-xl transition-all duration-300 hover:border-white/50 hover:bg-[#0A1428]/65"
            >
              Start Your Journey
              <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
            </Link>
          </motion.div>

          {/* Mobile AI assistant (in-flow) */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.15 }}
            className="mt-10 lg:hidden"
          >
            <AIAssistantCard query={query} setQuery={setQuery} onSubmit={submit} compact />
          </motion.div>
        </div>

        {/* ---------- Floating AI assistant (desktop) ---------- */}
        <Floating depth={10} dur={7.6} delay={1.3} reduce={reduce} className="bottom-7 left-1/2 hidden w-[400px] max-w-[calc(100vw-3rem)] -translate-x-1/2 lg:block">
          <motion.div
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 1.3, ease: EASE }}
          >
            <AIAssistantCard query={query} setQuery={setQuery} onSubmit={submit} />
            <p className="mt-2.5 text-center text-[11px] text-white/45">
              Where should we explore next?
            </p>
          </motion.div>
        </Floating>

        <style>{`
          .hero-route {
            animation: routeDrift 6s linear infinite;
          }
          @keyframes routeDrift {
            to { stroke-dashoffset: -60; }
          }
        `}</style>
      </section>
    </ParallaxCtx.Provider>
  )
}
