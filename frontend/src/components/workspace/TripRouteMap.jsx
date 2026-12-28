import { useEffect, useMemo, useRef, useState } from 'react'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'
import { Plane } from 'lucide-react'

/* City lookup — name → [lat, lon]. Covers major Indian + international stops. */
const CITIES = {
  delhi: [28.61, 77.21], newdelhi: [28.61, 77.21], ndls: [28.61, 77.21],
  varanasi: [25.32, 83.0], patna: [25.6, 85.1], mumbai: [19.08, 72.88], bombay: [19.08, 72.88],
  jaipur: [26.9, 75.8], agra: [27.18, 78.0], goa: [15.5, 73.8], panaji: [15.5, 73.8],
  kochi: [9.93, 76.27], bangalore: [12.97, 77.59], bengaluru: [12.97, 77.59],
  hyderabad: [17.38, 78.49], chennai: [13.08, 80.27], madras: [13.08, 80.27],
  kolkata: [22.57, 88.36], calcutta: [22.57, 88.36], udaipur: [24.58, 73.72],
  jodhpur: [26.24, 73.02], amritsar: [31.63, 74.87], rishikesh: [30.09, 78.27],
  haridwar: [29.95, 78.16], manali: [32.24, 77.19], leh: [34.16, 77.58], ladakh: [34.16, 77.58],
  shimla: [31.1, 77.17], mussoorie: [30.46, 78.06], ooty: [11.41, 76.7],
  darjeeling: [27.04, 88.27], srinagar: [34.08, 74.8], gulmarg: [34.05, 74.38],
  pahalgam: [33.9, 75.32], jammu: [32.73, 74.86], pushkar: [26.49, 74.55],
  udaipur2: null, tokyo: [35.68, 139.69], kyoto: [35.01, 135.77], osaka: [34.69, 135.5],
  paris: [48.86, 2.35], london: [51.51, -0.13], rome: [41.9, 12.5], barcelona: [41.39, 2.17],
  dubai: [25.2, 55.27], singapore: [1.35, 103.82], bangkok: [13.76, 100.5],
  bali: [-8.34, 115.09], ubud: [-8.52, 115.26], maldives: [4.18, 73.51],
  newyork: [40.71, -74.0], nyc: [40.71, -74.0], 'san francisco': [37.77, -122.42],
  zurich: [47.38, 8.54], interlaken: [46.69, 7.86], geneva: [46.2, 6.14],
  sydney: [-33.87, 151.21], auckland: [-36.85, 174.76],
}

const NAME_RE = /\b([a-z]+(?:\s[a-z]+)?)\b/gi

export function extractRoute(text = '') {
  const found = []
  const seen = new Set()
  const re = new RegExp(NAME_RE.source, 'gi')
  let m
  while ((m = re.exec(text)) && found.length < 8) {
    const key = m[1].toLowerCase()
    const one = key.split(' ')[0]
    const coord = CITIES[key] || CITIES[one]
    if (coord && !seen.has(key)) {
      seen.add(key)
      found.push({ name: m[1].replace(/\b\w/g, (c) => c.toUpperCase()), lat: coord[0], lon: coord[1] })
    }
  }
  return found.length >= 2 ? found : null
}

const planeIcon = (color = '#6366F1') =>
  L.divIcon({
    className: '',
    html: `<div style="transform:rotate(45deg);width:18px;height:18px;background:${color};clip-path:polygon(50% 0,100% 50%,50% 100%,0 50%);box-shadow:0 0 10px ${color}"></div>`,
    iconSize: [18, 18], iconAnchor: [9, 9],
  })

