import { api } from './api'

/**
 * TripMate backend currently exposes a single planning endpoint:
 *   POST /api/travel  { message, thread_id? }
 *   -> { success, thread_id, answer, flight_results, hotel_results,
 *        weather_results, itinerary, llm_calls }
 *   GET  /health
 *
 * There is NO authentication or trip-storage API yet, so auth and
 * saved trips are handled locally (localStorage) until backend
 * endpoints are added.
 */

export async function planTrip(message, threadId = null) {
  const { data } = await api.post('/api/travel', {
    message,
    thread_id: threadId || null,
  })
  return data
}

export async function getHealth() {
  const { data } = await api.get('/health')
  return data
}

// ------------------------------------------------------------------
// Live map / geo services (Nominatim + OSRM + Overpass via backend)
// ------------------------------------------------------------------

export async function getTripMapMarkers(itinerary, destination = '') {
  const { data } = await api.post('/api/map/trip', {
    itinerary,
    destination,
  })
  return data
}

export async function getRoute(coordinates, profile = 'driving') {
  const { data } = await api.post('/api/map/route', { coordinates, profile })
  return data
}

export async function getNearbyPlaces(lat, lon, radius = 1500) {
  const { data } = await api.get('/api/map/nearby', {
    params: { lat, lon, radius },
  })
  return data
}

// ------------------------------------------------------------------
// Local trip persistence
// TODO(backend): replace with /api/trips endpoints when available.
// LangGraph already checkpoints conversation threads server-side via
// PostgresSaver, but there is no REST API to list/retrieve them yet.
// ------------------------------------------------------------------

const TRIPS_KEY = 'tripmate_trips'
const RESULTS_KEY = 'tripmate_results'

function readJSON(key, fallback) {
  try {
    return JSON.parse(localStorage.getItem(key)) ?? fallback
  } catch {
    return fallback
  }
}

export function getTrips() {
  return readJSON(TRIPS_KEY, [])
}

export function getTrip(id) {
  return getTrips().find((t) => t.id === id || t.threadId === id) || null
}

export function saveTrip(trip) {
  const trips = getTrips().filter((t) => t.id !== trip.id && t.threadId !== trip.threadId)
  trips.unshift(trip)
  localStorage.setItem(TRIPS_KEY, JSON.stringify(trips))
  return trip
}

export function deleteTrip(id) {
  localStorage.setItem(
    TRIPS_KEY,
    JSON.stringify(getTrips().filter((t) => t.id !== id && t.threadId !== id)),
  )
}

export function saveResult(threadId, result) {
  const all = readJSON(RESULTS_KEY, {})
  all[threadId] = { ...result, savedAt: new Date().toISOString() }
  localStorage.setItem(RESULTS_KEY, JSON.stringify(all))
}

export function getResult(threadId) {
  return readJSON(RESULTS_KEY, {})[threadId] || null
}

export function getAllResults() {
  return readJSON(RESULTS_KEY, {})
}
