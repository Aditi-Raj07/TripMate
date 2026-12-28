import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'
import {
  Plane, BedDouble, UtensilsCrossed, Camera, Wallet, Sparkles,
  Check, ArrowRight, MessageSquare, Route as RouteIcon,
} from 'lucide-react'

const EASE = [0.22, 1, 0.36, 1]
const inView = { initial: { opacity: 0, y: 26 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, margin: '-60px' }, transition: { duration: 0.7, ease: EASE } }

/* Demo route — Srinagar → Gulmarg → Pahalgam → Sonamarg → Delhi */
const ROUTE = [
  { name: 'Delhi', lat: 28.61, lon: 77.21, tag: 'Departure', img: 'photo-1477959858617-67f85cf4f1df', rating: 4.6, temp: '31°C' },
  { name: 'Srinagar', lat: 34.08, lon: 74.8, tag: 'Dal Lake stay', img: 'photo-1605540436563-5bca919ae766', rating: 4.8, temp: '18°C' },
  { name: 'Gulmarg', lat: 34.05, lon: 74.38, tag: 'Gondola & snow', img: 'photo-1605540436563-5bca919ae766', rating: 4.9, temp: '12°C' },
  { name: 'Pahalgam', lat: 33.9, lon: 75.32, tag: 'Betaab Valley', img: 'photo-1605540436563-5bca919ae766', rating: 4.7, temp: '20°C' },
  { name: 'Sonamarg', lat: 34.3, lon: 75.28, tag: 'Thajiwas glacier', img: 'photo-1605540436563-5bca919ae766', rating: 4.6, temp: '15°C' },
]

const UNSPLASH = (id, w = 400) => `https://images.unsplash.com/${id}?q=70&w=${w}&auto=format&fit=crop`

function LeafletPanel() {
  const ref = useRef(null)
  const mapRef = useRef(null)

  useEffect(() => {
    if (!ref.current || mapRef.current) return
    const map = L.map(ref.current, { zoomControl: true, attributionControl: false })
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', { maxZoom: 18 }).addTo(map)
    const group = L.layerGroup().addTo(map)
    const latlngs = ROUTE.map((c) => [c.lat, c.lon])
    L.polyline(latlngs, { color: '#6366F1', weight: 4, opacity: 0.85 }).addTo(group)
    ROUTE.forEach((c, i) => {
      const icon = L.divIcon({
        className: '',
        html: `<div style="display:flex;align-items:center;justify-content:center;width:26px;height:26px;border-radius:50%;background:linear-gradient(135deg,#6366F1,#8B5CF6);border:2px solid #fff;box-shadow:0 4px 14px rgba(99,102,241,.5);color:#fff;font-size:11px;font-weight:700;font-family:Inter">${i + 1}</div>`,
        iconSize: [26, 26], iconAnchor: [13, 13],
      })
      L.marker([c.lat, c.lon], { icon })
        .bindPopup(
          `<div style="min-width:170px;font-family:Inter,sans-serif">
            <img src="${UNSPLASH(c.img, 340)}" style="width:100%;height:84px;object-fit:cover;border-radius:10px;margin-bottom:8px"/>
            <b style="font-size:13px">${c.name}</b> <span style="font-size:10px;color:#64748B">· ${c.tag}</span><br/>
            <span style="font-size:11px;color:#64748B">★ ${c.rating} · ${c.temp}</span><br/>
            <a href="/plan-trip" style="display:inline-block;margin-top:6px;font-size:11px;font-weight:700;color:#4F46E5">View Details →</a>
          </div>`
        )
        .addTo(group)
    })
    map.fitBounds(latlngs, { padding: [30, 30] })
    mapRef.current = map
    const t = setTimeout(() => map.invalidateSize(), 200)
    return () => { clearTimeout(t); map.remove(); mapRef.current = null }
  }, [])

  return <div ref={ref} className="h-full w-full rounded-2xl" />
}

const DAY_BLOCKS = {
  1: [
    { icon: Plane, label: 'Flight', time: '06:20', title: 'DEL → SXR', sub: 'Air India · 1h 20m', color: 'from-brand to-[#4F6BF5]' },
    { icon: BedDouble, label: 'Stay', time: '10:00', title: 'Houseboat, Dal Lake', sub: 'Deluxe shikara-view room', color: 'from-orchid to-[#7C5CF0]' },
    { icon: Camera, label: 'Activity', time: '17:30', title: 'Dal Lake sunset', sub: 'Shikara ride + floating market', color: 'from-sky-500 to-cyan-400' },
  ],
  2: [
    { icon: Camera, label: 'Activity', time: '08:00', title: 'Mughal Gardens', sub: 'Nishat + Shalimar Bagh', color: 'from-emerald-500 to-teal-400' },
    { icon: UtensilsCrossed, label: 'Dining', time: '13:00', title: 'Wazwan thali', sub: 'Ah-doos & Khan Sahib', color: 'from-amber-500 to-orange-400' },
    { icon: Plane, label: 'Transfer', time: '16:00', title: 'Drive to Gulmarg', sub: '130 km · scenic highway', color: 'from-brand to-orchid' },
  ],
}
const fallbackBlocks = DAY_BLOCKS[2]

