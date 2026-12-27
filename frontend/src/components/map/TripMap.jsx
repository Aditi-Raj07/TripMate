import { useCallback, useEffect, useRef, useState } from 'react'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'
import { motion, AnimatePresence } from 'framer-motion'
import {
  MapPin, LocateFixed, Navigation, Car, Footprints, Bike,
  Loader2, AlertCircle, X, ExternalLink, UtensilsCrossed,
  ShoppingBag, BedDouble, Landmark, ChevronRight,
} from 'lucide-react'
import { useTheme } from '../../context/ThemeContext'
import { getTripMapMarkers, getRoute, getNearbyPlaces } from '../../services/tripService'

const TILES = {
  light: {
    url: 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',
    attribution: '&copy; OpenStreetMap contributors',
  },
  dark: {
    url: 'https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png',
    attribution: '&copy; OpenStreetMap &copy; CARTO',
  },
}

const PROFILES = [
  { key: 'driving', label: 'Drive', icon: Car },
  { key: 'walking', label: 'Walk', icon: Footprints },
  { key: 'cycling', label: 'Cycle', icon: Bike },
]

const CATEGORY_ICON = {
  attraction: Landmark,
  food: UtensilsCrossed,
  shopping: ShoppingBag,
  hotel: BedDouble,
  transport: Navigation,
  other: MapPin,
}

function pinIcon(index, category) {
  const colors = {
    attraction: '#173F35',
    hotel: '#3A4442',
    restaurant: '#5B7A6B',
    transport: '#64748B',
    other: '#8AA396',
  }
  const c = colors[category] || colors.other
  return L.divIcon({
    className: 'tripmate-pin',
    html: `<div style="display:flex;align-items:center;justify-content:center;width:28px;height:28px;border-radius:50% 50% 50% 4px;transform:rotate(-45deg);background:${c};border:2px solid #fff;box-shadow:0 2px 6px rgba(0,0,0,.35)"><span style="transform:rotate(45deg);color:#fff;font-size:12px;font-weight:700;font-family:Inter,sans-serif">${index + 1}</span></div>`,
    iconSize: [28, 28],
    iconAnchor: [14, 26],
  })
}

function userIcon() {
  return L.divIcon({
    className: 'tripmate-user',
    html: `<div style="width:18px;height:18px;border-radius:50%;background:#3B82F6;border:3px solid #fff;box-shadow:0 0 0 6px rgba(59,130,246,.25),0 2px 6px rgba(0,0,0,.4)"></div>`,
    iconSize: [18, 18],
    iconAnchor: [9, 9],
  })
}

