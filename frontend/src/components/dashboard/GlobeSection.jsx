import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Plane, Building2, CloudSun, CalendarDays, Sparkles, MapPin, Sun, ArrowRight, Check } from 'lucide-react'
import { useTheme } from '../../context/ThemeContext'

const EASE = [0.22, 1, 0.36, 1]
const SPRING = { type: 'spring', stiffness: 400, damping: 28 }

const CITIES = [
  { name: 'Delhi', lat: 28.6, lon: 77.2, temp: '28°C', weather: 'Clear', desc: 'Capital arrival & old-town food walk', img: 'photo-1477959858617-67f85cf4f1df' },
  { name: 'Varanasi', lat: 25.3, lon: 83.0, temp: '31°C', weather: 'Sunny', desc: 'Spiritual vibes & ghats at sunrise', img: 'photo-1561361058-c24cecae35ca' },
  { name: 'Patna', lat: 25.6, lon: 85.1, temp: '33°C', weather: 'Hazy', desc: 'Historic sites & local markets', img: 'photo-1599661046289-e31897846e41' },
  { name: 'Kolkata', lat: 22.6, lon: 88.4, temp: '29°C', weather: 'Partly cloudy', desc: 'Colonial quarters & sweet shops', img: 'photo-1558431382-27e303142255' },
  { name: 'Jaipur', lat: 26.9, lon: 75.8, temp: '30°C', weather: 'Clear', desc: 'Palaces, bazaars & block-printing', img: 'photo-1477587458883-47145ed94245' },
]

const AGENTS = [
  { name: 'Flight', icon: Plane, accent: '#0EA5E9', status: 'Finding best options…', state: 'working' },
  { name: 'Hotel', icon: Building2, accent: '#8B5CF6', status: 'Comparing stays…', state: 'waiting' },
  { name: 'Weather', icon: CloudSun, accent: '#F59E0B', status: 'Checking forecast…', state: 'done' },
  { name: 'Itinerary', icon: CalendarDays, accent: '#10B981', status: 'Drafting your plan…', state: 'waiting' },
]

const EARTH_IMG = 'https://unpkg.com/three-globe/example/img/earth-blue-marble.jpg'
const u = (id, w = 400) => `https://images.unsplash.com/${id}?q=70&w=${w}&auto=format&fit=crop`

function project(lat, lon, rot, tilt, R, cx, cy) {
  const la = (lat * Math.PI) / 180
  const lo = ((lon + rot) * Math.PI) / 180
  const x = Math.cos(la) * Math.sin(lo)
  const y = Math.sin(la)
  const z = Math.cos(la) * Math.cos(lo)
  const yt = y * Math.cos(tilt) - z * Math.sin(tilt)
  return { x: cx + x * R, y: cy - yt * R, z: y * Math.sin(tilt) + z * Math.cos(tilt) }
}