export default function RouteSection({ destination }) {
  const [day, setDay] = useState(1)
  const [budget, setBudget] = useState(85000)
  const [chat, setChat] = useState('Agents suggest swapping Day 3 houseboat for a premium resort — saves ₹4,200.')
  const blocks = DAY_BLOCKS[day] || DAY_BLOCKS[1].map((b, i) => ({ ...b, title: `${b.title} · Day ${day}`, sub: `Optimized for day ${day}` }))
  const savings = Math.max(0, Math.round((120000 - budget) / 1000))

  return (
    <motion.section {...inView} className="overflow-hidden rounded-[28px] border border-navy/[0.08] bg-card shadow-sm">
      <div className="border-b border-navy/[0.07] p-6 pb-4 md:p-8 md:pb-5">
        <p className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.2em] text-brand">
          <RouteIcon size={11} /> Live Route & Itinerary Preview
        </p>
        <h3 className="mt-1 font-heading text-2xl font-bold text-navy">{destination?.name ?? 'Kashmir'} Explorer</h3>
      </div>

      <div className="grid lg:grid-cols-2">
        {/* LEFT — itinerary builder */}
        <div className="border-b border-navy/[0.07] p-6 md:p-8 lg:border-b-0 lg:border-r">
          {/* Day tabs */}
          <div className="flex gap-1.5 overflow-x-auto pb-1">
            {Array.from({ length: 7 }, (_, i) => i + 1).map((d) => (
              <button
                key={d}
                onClick={() => setDay(d)}
                className={`relative shrink-0 rounded-full px-4 py-1.5 text-xs font-bold transition-colors ${day === d ? 'text-white' : 'bg-navy/[0.06] text-navy/55 hover:text-brand'}`}
              >
                {day === d && <motion.span layoutId="day-pill" className="absolute inset-0 rounded-full bg-gradient-to-r from-brand to-orchid" transition={{ type: 'spring', damping: 30, stiffness: 400 }} />}
                <span className="relative">Day {d}</span>
              </button>
            ))}
          </div>

          {/* Blocks */}
          <AnimatePresence mode="wait">
            <motion.div
              key={day}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.35, ease: EASE }}
              className="mt-5 space-y-3"
            >
              {blocks.map((b, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.08, duration: 0.45, ease: EASE }}
                  className="flex items-center gap-4 rounded-2xl border border-navy/[0.07] bg-bg/70 p-4"
                >
                  <span className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br ${b.color} text-white shadow-md`}>
                    <b.icon size={18} />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-navy/40">{b.label} · {b.time}</p>
                    <p className="truncate text-sm font-bold text-navy">{b.title}</p>
                    <p className="truncate text-xs text-navy/50">{b.sub}</p>
                  </div>
                  <Check size={15} className="shrink-0 text-emerald-500" />
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>

          {/* Budget slider */}
          <div className="mt-6 rounded-2xl border border-navy/[0.07] bg-bg/70 p-4">
            <div className="flex items-center justify-between">
              <p className="flex items-center gap-1.5 text-xs font-bold text-navy"><Wallet size={13} className="text-brand" /> Trip budget</p>
              <p className="font-heading text-lg font-bold text-navy">₹{budget.toLocaleString('en-IN')}</p>
            </div>
            <input
              type="range" min={40000} max={200000} step={5000} value={budget}
              onChange={(e) => setBudget(+e.target.value)}
              aria-label="Trip budget"
              className="mt-3 w-full accent-[#6366F1]"
            />
            <div className="mt-2 flex items-center justify-between text-[10px] font-semibold text-navy/45">
              <span>₹40k</span>
              <motion.span
                key={savings}
                initial={{ scale: 1.15 }}
                animate={{ scale: 1 }}
                className="rounded-full bg-emerald-500/10 px-2.5 py-1 font-bold text-emerald-600"
              >
                AI savings ~₹{savings}k vs avg
              </motion.span>
              <span>₹2L</span>
            </div>
          </div>

          {/* AI chat bubble */}
          <div className="mt-4 rounded-2xl border border-brand/20 bg-gradient-to-br from-brand/[0.07] to-orchid/[0.07] p-4">
            <p className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.16em] text-brand">
              <MessageSquare size={11} /> Live AI Agent
            </p>
            <AnimatePresence mode="wait">
              <motion.p key={chat} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="mt-2 text-sm leading-relaxed text-navy/80">
                {chat}
              </motion.p>
            </AnimatePresence>
            <div className="mt-3 flex flex-wrap gap-2">
              {[['Accept Swap', 'Swapped! Resort confirmed · ₹4,200 saved.'], ['Keep Original', 'Kept houseboat — agents will re-check fares.'], ['Ask for alternative', 'Here are 3 more options near Gulmarg…']].map(([label, reply]) => (
                <button
                  key={label}
                  onClick={() => setChat(reply)}
                  className="rounded-full border border-brand/25 bg-white/70 px-3.5 py-1.5 text-[11px] font-bold text-brand transition-all hover:bg-brand hover:text-white"
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          <Link
            to="/agent-workspace"
            className="group mt-5 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-brand to-orchid px-6 py-3 text-sm font-bold text-white shadow-lg shadow-brand/30 transition-all hover:brightness-110"
          >
            Open Agent Workspace <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        {/* RIGHT — leaflet map */}
        <div className="relative min-h-[380px] bg-slate-100 p-4 dark:bg-[#0B0F19]">
          <LeafletPanel />
          <div className="pointer-events-none absolute bottom-7 left-7 z-[500] rounded-xl border border-white/20 bg-[#0B0F19]/85 px-3.5 py-2 text-[11px] font-semibold text-white backdrop-blur">
            <Sparkles size={11} className="mr-1 inline text-[#A5B4FC]" />
            {ROUTE.length} stops · optimized by agents
          </div>
        </div>
      </div>
    </motion.section>
  )
}