export default function TripMap({ itinerary, destination }) {
  const { isDark } = useTheme()
  const containerRef = useRef(null)
  const mapRef = useRef(null)
  const tileRef = useRef(null)
  const markersRef = useRef({})
  const routeLayerRef = useRef(null)
  const nearbyLayerRef = useRef(null)
  const userMarkerRef = useRef(null)
  const watchIdRef = useRef(null)

  const [phase, setPhase] = useState('loading') // loading | ready | error
  const [error, setError] = useState('')
  const [markers, setMarkers] = useState([])
  const [profile, setProfile] = useState('driving')
  const [routeInfo, setRouteInfo] = useState(null)
  const [selected, setSelected] = useState(null)
  const [nearby, setNearby] = useState([])
  const [nearbyLoading, setNearbyLoading] = useState(false)
  const [userPos, setUserPos] = useState(null)
  const [geoMsg, setGeoMsg] = useState('')

  // ---------- map init ----------
  useEffect(() => {
    if (!containerRef.current || mapRef.current) return
    const map = L.map(containerRef.current, {
      zoomControl: true,
      attributionControl: true,
    })
    tileRef.current = L.tileLayer(TILES.light.url, {
      attribution: TILES.light.attribution,
      maxZoom: 19,
    }).addTo(map)
    map.setView([20.5937, 78.9629], 5) // India overview
    mapRef.current = map
    setTimeout(() => map.invalidateSize(), 150)

    return () => {
      if (watchIdRef.current != null && navigator.geolocation) {
        navigator.geolocation.clearWatch(watchIdRef.current)
      }
      map.remove()
      mapRef.current = null
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  // ---------- theme tiles ----------
  useEffect(() => {
    const map = mapRef.current
    if (!map) return
    const t = TILES[isDark ? 'dark' : 'light']
    if (tileRef.current) map.removeLayer(tileRef.current)
    tileRef.current = L.tileLayer(t.url, { attribution: t.attribution, maxZoom: 19 }).addTo(map)
  }, [isDark])

  // ---------- load markers ----------
  useEffect(() => {
    let cancelled = false
    async function load() {
      try {
        setPhase('loading')
        const res = await getTripMapMarkers(itinerary, destination)
        if (cancelled) return
        if (!res.success || !res.markers?.length) {
          setError('No mappable locations were found in this itinerary.')
          setPhase('error')
          return
        }
        setMarkers(res.markers)
        setPhase('ready')
      } catch (e) {
        if (!cancelled) {
          setError(e.response?.data?.error || 'Could not build the trip map. Check that the backend is running.')
          setPhase('error')
        }
      }
    }
    load()
    return () => { cancelled = true }
  }, [itinerary, destination])

  // ---------- render markers + fit ----------
  useEffect(() => {
    const map = mapRef.current
    if (!map || !markers.length) return

    // clear old
    Object.values(markersRef.current).forEach((m) => map.removeLayer(m))
    markersRef.current = {}
    if (routeLayerRef.current) { map.removeLayer(routeLayerRef.current); routeLayerRef.current = null }
    if (nearbyLayerRef.current) { map.removeLayer(nearbyLayerRef.current); nearbyLayerRef.current = null }

    const bounds = []
    markers.forEach((m, i) => {
      const marker = L.marker([m.lat, m.lon], { icon: pinIcon(i, m.category) })
        .addTo(map)
        .bindPopup(`<b>${i + 1}. ${m.name}</b><br/><span style="font-size:12px">${m.note || m.display_name || ''}</span>`)
        .on('click', () => handleSelect(m))
      markersRef.current[m.name + i] = marker
      bounds.push([m.lat, m.lon])
    })

    if (bounds.length === 1) {
      map.setView(bounds[0], 13)
    } else {
      map.fitBounds(bounds, { padding: [40, 40], maxZoom: 13 })
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [markers])

  // ---------- route ----------
  const drawRoute = useCallback(async (coords, prof) => {
    const map = mapRef.current
    if (!map || coords.length < 2) return
    try {
      const res = await getRoute(coords, prof)
      if (!res.success) return
      if (routeLayerRef.current) map.removeLayer(routeLayerRef.current)
      const latlngs = res.geometry.map(([lon, lat]) => [lat, lon])
      routeLayerRef.current = L.polyline(latlngs, {
        color: isDark ? '#A5B9A9' : '#173F35',
        weight: 4,
        opacity: 0.75,
      }).addTo(map)
      setRouteInfo({ km: res.distance_km, min: res.duration_min })
    } catch {
      setRouteInfo(null)
    }
  }, [isDark])

  useEffect(() => {
    if (!markers.length) return
    drawRoute(markers.map((m) => [m.lon, m.lat]), profile)
  }, [markers, profile, drawRoute])

  // ---------- selection + nearby ----------
  const handleSelect = useCallback(async (m) => {
    setSelected(m)
    setNearby([])
    setNearbyLoading(true)
    try {
      const res = await getNearbyPlaces(m.lat, m.lon, 1500)
      if (res.success) {
        // exclude the selected place itself
        setNearby(res.places.filter((p) => p.name !== m.name).slice(0, 30))
      }
    } catch {
      setNearby([])
    } finally {
      setNearbyLoading(false)
    }
  }, [])

  // nearby markers on map
  useEffect(() => {
    const map = mapRef.current
    if (!map) return
    if (nearbyLayerRef.current) { map.removeLayer(nearbyLayerRef.current); nearbyLayerRef.current = null }
    if (!nearby.length) return
    const group = L.layerGroup()
    nearby.forEach((p) => {
      L.circleMarker([p.lat, p.lon], {
        radius: 5,
        color: '#fff',
        weight: 1,
        fillColor: '#64748B',
        fillOpacity: 0.8,
      })
        .bindPopup(`<b>${p.name}</b><br/><span style="font-size:11px">${p.category}${p.subtype ? ' · ' + p.subtype : ''}</span>`)
        .addTo(group)
    })
    group.addTo(map)
    nearbyLayerRef.current = group
  }, [nearby])

  // ---------- live location ----------
  const locate = useCallback(() => {
    if (!navigator.geolocation) {
      setGeoMsg('Geolocation is not supported by this browser.')
      return
    }
    setGeoMsg('')
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const ll = [pos.coords.latitude, pos.coords.longitude]
        setUserPos(ll)
        if (userMarkerRef.current) mapRef.current?.removeLayer(userMarkerRef.current)
        userMarkerRef.current = L.marker(ll, { icon: userIcon(), zIndexOffset: 1000 })
          .addTo(mapRef.current)
          .bindPopup('Your location')
        mapRef.current?.setView(ll, Math.max(mapRef.current.getZoom(), 12))
        // keep watching for movement while the map is open
        if (watchIdRef.current == null) {
          watchIdRef.current = navigator.geolocation.watchPosition(
            (p) => {
              const nll = [p.coords.latitude, p.coords.longitude]
              setUserPos(nll)
              if (userMarkerRef.current) {
                userMarkerRef.current.setLatLng(nll)
              } else if (mapRef.current) {
                userMarkerRef.current = L.marker(nll, { icon: userIcon(), zIndexOffset: 1000 }).addTo(mapRef.current)
              }
            },
            () => {},
            { enableHighAccuracy: true, maximumAge: 10000 },
          )
        }
      },
      (err) => {
        const msgs = {
          1: 'Location permission denied. Enable it in your browser settings to use live tracking.',
          2: 'Location unavailable — check that GPS/location services are on.',
          3: 'Location request timed out. Try again.',
        }
        setGeoMsg(msgs[err.code] || 'Could not get your location.')
      },
      { enableHighAccuracy: true, timeout: 10000, maximumAge: 60000 },
    )
  }, [])

  const googleNavUrl = selected
    ? `https://www.google.com/maps/dir/?api=1&destination=${selected.lat},${selected.lon}`
    : null

  return (
    <div className="relative overflow-hidden rounded-2xl border border-line bg-bg" style={{ minHeight: 480 }}>
      {/* Map canvas */}
      <div ref={containerRef} className="absolute inset-0 z-0" />

      {/* Loading / error overlays */}
      <AnimatePresence>
        {phase === 'loading' && (
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-3 bg-bg/80 backdrop-blur-sm"
          >
            <Loader2 size={28} className="animate-spin text-teal" />
            <p className="text-sm text-navy/60">Extracting places & building your map…</p>
          </motion.div>
        )}
        {phase === 'error' && (
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-3 bg-bg/90 p-6 text-center"
          >
            <AlertCircle size={30} className="text-red-500" />
            <p className="max-w-sm text-sm text-navy/70">{error}</p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Top controls */}
      {phase === 'ready' && (
        <>
          <div className="absolute left-3 top-3 z-[500] flex flex-col gap-2">
            <button
              onClick={locate}
              className="flex items-center gap-1.5 rounded-xl border border-line bg-card px-3 py-2 text-xs font-semibold text-navy shadow-md transition-colors hover:bg-sand"
              title="Show my location"
            >
              <LocateFixed size={14} className="text-teal" /> Locate me
            </button>
            {geoMsg && (
              <div className="max-w-[220px] rounded-xl border border-line bg-card px-3 py-2 text-[11px] leading-snug text-navy/70 shadow-md">
                {geoMsg}
              </div>
            )}
          </div>

          <div className="absolute right-3 top-3 z-[500] flex flex-col items-end gap-2">
            {routeInfo && (
              <div className="rounded-xl border border-line bg-card px-3 py-1.5 text-[11px] font-semibold text-navy shadow-md">
                {routeInfo.km} km · ~{routeInfo.min} min
              </div>
            )}
            <div className="flex overflow-hidden rounded-xl border border-line bg-card shadow-md">
              {PROFILES.map((p) => {
                const Icon = p.icon
                const on = profile === p.key
                return (
                  <button
                    key={p.key}
                    onClick={() => setProfile(p.key)}
                    title={p.label}
                    className={`flex items-center gap-1 px-2.5 py-2 text-[11px] font-semibold transition-colors ${
                      on ? 'bg-teal text-bg' : 'text-navy/60 hover:bg-sand hover:text-navy'
                    }`}
                  >
                    <Icon size={13} /> {p.label}
                  </button>
                )
              })}
            </div>
          </div>
        </>
      )}

      {/* Selected place panel */}
      <AnimatePresence>
        {selected && phase === 'ready' && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 16 }}
            className="absolute bottom-3 left-3 right-3 z-[500] max-h-[46%] overflow-hidden rounded-2xl border border-line bg-card shadow-xl sm:right-auto sm:w-[340px]"
          >
            <div className="flex items-start justify-between gap-2 border-b border-line p-4">
              <div className="min-w-0">
                <p className="truncate text-sm font-bold text-navy">{selected.name}</p>
                <p className="mt-0.5 text-[11px] text-navy/50">
                  {selected.category}{selected.day ? ` · Day ${selected.day}` : ''}
                </p>
                {selected.note && <p className="mt-1 line-clamp-2 text-xs text-navy/60">{selected.note}</p>}
              </div>
              <button onClick={() => setSelected(null)} className="rounded-lg p-1 text-navy/40 hover:bg-sand hover:text-navy" aria-label="Close">
                <X size={16} />
              </button>
            </div>

            <div className="max-h-44 overflow-y-auto p-3 dark-scroll">
              <p className="mb-2 text-[10px] font-bold uppercase tracking-wider text-navy/40">
                Nearby places {nearbyLoading ? '· loading…' : `· ${nearby.length}`}
              </p>
              {nearby.length === 0 && !nearbyLoading && (
                <p className="text-xs text-navy/45">No nearby places found.</p>
              )}
              <ul className="space-y-1">
                {nearby.map((p, i) => {
                  const Icon = CATEGORY_ICON[p.category] || MapPin
                  return (
                    <li key={i}>
                      <button
                        onClick={() => mapRef.current?.setView([p.lat, p.lon], 16)}
                        className="flex w-full items-center gap-2.5 rounded-lg px-2 py-1.5 text-left transition-colors hover:bg-sand"
                      >
                        <Icon size={14} className="shrink-0 text-teal" />
                        <span className="min-w-0 flex-1">
                          <span className="block truncate text-xs font-medium text-navy">{p.name}</span>
                          <span className="block text-[10px] capitalize text-navy/40">{p.category}{p.subtype ? ` · ${p.subtype}` : ''}</span>
                        </span>
                        <ChevronRight size={13} className="shrink-0 text-navy/25" />
                      </button>
                    </li>
                  )
                })}
              </ul>
            </div>

            {googleNavUrl && (
              <a
                href={googleNavUrl}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-center gap-2 border-t border-line bg-bg/60 px-4 py-2.5 text-xs font-semibold text-teal transition-colors hover:bg-sand"
              >
                <Navigation size={13} /> Navigate in Google Maps <ExternalLink size={11} />
              </a>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
