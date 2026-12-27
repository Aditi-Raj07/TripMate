/**
 * Frontend-only auth service.
 *
 * TODO(backend): replace with real endpoints, e.g.
 *   POST /api/auth/signup  { name, email, password }
 *   POST /api/auth/login   { email, password }
 *   GET  /api/auth/me      (Bearer token)
 *   POST /api/auth/logout
 *
 * Until those exist, credentials are validated client-side and the
 * user profile is persisted in localStorage. Passwords are NEVER
 * sent anywhere.
 */

const USERS_KEY = 'tripmate_users'
const SESSION_KEY = 'tripmate_session'

function readJSON(key, fallback) {
  try {
    return JSON.parse(localStorage.getItem(key)) ?? fallback
  } catch {
    return fallback
  }
}

function writeJSON(key, value) {
  localStorage.setItem(key, JSON.stringify(value))
}

export function getStoredUser() {
  return readJSON(SESSION_KEY, null)
}

export function signup({ name, email, password }) {
  const users = readJSON(USERS_KEY, [])
  const normalized = email.trim().toLowerCase()

  if (users.some((u) => u.email === normalized)) {
    return { ok: false, error: 'An account with this email already exists.' }
  }

  // Store a salted hash placeholder — replace with server-side auth.
  const user = {
    id: `usr_${Date.now().toString(36)}`,
    name: name.trim(),
    email: normalized,
    createdAt: new Date().toISOString(),
  }

  users.push({ ...user, passwordHash: hashPlaceholder(password) })
  writeJSON(USERS_KEY, users)
  writeJSON(SESSION_KEY, user)
  return { ok: true, user }
}

export function login({ email, password }) {
  const users = readJSON(USERS_KEY, [])
  const normalized = email.trim().toLowerCase()
  const found = users.find((u) => u.email === normalized)

  if (!found || found.passwordHash !== hashPlaceholder(password)) {
    return { ok: false, error: 'Invalid email or password.' }
  }

  const { passwordHash, ...user } = found
  writeJSON(SESSION_KEY, user)
  return { ok: true, user }
}

export function logout() {
  localStorage.removeItem(SESSION_KEY)
}

export function updateProfile(updates) {
  const session = getStoredUser()
  if (!session) return null
  const merged = { ...session, ...updates }
  writeJSON(SESSION_KEY, merged)

  const users = readJSON(USERS_KEY, [])
  const idx = users.findIndex((u) => u.id === session.id)
  if (idx >= 0) {
    users[idx] = { ...users[idx], ...updates }
    writeJSON(USERS_KEY, users)
  }
  return merged
}

// NOTE: this is NOT secure — demo only. Real auth must hash
// passwords server-side. Kept so the UI behaves realistically.
function hashPlaceholder(password) {
  let h = 0
  for (let i = 0; i < password.length; i++) {
    h = (h * 31 + password.charCodeAt(i)) >>> 0
  }
  return `demo_${h.toString(16)}`
}
