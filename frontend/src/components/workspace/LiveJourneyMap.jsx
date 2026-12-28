import { useEffect, useRef, useState } from 'react'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'
import { Pause, Play, RotateCcw, Plane, MapPin } from 'lucide-react'

const BRAND = '#6366F1'
const DONE = '#10B981'
const FUTURE = '#94A3B8'
const N_PTS = 48

const pinIcon = (n, state) =>
  L.divIcon({
    className: '',
    html: `<div style="display:flex;align-items:center;justify-content:center;width:${state === 'active' ? 30 : 24}px;height:${state === 'active' ? 30 : 24}px;border-radius:50%;background:${state === 'done' ? DONE : state === 'active' ? 'linear-gradient(135deg,#6366F1,#8B5CF6)' : '#fff'};border:2px solid ${state === 'done' ? DONE : state === 'active' ? BRAND : '#CBD5E1'};color:${state === 'idle' ? '#334155' : '#fff'};font-size:10px;font-weight:800;font-family:Inter;box-shadow:${state === 'active' ? '0 0 16px rgba(99,102,241,.55)' : '0 3px 10px rgba(15,23,42,.2)'};transition:all .4s">${n}</div>`,
    iconSize: [30, 30], iconAnchor: [15, 15],
  })

const planeIcon = () =>
  L.divIcon({
    className: '',
    html: `<div class="tm-plane" style="width:26px;height:26px;transition:transform .1s linear"><svg viewBox="0 0 24 24" width="26" height="26" style="fill:#fff;filter:drop-shadow(0 0 6px rgba(99,102,241,.9)) drop-shadow(0 2px 4px rgba(0,0,0,.4))"><path d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z"/></svg></div>`,
    iconSize: [26, 26], iconAnchor: [13, 13],
  })

/* Sample a quadratic bezier (same curve the polyline is drawn from) */
function sampleSegment(a, b) {
  const mx = (a.lon + b.lon) / 2
  const my = (a.lat + b.lat) / 2 + Math.abs(b.lon - a.lon) * 0.12 + 1.2
  const pts = []
  for (let i = 0; i <= N_PTS; i++) {
    const t = i / N_PTS
    const u = 1 - t
    pts.push([
      u * u * a.lat + 2 * u * t * my + t * t * b.lat,
      u * u * a.lon + 2 * u * t * mx + t * t * b.lon,
    ])
  }
  return pts
}

