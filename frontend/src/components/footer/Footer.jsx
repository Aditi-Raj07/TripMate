import { Link } from 'react-router-dom'
import { Compass, Facebook, Instagram, Twitter, Youtube } from 'lucide-react'

const LINKS = {
  Product: [
    { label: 'AI Trip Planner', to: '/plan-trip' },
    { label: 'Agent Workspace', to: '/agent-workspace' },
    { label: 'Explore Destinations', to: '/discover' },
    { label: 'My Trips', to: '/my-trips' },
  ],
  Company: [
    { label: 'About Us', to: '/#about' },
    { label: 'How It Works', to: '/#how-it-works' },
    { label: 'AI Agents', to: '/#agents' },
    { label: 'FAQ', to: '/#faq' },
  ],
}

export default function Footer() {
  return (
    <footer className="bg-ink text-white">
      <div className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid gap-12 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <Link to="/" className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/10 text-ivory">
                <Compass size={20} />
              </span>
              <span className="font-display text-xl font-semibold">TripMate <span className="text-ai-soft">AI</span></span>
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/55">
              Your personal AI travel team. LangGraph-powered agents that research flights, stays,
              weather and itineraries — then craft one unforgettable plan.
            </p>
            <div className="mt-6 flex gap-3">
              {[Instagram, Twitter, Facebook, Youtube].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  aria-label="Social link"
                  className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-white/70 transition-colors hover:bg-ivory hover:text-black"
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          {Object.entries(LINKS).map(([heading, links]) => (
            <div key={heading}>
              <h4 className="text-xs font-semibold uppercase tracking-[0.18em] text-white/40">{heading}</h4>
              <ul className="mt-4 space-y-2.5">
                {links.map((l) => (
                  <li key={l.label}>
                    <Link to={l.to} className="text-sm text-white/70 transition-colors hover:text-ivory">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-xs text-white/40 md:flex-row">
          <p>© {new Date().getFullYear()} TripMate AI. All rights reserved.</p>
          <p>Crafted with LangGraph · FastAPI · React</p>
        </div>
      </div>
    </footer>
  )
}
