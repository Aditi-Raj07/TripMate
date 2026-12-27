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

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const { isAuthenticated, user, logout } = useAuth()
  const location = useLocation()
  const navigate = useNavigate()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 32)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => setOpen(false), [location.pathname, location.search])

  const onHero = location.pathname === '/'
  const solid = scrolled || !onHero

  const glass = solid
    ? 'border-slate-200/70 bg-white/85 shadow-[0_12px_40px_rgba(16,24,40,0.10)]'
    : 'border-white/15 bg-white/[0.07] shadow-[0_12px_40px_rgba(8,11,18,0.35)] backdrop-blur-xl'

  const linkCls = (isActive) =>
    `rounded-full px-3.5 py-2 text-[13.5px] font-semibold transition-all duration-300 ${
      isActive
        ? solid
          ? 'bg-brand/10 text-brand'
          : 'bg-white/15 text-white'
        : solid
          ? 'text-fog hover:text-coal hover:bg-slate-100'
          : 'text-white/80 hover:text-white hover:bg-white/10'
    }`

  return (
    <header className="fixed inset-x-0 top-4 z-50 flex justify-center px-4">
      <motion.nav
        initial={{ opacity: 0, y: -16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className={`relative w-full max-w-6xl rounded-2xl border backdrop-blur-xl transition-all duration-500 ${glass}`}
      >
        <div className="flex h-[64px] items-center justify-between px-4 sm:px-5">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2.5">
            <span
              className={`flex h-9 w-9 items-center justify-center rounded-xl transition-colors ${
                solid ? 'bg-gradient-to-br from-brand to-orchid text-white' : 'bg-white/15 text-white'
              }`}
            >
              <Compass size={18} />
            </span>
            <span className={`font-heading text-lg font-bold tracking-tight ${solid ? 'text-coal' : 'text-white'}`}>
              TripMate <span className="text-gradient-brand">AI</span>
            </span>
          </Link>

          {/* Center links */}
          <div className="hidden items-center gap-0.5 xl:flex">
            {NAV_LINKS.map((l) => (
              <NavLink key={l.label} to={l.to} className={({ isActive }) => linkCls(isActive)}>
                {l.label}
              </NavLink>
            ))}
          </div>

          {/* Right actions */}
          <div className="hidden items-center gap-2.5 lg:flex">
            <ThemeToggle />
            {isAuthenticated ? (
              <>
                <Link
                  to="/dashboard"
                  className={`rounded-full px-3.5 py-2 text-[13.5px] font-semibold transition-colors ${
                    solid ? 'text-fog hover:text-coal' : 'text-white/85 hover:text-white'
                  }`}
                >
                  {user?.name?.split(' ')[0] ?? 'Dashboard'}
                </Link>
                <Link
                  to="/agent-workspace"
                  className="rounded-full bg-gradient-to-r from-brand to-orchid px-4.5 py-2 text-[13.5px] font-semibold text-white shadow-lg shadow-brand/30 transition-all duration-300 hover:shadow-brand/50 hover:brightness-110"
                >
                  AI Workspace
                </Link>
              </>
            ) : (
              <>
                <Link
                  to="/login"
                  className={`rounded-full px-3.5 py-2 text-[13.5px] font-semibold transition-colors ${
                    solid ? 'text-fog hover:text-coal' : 'text-white/85 hover:text-white'
                  }`}
                >
                  Sign In
                </Link>
                <Link
                  to="/signup"
                  className="rounded-full bg-gradient-to-r from-brand to-orchid px-5 py-2 text-[13.5px] font-semibold text-white shadow-lg shadow-brand/30 transition-all duration-300 hover:shadow-brand/50 hover:brightness-110"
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
              aria-expanded={open}
              className={`rounded-lg p-2 ${solid ? 'text-coal' : 'text-white'}`}
            >
              {open ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.25 }}
              className="overflow-hidden rounded-b-2xl border-t border-slate-200/60 bg-white/95 backdrop-blur-xl lg:hidden"
            >
              <div className="space-y-1 px-5 py-4">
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
      </motion.nav>
    </header>
  )
}
