import { NavLink, Outlet, useNavigate, useLocation } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  Compass, LayoutDashboard, Map, Workflow, Route, User,
  LogOut, Menu, X, Search, PanelLeftClose, PanelLeftOpen,
} from 'lucide-react'
import { useState } from 'react'
import { useAuth } from '../context/AuthContext'
import ThemePicker from '../components/common/ThemePicker'
import { greeting } from '../utils/format'

const MotionNavLink = motion(NavLink)

const LINKS = [
  { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard, end: true },
  { to: '/dashboard/explore', label: 'Explore', icon: Compass },
  { to: '/plan-trip', label: 'AI Trip Planner', icon: Map, ai: true },
  { to: '/agent-workspace', label: 'Agent Workspace', icon: Workflow },
  { to: '/my-trips', label: 'My Trips', icon: Route },
  { to: '/profile', label: 'Profile', icon: User },
]

function SidebarContent({ user, logout, navigate, close }) {
  return (
    <div className="flex h-full flex-col border-r border-line bg-card text-navy">
      <div className="flex h-[72px] items-center gap-2.5 border-b border-line px-6">
        <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-brand to-orchid text-white shadow-lg shadow-brand/30">
          <Compass size={18} />
        </span>
        <span className="font-heading text-lg font-bold tracking-tight">
          TripMate <span className="text-gradient-brand">AI</span>
        </span>
      </div>

      <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-4 dark-scroll">
        {LINKS.map(({ to, label, icon: Icon, ai, end }) => (
          <MotionNavLink
            key={to}
            to={to}
            end={end}
            onClick={close}
            whileHover={{ x: 3 }}
            whileTap={{ scale: 0.97 }}
            transition={{ type: 'spring', stiffness: 500, damping: 35, mass: 0.8 }}
            className={({ isActive }) =>
              `relative flex items-center gap-3 overflow-hidden rounded-xl px-4 py-2.5 text-sm font-medium transition-colors duration-150 ${
                isActive ? 'text-navy' : 'text-navy/60 hover:bg-brand/[0.06] hover:text-navy'
              }`
            }
          >
            {({ isActive }) => (
              <>
                {isActive && (
                  <>
                    <motion.span
                      layoutId="sidebar-active-bg"
                      className="absolute inset-0 rounded-xl bg-brand/[0.09]"
                      transition={{ type: 'spring', stiffness: 500, damping: 35, mass: 0.8 }}
                    />
                    <motion.span
                      layoutId="sidebar-active-indicator"
                      className="absolute left-0 top-1/2 h-5 w-[3px] -translate-y-1/2 rounded-r-full bg-gradient-to-b from-brand to-orchid shadow-[0_0_10px_rgba(99,102,241,0.6)]"
                      transition={{ type: 'spring', stiffness: 500, damping: 35, mass: 0.8 }}
                    />
                    {/* click ripple sweep */}
                    <motion.span
                      key={to}
                      className="pointer-events-none absolute inset-0 bg-gradient-to-r from-transparent via-white/50 to-transparent"
                      initial={{ x: '-100%' }}
                      animate={{ x: '100%' }}
                      transition={{ duration: 0.45, ease: 'easeOut' }}
                    />
                  </>
                )}
                <motion.span
                  animate={isActive ? { scale: [0.85, 1.15, 1], rotate: [0, -6, 0] } : {}}
                  transition={{ duration: 0.35 }}
                  className="relative"
                >
                  <Icon size={18} className={isActive ? 'text-brand' : ''} />
                </motion.span>
                <span className={`relative ${isActive ? 'font-semibold text-navy' : ''}`}>{label}</span>
                {ai && (
                  <span className={`relative ml-auto rounded-md px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-wider ${isActive ? 'bg-brand/15 text-brand' : 'bg-brand/10 text-brand'}`}>
                    AI
                  </span>
                )}
              </>
            )}
          </MotionNavLink>
        ))}
      </nav>

      <div className="border-t border-line p-4">
        <div className="mb-3 flex items-center justify-between gap-2 px-2">
          <div className="flex min-w-0 items-center gap-3">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-brand to-orchid text-sm font-bold text-white">
              {user?.name?.[0]?.toUpperCase() ?? 'T'}
            </div>
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold">{user?.name ?? 'Traveller'}</p>
              <p className="truncate text-xs text-navy/40">{user?.email}</p>
            </div>
          </div>
        </div>
        <button
          onClick={() => { logout(); navigate('/') }}
          className="flex w-full items-center gap-3 rounded-xl px-4 py-2.5 text-sm font-medium text-navy/55 transition-colors hover:bg-brand/[0.06] hover:text-navy"
        >
          <LogOut size={18} />
          Sign out
        </button>
      </div>
    </div>
  )
}

const FONT_STEPS = [0.875, 1, 1.125, 1.15]

function FontSizeControl() {
  const [idx, setIdx] = useState(() => {
    const saved = parseFloat(localStorage.getItem('tripmate-fontsize'))
    const i = FONT_STEPS.indexOf(saved)
    return i === -1 ? 1 : i
  })
  const apply = (i) => {
    const v = FONT_STEPS[i]
    setIdx(i)
    document.documentElement.style.fontSize = `${v * 100}%`
    localStorage.setItem('tripmate-fontsize', String(v))
  }
  return (
    <div className="hidden items-center rounded-full border border-navy/[0.08] bg-card text-navy/60 shadow-sm sm:flex">
      <button onClick={() => apply(Math.max(0, idx - 1))} disabled={idx === 0} aria-label="Decrease text size" className="rounded-l-full px-2.5 py-1.5 text-xs font-bold transition-colors hover:bg-navy/[0.06] hover:text-navy disabled:opacity-30">A−</button>
      <span className="border-x border-navy/[0.08] px-1.5 py-1.5 text-[10px] font-bold tabular-nums">{Math.round(FONT_STEPS[idx] * 100)}%</span>
      <button onClick={() => apply(Math.min(FONT_STEPS.length - 1, idx + 1))} disabled={idx === FONT_STEPS.length - 1} aria-label="Increase text size" className="rounded-r-full px-2.5 py-1.5 text-xs font-bold transition-colors hover:bg-navy/[0.06] hover:text-navy disabled:opacity-30">A+</button>
    </div>
  )
}