/* true initial bearing in degrees, 0 = north */
function getBearing(lat1, lng1, lat2, lng2) {
  const toRad = (d) => (d * Math.PI) / 180
  const dLng = toRad(lng2 - lng1)
  const y = Math.sin(dLng) * Math.cos(toRad(lat2))
  const x = Math.cos(toRad(lat1)) * Math.sin(toRad(lat2)) - Math.sin(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.cos(dLng)
  return (Math.atan2(y, x) * 180) / Math.PI
}

export default function LiveJourneyMap({ stops = [], waiting = false, focusIdx = -1, onProgress }) {
  const ref = useRef(null)
  const mapRef = useRef(null)
  const layers = useRef({ segs: [], pins: [], plane: null })
  const anim = useRef({ seg: 0, t: 0, last: null })
  const [segUI, setSegUI] = useState(0)
  const [doneUI, setDoneUI] = useState(false)
  const [playing, setPlaying] = useState(true)
  const [speed, setSpeed] = useState(1)
  const rafRef = useRef(null)
  const pathsRef = useRef([])
  const segRef = useRef(0)
  const doneRef = useRef(false)

  const n = stops.length
  const totalSegs = Math.max(0, n - 1)

  // init map once
  useEffect(() => {
    if (!ref.current || mapRef.current) return
    const map = L.map(ref.current, { zoomControl: true, attributionControl: true })
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 18,
      attribution: '&copy; OpenStreetMap contributors',
    }).addTo(map)
    map.setView([22.5, 80.5], 5)
    mapRef.current = map
    const t = setTimeout(() => map.invalidateSize(), 150)
    return () => { clearTimeout(t); map.remove(); mapRef.current = null }
  }, [])

  // reset when stops change
  useEffect(() => {
    anim.current = { seg: 0, t: 0, last: null }
    segRef.current = 0; doneRef.current = false
    setSegUI(0); setDoneUI(false); setPlaying(true)
  }, [stops])

  // precompute sampled paths whenever stops change — the ONLY route geometry
  useEffect(() => {
    pathsRef.current = []
    for (let i = 0; i < totalSegs; i++) pathsRef.current.push(sampleSegment(stops[i], stops[i + 1]))
  }, [stops, totalSegs])

  // zoom into each leg as it starts — departure → arrival framing
  useEffect(() => {
    const map = mapRef.current
    if (!map || !n || doneUI) return
    const a = stops[segUI], b = stops[Math.min(segUI + 1, n - 1)]
    if (a && b) map.flyToBounds([[a.lat, a.lon], [b.lat, b.lon]], { padding: [90, 90], duration: 1.4 })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [segUI, stops])

  // fit bounds on completion / first load
  useEffect(() => {
    const map = mapRef.current
    if (!map || !n) return
    if (doneUI || n === 1) map.flyToBounds(stops.map((s) => [s.lat, s.lon]), { padding: [50, 50], duration: 1.2 })
    else if (n >= 2 && segUI === 0) map.flyToBounds(stops.slice(0, Math.min(n, 3)).map((s) => [s.lat, s.lon]), { padding: [60, 60], duration: 1 })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [stops, doneUI])

  // draw pins + polylines through the SAME sampled points the plane follows
  useEffect(() => {
    const map = mapRef.current
    if (!map) return
    const Lr = layers.current
    Lr.segs.forEach((l) => l.remove()); Lr.pins.forEach((p) => p.remove())
    if (Lr.plane) { Lr.plane.remove(); Lr.plane = null }
    Lr.segs = []; Lr.pins = []
    if (!n) return

    pathsRef.current.forEach((pts, i) => {
      const state = i < segRef.current ? 'done' : i === segRef.current && !doneRef.current ? 'active' : 'future'
      const color = state === 'done' ? DONE : state === 'active' ? BRAND : FUTURE
      Lr.segs.push(L.polyline(pts, {
        color, weight: state === 'future' ? 2.5 : 4,
        opacity: state === 'future' ? 0.45 : 0.95,
        dashArray: state === 'future' ? '6 8' : null,
      }).addTo(map))
    })

    stops.forEach((s, i) => {
      const state = i < segRef.current || doneRef.current ? 'done' : i === segRef.current ? 'active' : 'idle'
      const m = L.marker([s.lat, s.lon], { icon: pinIcon(i + 1, state) })
        .bindPopup(`<div style="font-family:Inter,sans-serif;min-width:120px"><b style="font-size:12px">${s.name || `Stop ${i + 1}`}</b><br><span style="font-size:10px;color:#64748B;text-transform:capitalize">${s.category || 'itinerary stop'}</span></div>`)
        .addTo(map)
      Lr.pins.push(m)
    })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [stops, segUI, doneUI])

  // single controlled animation loop — progress is a fraction, immune to speed changes
  useEffect(() => {
    if (!playing || doneRef.current || segRef.current >= totalSegs || !n) {
      if (rafRef.current) cancelAnimationFrame(rafRef.current)
      return
    }
    const map = mapRef.current
    const BASE_MS = 3200
    const st = anim.current

    const frame = (now) => {
      if (st.last === null) st.last = now
      const dt = now - st.last
      st.last = now
      st.t += (dt / BASE_MS) * speed

      // advance through segments strictly in order
      while (st.t >= 1 && segRef.current < totalSegs) {
        st.t -= 1
        segRef.current += 1
        setSegUI(segRef.current)
        onProgress?.(segRef.current)
      }
      if (segRef.current >= totalSegs) {
        doneRef.current = true
        setDoneUI(true)
        onProgress?.(totalSegs)
        return
      }

      const pts = pathsRef.current[segRef.current]
      const f = st.t * (pts.length - 1)
      const i0 = Math.min(Math.floor(f), pts.length - 2)
      const fr = f - i0
      const lat = pts[i0][0] + (pts[i0 + 1][0] - pts[i0][0]) * fr
      const lon = pts[i0][1] + (pts[i0 + 1][1] - pts[i0][1]) * fr
      const pos = [lat, lon]

      if (!layers.current.plane) {
        layers.current.plane = L.marker(pos, { icon: planeIcon(), interactive: false, zIndexOffset: 1000 }).addTo(map)
      } else layers.current.plane.setLatLng(pos)

      // exact geographic bearing → CSS rotation (icon nose points north at 0°)
      const j = Math.min(i0 + 1, pts.length - 1)
      const el = document.querySelector('.tm-plane')
      if (el) {
        const deg = getBearing(pts[i0][0], pts[i0][1], pts[j][0], pts[j][1])
        el.style.transform = `rotate(${deg}deg)`
      }

      map.panTo(pos, { animate: false })
      rafRef.current = requestAnimationFrame(frame)
    }
    rafRef.current = requestAnimationFrame(frame)
    return () => { if (rafRef.current) cancelAnimationFrame(rafRef.current) }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [playing, speed, stops, totalSegs])

  // external focus request (chat → map)
  useEffect(() => {
    const map = mapRef.current
    if (!map || focusIdx < 0 || !stops[focusIdx]) return
    const s = stops[focusIdx]
    map.flyTo([s.lat, s.lon], 13, { duration: 0.9 })
    setTimeout(() => layers.current.pins[focusIdx]?.openPopup(), 950)
  }, [focusIdx, stops])

  const replay = () => {
    anim.current = { seg: 0, t: 0, last: null }
    segRef.current = 0; doneRef.current = false
    setSegUI(0); setDoneUI(false); setPlaying(true)
  }
  const toggle = () => setPlaying((p) => !p) // progress kept in anim.current — no jump

  return (
    <div className="relative h-full min-h-[420px] w-full overflow-hidden rounded-2xl border border-line bg-bg">
      <div ref={ref} className="absolute inset-0" />

      {waiting && !n && (
        <div className="pointer-events-none absolute inset-0 z-[500] flex items-center justify-center">
          <div className="flex items-center gap-2.5 rounded-full border border-line bg-card/90 px-5 py-2.5 text-xs font-semibold text-navy/60 shadow-lg backdrop-blur">
            <MapPin size={13} className="animate-pulse text-brand" />
            Waiting for your AI agents to plan the journey…
          </div>
        </div>
      )}

      {n > 1 && (
        <div className="absolute bottom-4 left-4 z-[500] flex items-center gap-1.5 rounded-full border border-line bg-card/90 px-2 py-1.5 shadow-lg backdrop-blur">
          <button onClick={toggle} aria-label={playing ? 'Pause' : 'Resume'} className="flex h-8 w-8 items-center justify-center rounded-full text-navy/70 transition-colors hover:bg-navy/[0.06]">
            {playing ? <Pause size={14} /> : <Play size={14} />}
          </button>
          <button onClick={replay} aria-label="Replay journey" className="flex h-8 w-8 items-center justify-center rounded-full text-navy/70 transition-colors hover:bg-navy/[0.06]">
            <RotateCcw size={14} />
          </button>
          <span className="mx-1 h-4 w-px bg-line" />
          {[0.5, 1, 2].map((s) => (
            <button key={s} onClick={() => setSpeed(s)} className={`rounded-full px-2 py-1 text-[10px] font-bold transition-colors ${speed === s ? 'bg-brand text-white' : 'text-navy/50 hover:bg-navy/[0.06]'}`}>
              {s}×
            </button>
          ))}
        </div>
      )}

      {n > 1 && (
        <div className="absolute right-4 top-4 z-[500] rounded-xl border border-line bg-card/90 px-3.5 py-2 text-[10px] font-bold uppercase tracking-wider text-navy/55 shadow-lg backdrop-blur">
          <span className="flex items-center gap-1.5"><Plane size={10} className="text-brand" />
            {doneUI ? 'Journey complete' : `Leg ${Math.min(segRef.current + 1, totalSegs)}/${totalSegs}`}
          </span>
        </div>
      )}
    </div>
  )
}
