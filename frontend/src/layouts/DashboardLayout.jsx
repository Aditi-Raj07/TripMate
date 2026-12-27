import { NavLink, Outlet, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  Compass,
  LayoutDashboard,
  Map,
  Workflow,
  Route,
  User,
  LogOut,
  Menu,
  X,
} from 'lucide-react'
import { useState } from 'react'
import { useAuth } from '../context/AuthContext'
import ThemeToggle from '../components/common/ThemeToggle'

const LINKS = [
  { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/discover', label: 'Explore', icon: Compass },
  { to: '/plan-trip', label: 'AI Trip Planner', icon: Map },
  { to: '/agent-workspace', label: 'Agent Workspace', icon: Workflow },
  { to: '/my-trips', label: 'My Trips', icon: Route },
  { to: '/profile', label: 'Profile', icon: User },
]

export default function DashboardLayout() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const [open, setOpen] = useState(false)

  const sidebar = (
    <div className="flex h-full flex-col border-r border-line bg-card text-navy">
      <div className="flex h-[72px] items-center gap-2.5 border-b border-line px-6">
        <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-ink text-ivory">
          <Compass size={18} />
        </span>
        <span className="font-display text-lg font-semibold">
          TripMate <span className="text-ai-soft">AI</span>
        </span>
      </div>

      <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-4 dark-scroll">
        {LINKS.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            onClick={() => setOpen(false)}
            className={({ isActive }) =>
              `flex items-center gap-3 rounded-xl px-4 py-2.5 text-sm font-medium transition-colors ${
                isActive
                  ? 'bg-teal/10 font-semibold text-teal'
                  : 'text-navy/60 hover:bg-teal/5 hover:text-navy'
              }`
            }
          >
            <Icon size={18} />
            {label}
          </NavLink>
        ))}
      </nav>

      <div className="border-t border-line p-4">
        <div className="mb-3 flex items-center justify-between gap-2 px-2">
          <div className="flex min-w-0 items-center gap-3">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-teal/15 text-sm font-bold text-teal">
              {user?.name?.[0]?.toUpperCase() ?? 'T'}
            </div>
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold">{user?.name ?? 'Traveller'}</p>
              <p className="truncate text-xs text-navy/40">{user?.email}</p>
            </div>
          </div>
          <ThemeToggle className="h-9 w-9" />
        </div>
        <button
          onClick={() => {
            logout()
            navigate('/')
          }}
          className="flex w-full items-center gap-3 rounded-xl px-4 py-2.5 text-sm font-medium text-navy/60 transition-colors hover:bg-teal/5 hover:text-navy"
        >
          <LogOut size={18} />
          Sign out
        </button>
      </div>
    </div>
  )

  return (
    <div className="flex min-h-screen bg-bg">
      <aside className="fixed inset-y-0 left-0 z-40 hidden w-64 border-r border-line lg:block">{sidebar}</aside>

      {open && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-ink/60" onClick={() => setOpen(false)} />
          <motion.div
            initial={{ x: -280 }}
            animate={{ x: 0 }}
            transition={{ type: 'spring', damping: 28, stiffness: 260 }}
            className="absolute inset-y-0 left-0 w-64"
          >
            <button
              onClick={() => setOpen(false)}
              className="absolute right-3 top-5 z-10 rounded-lg bg-card/80 p-1.5 text-navy/70"
              aria-label="Close menu"
            >
              <X size={20} />
            </button>
            {sidebar}
          </motion.div>
        </div>
      )}

      <div className="flex min-h-screen flex-1 flex-col lg:pl-64">
        <div className="sticky top-0 z-30 flex h-16 items-center gap-3 border-b border-line bg-bg/85 px-4 backdrop-blur-xl lg:hidden">
          <button onClick={() => setOpen(true)} className="rounded-lg p-2 text-navy" aria-label="Open menu">
            <Menu size={22} />
          </button>
          <span className="font-display text-lg font-semibold text-navy">
            TripMate <span className="text-teal">AI</span>
          </span>
          <div className="ml-auto">
            <ThemeToggle className="h-9 w-9" />
          </div>
        </div>
        <main className="flex-1 px-4 py-6 sm:px-6 lg:px-10 lg:py-10">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