export default function DashboardLayout() {
  const { user, logout } = useAuth()
  const location = useLocation()
  const navigate = useNavigate()
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState('')
  const [collapsed, setCollapsed] = useState(() => localStorage.getItem('tripmate-sidebar') === 'collapsed')
  const toggleSidebar = () => setCollapsed((c) => {
    localStorage.setItem('tripmate-sidebar', c ? 'expanded' : 'collapsed')
    return !c
  })

  return (
    <div className="flex min-h-screen bg-bg">
      <aside
        className={`fixed inset-y-0 left-0 z-40 hidden overflow-hidden border-r border-line transition-[width] duration-300 ease-in-out lg:block ${
          collapsed ? 'w-0 border-r-0' : 'w-64'
        }`}
      >
        <div className="h-full w-64">
          <SidebarContent user={user} logout={logout} navigate={navigate} close={() => {}} />
        </div>
      </aside>

      {open && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-ink/60" onClick={() => setOpen(false)} />
          <motion.div
            initial={{ x: -280 }} animate={{ x: 0 }}
            transition={{ type: 'spring', damping: 28, stiffness: 260 }}
            className="absolute inset-y-0 left-0 w-64"
          >
            <button onClick={() => setOpen(false)} className="absolute right-3 top-5 z-10 rounded-lg bg-card/80 p-1.5 text-navy/70" aria-label="Close menu">
              <X size={20} />
            </button>
            <SidebarContent user={user} logout={logout} navigate={navigate} close={() => setOpen(false)} />
          </motion.div>
        </div>
      )}

      <div className={`flex min-h-screen min-w-0 flex-1 flex-col overflow-x-hidden transition-[padding] duration-300 ease-in-out ${collapsed ? 'lg:pl-0' : 'lg:pl-64'}`}>
        {/* Top header bar */}
        <header className="sticky top-0 z-30 border-b border-line bg-bg/85 backdrop-blur-xl">
          <div className="flex h-16 items-center gap-3 px-4 sm:px-6 lg:px-10">
            <button
              onClick={toggleSidebar}
              aria-label={collapsed ? 'Show sidebar' : 'Hide sidebar'}
              className="hidden rounded-lg p-2 text-navy/60 transition-colors hover:bg-navy/[0.06] hover:text-navy lg:block"
            >
              {collapsed ? <PanelLeftOpen size={20} /> : <PanelLeftClose size={20} />}
            </button>
            <button onClick={() => setOpen(true)} className="rounded-lg p-2 text-navy lg:hidden" aria-label="Open menu">
              <Menu size={22} />
            </button>
            <div className="hidden items-center gap-2 lg:flex">
              <span className="font-heading text-lg font-bold tracking-tight text-navy lg:hidden">
                TripMate <span className="text-gradient-brand">AI</span>
              </span>
              <p className="text-sm text-navy/50">
                {greeting()}, <span className="font-semibold text-navy">{user?.name?.split(' ')[0] ?? 'Traveller'}</span>
              </p>
            </div>

            {/* Global search */}
            <div className="relative mx-auto hidden w-full max-w-md md:block">
              <Search size={15} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-navy/35" />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={(e) => { if (e.key === 'Enter' && query.trim()) { navigate(`/agent-workspace?prompt=${encodeURIComponent(query.trim())}`); setQuery('') } }}
                placeholder="Search trips, destinations, or agents..."
                className="w-full rounded-full border border-navy/[0.08] bg-card py-2 pl-10 pr-14 text-sm text-navy placeholder:text-navy/35 shadow-sm focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/20"
              />
              <kbd className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 rounded-md border border-navy/10 bg-navy/[0.05] px-1.5 py-0.5 text-[10px] font-bold text-navy/40">⌘K</kbd>
            </div>

            <div className="ml-auto flex items-center gap-2">
              <FontSizeControl />
              <ThemePicker />
            </div>
          </div>
          {/* Mobile search */}
          <div className="px-4 pb-3 md:hidden">
            <div className="relative">
              <Search size={15} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-navy/35" />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={(e) => { if (e.key === 'Enter' && query.trim()) { navigate(`/agent-workspace?prompt=${encodeURIComponent(query.trim())}`); setQuery('') } }}
                placeholder="Search trips, destinations, or agents..."
                className="w-full rounded-full border border-navy/[0.08] bg-card py-2.5 pl-10 pr-4 text-sm text-navy placeholder:text-navy/35 focus:border-brand focus:outline-none"
              />
            </div>
          </div>
        </header>

        <main className="min-w-0 flex-1 overflow-x-hidden px-4 py-6 sm:px-6 lg:px-10 lg:py-8">
          <motion.div
            key={location.pathname}
            initial={{ opacity: 0, x: 8 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.18, ease: 'easeOut' }}
          >
            <Outlet />
          </motion.div>
        </main>
      </div>
    </div>
  )
}
