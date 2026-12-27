import { Link } from 'react-router-dom'
import { Compass } from 'lucide-react'

const COLUMNS = [
  {
    heading: 'Explore',
    links: [
      { label: 'Destinations', to: '/#destinations' },
      { label: 'Browse All', to: '/discover' },
      { label: 'Our Story', to: '/#journey' },
      { label: 'How It Works', to: '/#how-it-works' },
    ],
  },
  {
    heading: 'Plan',
    links: [
      { label: 'AI Planner', to: '/plan-trip' },
      { label: 'Agent Workspace', to: '/agent-workspace' },
      { label: 'My Trips', to: '/my-trips' },
      { label: 'AI Agents', to: '/#agents' },
    ],
  },
  {
    heading: 'Company',
    links: [
      { label: 'About', to: '/#journey' },
      { label: 'Sign In', to: '/login' },
      { label: 'Get Started', to: '/signup' },
    ],
  },
  {
    heading: 'Legal',
    links: [
      { label: 'Privacy Policy', to: '/privacy' },
      { label: 'Terms & Conditions', to: '/terms' },
    ],
  },
]

export default function Footer() {
  return (
    <footer className="bg-abyss text-white">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-6 sm:py-20">
        <div className="grid gap-12 md:grid-cols-[1.5fr_1fr_1fr_1fr_1fr]">
          {/* Brand */}
          <div>
            <Link to="/" className="flex items-center gap-2.5">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-brand to-orchid text-white">
                <Compass size={20} />
              </span>
              <span className="font-heading text-2xl font-bold tracking-tight">
                TripMate <span className="text-gradient-brand">AI</span>
              </span>
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/50">
              Your personal AI travel team. LangGraph-powered agents that research flights,
              stays, weather and itineraries — then craft one unforgettable plan.
            </p>
          </div>

          {COLUMNS.map((col) => (
            <div key={col.heading}>
              <h4 className="text-xs font-bold uppercase tracking-[0.18em] text-white/35">{col.heading}</h4>
              <ul className="mt-4 space-y-2.5">
                {col.links.map((l) => (
                  <li key={l.label}>
                    <Link to={l.to} className="text-sm text-white/60 transition-colors hover:text-white">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-xs text-white/35 md:flex-row">
          <p>© {new Date().getFullYear()} TripMate AI. All rights reserved.</p>
          <p>Crafted with LangGraph · FastAPI · React</p>
        </div>
      </div>
    </footer>
  )
}