export default function TripRouteMap({ text }) {
  const route = useMemo(() => extractRoute(text), [text])
  const ref = useRef(null)
  const mapRef = useRef(null)
  const layersRef = useRef({ segs: [], plane: null, markers: [] })
  const [active, setActive] = useState(0)

  // Reset animation when route changes
  useEffect(() => { setActive(0) }, [route])

  useEffect(() => {
    if (!ref.current || !route || mapRef.current) return
    const map = L.map(ref.current, { zoomControl: false, attributionControl: false })
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', { maxZoom: 18 }).addTo(map)
    mapRef.current = map
    const t = setTimeout(() => map.invalidateSize(), 150)
    return () => { clearTimeout(t); map.remove(); mapRef.current = null }
  }, [route])

  // Draw markers + segments, animate plane along segments
  useEffect(() => {
    const map = mapRef.current
    if (!map || !route) return
    const L_ = layersRef.current
    L_.segs.forEach((s) => s.remove()); L_.markers.forEach((m) => m.remove())
    if (L_.plane) { L_.plane.remove(); L_.plane = null }
    L_.segs = []; L_.markers = []

    const bounds = []
    route.forEach((c, i) => {
      bounds.push([c.lat, c.lon])
      const done = i < active
      const isActive = i === active
      const icon = L.divIcon({
        className: '',
        html: `<div style="display:flex;align-items:center;justify-content:center;min-width:${isActive ? 30 : 24}px;height:${isActive ? 30 : 24}px;padding:0 6px;border-radius:999px;background:${done ? '#10B981' : isActive ? 'linear-gradient(135deg,#6366F1,#8B5CF6)' : '#fff'};border:2px solid ${done ? '#10B981' : isActive ? '#6366F1' : '#CBD5E1'};color:${done || isActive ? '#fff' : '#334155'};font-size:10px;font-weight:800;font-family:Inter;box-shadow:0 3px 12px rgba(15,23,42,.25)">${i + 1}</div>`,
        iconSize: [isActive ? 34 : 26, isActive ? 30 : 24], iconAnchor: [isActive ? 17 : 13, isActive ? 15 : 12],
      })
      L_.markers.push(L.marker([c.lat, c.lon], { icon }).addTo(map))
    })
    // Segments up to current
    for (let i = 0; i < Math.min(active, route.length - 1); i++) {
      L_.segs.push(L.polyline([[route[i].lat, route[i].lon], [route[i + 1].lat, route[i + 1].lon]], { color: '#10B981', weight: 4, opacity: 0.9, dashArray: '1 0' }).addTo(map))
    }
    const a = route[active], b = route[active + 1]
    if (a && b) {
      const line = [[a.lat, a.lon], [b.lat, b.lon]]
      L_.segs.push(L.polyline(line, { color: '#6366F1', weight: 4, opacity: 0.9 }).addTo(map))
      // Animate plane along segment
      let raf
      const start = performance.now()
      const dur = 2600
      const step = (now) => {
        const t = Math.min(1, (now - start) / dur)
        const lat = line[0][0] + (line[1][0] - line[0][0]) * t
        const lon = line[0][1] + (line[1][1] - line[0][1]) * t
        if (!L_.plane) {
          L_.plane = L.marker([lat, lon], { icon: planeIcon(), interactive: false, zIndexOffset: 1000 }).addTo(map)
        } else L_.plane.setLatLng([lat, lon])
        if (t < 1) raf = requestAnimationFrame(step)
        else setActive((s) => Math.min(s + 1, route.length - 1))
      }
      raf = requestAnimationFrame(step)
      return () => cancelAnimationFrame(raf)
    }
    map.fitBounds(bounds, { padding: [36, 36] })
  }, [route, active])

  if (!route) return null
  return (
    <div className="overflow-hidden rounded-2xl border border-line">
      <div className="flex items-center justify-between border-b border-line bg-bg/60 px-4 py-2.5">
        <p className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-navy/50">
          <Plane size={12} className="text-teal" /> Live route · {route.map((c) => c.name).join(' → ')}
        </p>
        <span className="text-[10px] font-semibold text-navy/40">{Math.min(active + 1, route.length)}/{route.length} stops</span>
      </div>
      <div ref={ref} className="h-[300px] w-full" />
    </div>
  )
}
