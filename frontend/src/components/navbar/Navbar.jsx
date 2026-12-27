import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { Compass, Menu, X } from 'lucide-react'
import { useAuth } from '../../context/AuthContext'
import ThemeToggle from '../common/ThemeToggle'

const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'Explore', to: '/discover' },
  { label: 'How It Works', to: '/#how-it-works' },
  { label: 'AI Agents', to: '/#agents' },
  { label: 'About', to: '/#about' },
]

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

  useEffect(() => setOpen(false), [location.pathname])

  const solid = scrolled || location.pathname !== '/'

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        solid
          ? 'border-b border-navy/10 bg-bg/85 shadow-sm backdrop-blur-xl'
          : 'bg-transparent'
      }`}
    >
      <nav className="mx-auto flex h-[72px] max-w-7xl items-center justify-between px-6">
        <Link to="/" className="flex items-center gap-2.5">
          <span
            className={`flex h-10 w-10 items-center justify-center rounded-xl transition-colors ${
              solid ? 'bg-ink text-ivory' : 'bg-white/15 text-ivory backdrop-blur-md'
            }`}
          >
            <Compass size={20} />
          </span>
          <span
            className={`font-display text-xl font-semibold tracking-tight transition-colors ${
              solid ? 'text-navy' : 'text-white'
            }`}
          >
            TripMate <span className="text-ai-soft">AI</span>
          </span>
        </Link>

        <div className="hidden items-center gap-1 lg:flex">
          {NAV_LINKS.map((l) => (
            <NavLink
              key={l.label}
              to={l.to}
              className={({ isActive }) =>
                `rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                  isActive && l.to !== '/#how-it-works'
                    ? solid
                      ? 'text-navy font-semibold'
                      : 'text-ivory font-semibold'
                    : solid
                      ? 'text-navy/70 hover:text-navy'
                      : 'text-white/80 hover:text-white'
                }`
              }
            >
              {l.label}
            </NavLink>
          ))}
        </div>

        <div className="hidden items-center gap-3 lg:flex">
          <ThemeToggle />
          {isAuthenticated ? (
            <>
              <Link
                to="/dashboard"
                className="rounded-full px-4 py-2 text-sm font-medium text-navy/80 transition-colors hover:text-navy"
              >
                {user?.name?.split(' ')[0] ?? 'Dashboard'}
              </Link>
              <Link
                to="/agent-workspace"
                className="rounded-full bg-navy px-5 py-2.5 text-sm font-semibold text-bg transition-all hover:bg-navy-soft"
              >
                AI Workspace
              </Link>
            </>
          ) : (
            <>
              <Link
                to="/login"
                className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                  solid ? 'text-navy/80 hover:text-navy' : 'text-white/85 hover:text-white'
                }`}
              >
                Sign In
              </Link>
              <Link
                to="/signup"
                className="rounded-full bg-teal px-5 py-2.5 text-sm font-semibold text-bg shadow-lg shadow-teal/25 transition-all hover:bg-teal-dark"
              >
                Get Started
              </Link>
            </>
          )}
        </div>

        <div className="flex items-center gap-2 lg:hidden">
          <ThemeToggle />
          <button
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle menu"
            className={`rounded-lg p-2 ${solid ? 'text-navy' : 'text-white'}`}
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
            className="overflow-hidden border-t border-navy/10 bg-bg/95 backdrop-blur-xl lg:hidden"
          >
            <div className="space-y-1 px-6 py-4">
              {NAV_LINKS.map((l) => (
                <Link
                  key={l.label}
                  to={l.to}
                  className="block rounded-xl px-4 py-3 text-sm font-medium text-navy/80 hover:bg-beige"
                >
                  {l.label}
                </Link>
              ))}
              <div className="flex gap-3 pt-3">
                {isAuthenticated ? (
                  <>
                    <Link to="/dashboard" className="flex-1 rounded-xl bg-navy px-4 py-3 text-center text-sm font-semibold text-bg">
                      Dashboard
                    </Link>
                    <button
                      onClick={() => { logout(); navigate('/') }}
                      className="flex-1 rounded-xl border border-navy/20 px-4 py-3 text-sm font-semibold text-navy"
                    >
                      Sign Out
                    </button>
                  </>
                ) : (
                  <>
                    <Link to="/login" className="flex-1 rounded-xl border border-navy/20 px-4 py-3 text-center text-sm font-semibold text-navy">
                      Sign In
                    </Link>
                    <Link to="/signup" className="flex-1 rounded-xl bg-teal px-4 py-3 text-center text-sm font-semibold text-bg">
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