export default function GlobeSection() {
  const canvasRef = useRef(null)
  const wrapRef = useRef(null)
  const state = useRef({ rot: -0.6, tilt: 0.32, dragging: false, lastX: 0, lastY: 0, idle: 0 })
  const earthRef = useRef(null)
  const [day, setDay] = useState(0)
  const { isDark } = useTheme()
  const dayCity = CITIES[day]

  // load earth texture once
  useEffect(() => {
    const img = new Image()
    img.crossOrigin = 'anonymous'
    img.src = EARTH_IMG
    img.onload = () => { earthRef.current = img }
  }, [])

  // canvas: clean rotating textured Earth — no markers, arcs, or labels
  useEffect(() => {
    const canvas = canvasRef.current, wrap = wrapRef.current
    if (!canvas || !wrap) return
    const ctx = canvas.getContext('2d')
    let raf, W, H, dpr
    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      W = wrap.clientWidth; H = wrap.clientHeight
      canvas.width = W * dpr; canvas.height = H * dpr
      canvas.style.width = `${W}px`; canvas.style.height = `${H}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }
    resize()
    const ro = new ResizeObserver(resize); ro.observe(wrap)

    const down = (e) => { state.current.dragging = true; state.current.lastX = e.clientX; state.current.lastY = e.clientY; state.current.idle = 0; canvas.setPointerCapture(e.pointerId) }
    const move = (e) => {
      if (!state.current.dragging) return
      const dx = e.clientX - state.current.lastX
      state.current.rot += dx * 0.005
      state.current.tilt = Math.max(-0.9, Math.min(0.9, state.current.tilt + (e.clientY - state.current.lastY) * 0.003))
      state.current.lastX = e.clientX; state.current.lastY = e.clientY
      state.current.idle = 0
    }
    const up = () => { state.current.dragging = false }
    canvas.addEventListener('pointerdown', down); canvas.addEventListener('pointermove', move)
    canvas.addEventListener('pointerup', up); canvas.addEventListener('pointercancel', up)

    const draw = (t) => {
      raf = requestAnimationFrame(draw)
      const s = state.current
      s.idle += 1
      if (!s.dragging && s.idle > 90) s.rot += 0.0016 // gentle auto-rotate after 1.5s idle
      ctx.clearRect(0, 0, W, H)
      const R = Math.min(W, H) * 0.36, cx = W / 2, cy = H / 2
      const earth = earthRef.current

      if (earth && earth.complete && earth.naturalWidth) {
        ctx.save()
        ctx.beginPath(); ctx.arc(cx, cy, R, 0, Math.PI * 2); ctx.clip()
        const step = 2
        const rotDeg = s.rot * 180 / Math.PI
        const tiltK = Math.cos(s.tilt)
        for (let sx = cx - R; sx < cx + R; sx += step) {
          const dx = (sx + step / 2 - cx) / R
          if (Math.abs(dx) > 0.999) continue
          const theta = Math.asin(dx) * 180 / Math.PI
          const dLon = (step / R) * 180 / Math.PI
          const lon = ((rotDeg + theta + 540) % 360) - 180
          const srcX = ((lon + 180) / 360) * earth.naturalWidth
          const srcW = Math.max(1, (dLon / 360) * earth.naturalWidth)
          // vertical squash approximates the tilt
          const halfH = R * tiltK
          ctx.drawImage(earth, srcX, 0, srcW, earth.naturalHeight, sx, cy - halfH, step, halfH * 2)
        }
        ctx.restore()
        // spherical limb shading
        const shade = ctx.createRadialGradient(cx - R * 0.4, cy - R * 0.45, R * 0.3, cx, cy, R * 1.05)
        shade.addColorStop(0, 'rgba(255,255,255,0.16)'); shade.addColorStop(0.6, 'rgba(0,0,0,0)'); shade.addColorStop(1, 'rgba(2,20,60,0.45)')
        ctx.fillStyle = shade
        ctx.beginPath(); ctx.arc(cx, cy, R, 0, Math.PI * 2); ctx.fill()
      } else {
        const og = ctx.createRadialGradient(cx - R * 0.35, cy - R * 0.4, R * 0.2, cx, cy, R)
        og.addColorStop(0, '#7DD3FC'); og.addColorStop(0.45, '#3B82F6'); og.addColorStop(1, '#1E40AF')
        ctx.fillStyle = og
        ctx.beginPath(); ctx.arc(cx, cy, R, 0, Math.PI * 2); ctx.fill()
      }

      // soft atmospheric glow — adapts via CSS var accent
      const accent = getComputedStyle(document.documentElement).getPropertyValue('--color-brand').trim() || '#6366F1'
      const halo = ctx.createRadialGradient(cx, cy, R * 0.98, cx, cy, R * 1.22)
      halo.addColorStop(0, `${accent}55`); halo.addColorStop(1, 'transparent')
      ctx.fillStyle = halo
      ctx.beginPath(); ctx.arc(cx, cy, R * 1.22, 0, Math.PI * 2); ctx.fill()
    }
    raf = requestAnimationFrame(draw)
    return () => {
      cancelAnimationFrame(raf); ro.disconnect()
      canvas.removeEventListener('pointerdown', down); canvas.removeEventListener('pointermove', move)
      canvas.removeEventListener('pointerup', up); canvas.removeEventListener('pointercancel', up)
    }
  }, [])

  return (
    <motion.section
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.8, ease: EASE }}
      className={`relative overflow-hidden rounded-3xl border shadow-sm transition-colors duration-300 ${
        isDark ? 'border-white/10 bg-[#0B0F19]' : 'border-line bg-card'
      }`}
      style={isDark ? { backgroundImage: 'radial-gradient(ellipse 70% 90% at 40% 45%, color-mix(in srgb, var(--color-brand) 12%, transparent), transparent 70%)' } : undefined}
    >
      {/* top-left overlay */}
      <div className="absolute left-6 top-6 z-10 md:left-8 md:top-8">
        <p className={`flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.22em] ${isDark ? 'text-white/60' : 'text-navy/50'}`}>
          <span className="relative flex h-1.5 w-1.5">
            <span className="absolute h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
            <span className="relative h-1.5 w-1.5 rounded-full bg-emerald-500" />
          </span>
          Live Global Agent Command Center
        </p>
        <h3 className={`mt-1.5 font-heading text-2xl font-bold md:text-3xl ${isDark ? 'text-white' : 'text-navy'}`}>Agent Network Globe</h3>
        <p className={`mt-1 text-xs md:text-sm ${isDark ? 'text-white/60' : 'text-navy/50'}`}>Your AI travel team is planning your perfect trip…</p>
        <div className={`mt-4 flex w-fit items-center gap-2.5 rounded-full border px-4 py-2 text-xs font-semibold backdrop-blur-md ${
          isDark ? 'border-white/15 bg-white/10 text-white' : 'border-line bg-card/90 text-navy shadow-sm'
        }`}>
          <MapPin size={13} className="text-emerald-500" />
          India · Delhi — 28°C <Sun size={12} className="text-amber-400" /> Clear
        </div>
      </div>

      <Link
        to="/agent-workspace"
        className={`absolute right-5 top-5 z-10 flex items-center gap-1.5 rounded-full border px-4 py-2 text-[11px] font-bold backdrop-blur-md transition-all hover:gap-2.5 ${
          isDark ? 'border-white/15 bg-white/10 text-white hover:bg-white/20' : 'border-line bg-card/90 text-navy shadow-sm hover:bg-card'
        }`}
      >
        View Full Map <ArrowRight size={12} />
      </Link>

      <div className="relative grid gap-5 p-6 pt-36 md:grid-cols-[1.4fr_1fr] md:p-8 md:pt-40 lg:pt-44">
        {/* clean Earth */}
        <div className="relative h-[300px] sm:h-[360px] lg:h-[400px]">
          <div ref={wrapRef} className="relative h-full w-full overflow-hidden rounded-2xl">
            <canvas ref={canvasRef} className="h-full w-full cursor-grab touch-none active:cursor-grabbing" />
          </div>
          <p className={`pointer-events-none absolute bottom-3 left-4 z-10 text-[9px] font-semibold uppercase tracking-wider ${isDark ? 'text-white/40' : 'text-navy/35'}`}>Drag to rotate</p>
        </div>

        {/* right: live agent pipeline */}
        <div className="flex flex-col gap-2.5">
          <div className="relative">
            {/* vertical timeline */}
            <div className="absolute bottom-4 left-[22px] top-4 w-px bg-line" />
            {AGENTS.map((a, i) => {
              const Icon = a.icon
              const working = a.state === 'working'
              const done = a.state === 'done'
              return (
                <motion.div
                  key={a.name}
                  initial={{ opacity: 0, x: 14 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08, duration: 0.5, ease: EASE }}
                  whileHover={{ x: 3 }}
                  className={`relative mb-2.5 flex items-center gap-3 overflow-hidden rounded-xl border py-2.5 pl-3 pr-3.5 transition-colors ${
                    working ? 'border-brand/30 bg-brand/[0.06]' : done ? 'border-emerald-500/25 bg-emerald-500/[0.05]' : 'border-line bg-bg/50'
                  }`}
                >
                  {/* status dot on timeline */}
                  <span className={`absolute -left-[9px] top-1/2 z-10 h-[7px] w-[7px] -translate-y-1/2 rounded-full border-2 ${
                    done ? 'border-emerald-500 bg-emerald-500' : working ? 'animate-pulse border-brand bg-brand' : 'border-line bg-card'
                  }`} />
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg"
                    style={{ background: `${a.accent}1f`, color: done ? '#10B981' : a.accent }}>
                    <Icon size={16} />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="flex items-center gap-1.5 text-xs font-bold text-navy">
                      {a.name} Agent
                      {done && <Check size={11} className="text-emerald-500" strokeWidth={3.5} />}
                    </span>
                    <span className="block truncate text-[10px] text-navy/50">{a.status}</span>
                  </span>
                  {working && (
                    <motion.span
                      className="absolute bottom-0 left-0 h-[2px] w-full overflow-hidden"
                      aria-hidden
                    >
                      <motion.span
                        className="absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-brand to-transparent"
                        animate={{ x: ['-120%', '320%'] }}
                        transition={{ repeat: Infinity, duration: 1.6, ease: 'easeInOut' }}
                      />
                    </motion.span>
                  )}
                </motion.div>
              )
            })}
          </div>

          {/* Supervisor — orchestrator card */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.35, duration: 0.5, ease: EASE }}
            className="flex items-center justify-between rounded-xl border border-brand/30 bg-gradient-to-r from-brand/[0.08] to-orchid/[0.08] px-4 py-3"
          >
            <div className="flex items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-brand/15 text-brand">
                <Sparkles size={16} />
              </span>
              <div>
                <p className="text-xs font-bold text-navy">Supervisor Agent</p>
                <p className="flex items-center gap-1 text-[10px] text-navy/50">
                  <span className="h-1 w-1 animate-pulse rounded-full bg-brand" /> Finalizing details…
                </p>
              </div>
            </div>
            <div className="flex h-7 items-end gap-[3px]">
              {[0, 1, 2, 3, 4].map((i) => (
                <motion.span
                  key={i}
                  className="w-[3px] rounded-full bg-brand"
                  animate={{ height: ['30%', '100%', '45%', '85%', '30%'] }}
                  transition={{ repeat: Infinity, duration: 1.1, delay: i * 0.14, ease: 'easeInOut' }}
                />
              ))}
            </div>
          </motion.div>

          {/* Suggested day card */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.45, duration: 0.5, ease: EASE }}
            className="flex items-center gap-3 rounded-xl border border-line bg-card p-3 shadow-sm"
          >
            <div className="min-w-0 flex-1">
              <p className="text-[9px] font-bold uppercase tracking-[0.18em] text-brand">Suggested Day {day + 1} · {dayCity.name.toUpperCase()}</p>
              <p className="mt-0.5 truncate text-xs font-semibold text-navy">{dayCity.desc}</p>
              {/* segmented day control */}
              <div className="mt-2 flex w-fit gap-0.5 rounded-full border border-line bg-bg/70 p-0.5">
                {CITIES.map((_, d) => (
                  <button
                    key={d}
                    onClick={() => setDay(d)}
                    className={`relative rounded-full px-2.5 py-1 text-[9px] font-bold transition-colors ${day === d ? 'text-white' : 'text-navy/50 hover:text-navy'}`}
                  >
                    {day === d && (
                      <motion.span layoutId="day-pill" className="absolute inset-0 rounded-full bg-gradient-to-r from-brand to-orchid" transition={SPRING} />
                    )}
                    <span className="relative">D{d + 1}</span>
                  </button>
                ))}
              </div>
            </div>
            <div className="group relative h-16 w-16 shrink-0 overflow-hidden rounded-xl border-2 border-line">
              <img src={u(dayCity.img)} alt={dayCity.name} loading="lazy" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110" />
            </div>
          </motion.div>
        </div>
      </div>
    </motion.section>
  )
}
