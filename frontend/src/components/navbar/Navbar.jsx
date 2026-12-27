import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { Compass, Menu, X } from 'lucide-react'
import { useAuth } from '../../context/AuthContext'
import ThemeToggle from '../common/ThemeToggle'

const NAV_LINKS = [
  { label: 'Explore', to: '/discover' },
  { label: 'Destinations', to: '/#destinations' },
  { label: 'Stays', to: '/discover?category=Luxury%20Retreat' },
  { label: 'Flights', to: '/agent-workspace' },
  { label: 'My Trips', to: '/my-trips' },
  { label: 'AI Planner', to: '/plan-trip' },
]

const linkCls = (solid, isActive) =>
  `rounded-full px-4 py-2 text-sm font-semibold transition-all duration-300 ${
    isActive
      ? solid
        ? 'bg-brand/10 text-brand'
        : 'bg-white/15 text-white'
      : solid
        ? 'text-fog hover:text-coal hover:bg-slate-100'
        : 'text-white/85 hover:text-white hover:bg-white/10'
  }`

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const { isAuthenticated, user, logout } = useAuth()
  const location = useLocation()
  const navigate = useNavigate()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => setOpen(false), [location.pathname, location.search])

  const onHero = location.pathname === '/'
  const solid = scrolled || !onHero

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        solid
          ? 'border-b border-slate-200/70 bg-white/80 shadow-[0_8px_30px_rgba(16,24,40,0.06)] backdrop-blur-xl'
          : 'bg-transparent'
      }`}
    >
      <nav className="mx-auto flex h-[76px] max-w-7xl items-center justify-between px-5 sm:px-6">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2.5">
          <span
            className={`flex h-10 w-10 items-center justify-center rounded-xl transition-colors ${
              solid ? 'bg-gradient-to-br from-brand to-orchid text-white' : 'bg-white/15 text-white backdrop-blur-md'
            }`}
          >
            <Compass size={20} />
          </span>
          <span
            className={`font-heading text-[22px] font-bold tracking-tight transition-colors ${
              solid ? 'text-coal' : 'text-white'
            }`}
          >
            TripMate <span className="text-gradient-brand">AI</span>
          </span>
        </Link>

        {/* Center links */}
        <div className="hidden items-center gap-1 xl:flex">
          {NAV_LINKS.map((l) => (
            <NavLink
              key={l.label}
              to={l.to}
              className={({ isActive }) => linkCls(solid, isActive)}
            >
              {l.label}
            </NavLink>
          ))}
        </div>

        {/* Right actions */}
        <div className="hidden items-center gap-3 lg:flex">
          <ThemeToggle />
          {isAuthenticated ? (
            <>
              <Link
                to="/dashboard"
                className={`rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
                  solid ? 'text-fog hover:text-coal' : 'text-white/85 hover:text-white'
                }`}
              >
                {user?.name?.split(' ')[0] ?? 'Dashboard'}
              </Link>
              <Link
                to="/agent-workspace"
                className="rounded-full bg-gradient-to-r from-brand to-orchid px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-brand/30 transition-all duration-300 hover:shadow-brand/50 hover:brightness-110"
              >
                AI Workspace
              </Link>
            </>
          ) : (
            <>
              <Link
                to="/login"
                className={`rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
                  solid ? 'text-fog hover:text-coal' : 'text-white/85 hover:text-white'
                }`}
              >
                Sign In
              </Link>
              <Link
                to="/signup"
                className="rounded-full bg-gradient-to-r from-brand to-orchid px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-brand/30 transition-all duration-300 hover:shadow-brand/50 hover:brightness-110"
              >
                Get Started
              </Link>
            </>
          )}
        </div>

        {/* Mobile */}
        <div className="flex items-center gap-2 lg:hidden">
          <ThemeToggle />
          <button
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle menu"
            className={`rounded-lg p-2 ${solid ? 'text-coal' : 'text-white'}`}
          >
            {open ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden border-t border-slate-200/70 bg-white/95 backdrop-blur-xl lg:hidden"
          >
            <div className="space-y-1 px-6 py-4">
              {NAV_LINKS.map((l) => (
                <Link
                  key={l.label}
                  to={l.to}
                  className="block rounded-xl px-4 py-3 text-sm font-semibold text-coal/80 hover:bg-slate-100"
                >
                  {l.label}
                </Link>
              ))}
              <div className="flex gap-3 pt-3">
                {isAuthenticated ? (
                  <>
                    <Link to="/dashboard" className="flex-1 rounded-xl bg-coal px-4 py-3 text-center text-sm font-semibold text-white">
                      Dashboard
                    </Link>
                    <button
                      onClick={() => { logout(); navigate('/') }}
                      className="flex-1 rounded-xl border border-slate-200 px-4 py-3 text-sm font-semibold text-coal"
                    >
                      Sign Out
                    </button>
                  </>
                ) : (
                  <>
                    <Link to="/login" className="flex-1 rounded-xl border border-slate-200 px-4 py-3 text-center text-sm font-semibold text-coal">
                      Sign In
                    </Link>
                    <Link to="/signup" className="flex-1 rounded-xl bg-gradient-to-r from-brand to-orchid px-4 py-3 text-center text-sm font-semibold text-white">
                      Get Started
                    </Link>
                  </>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
