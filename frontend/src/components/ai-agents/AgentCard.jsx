import { motion } from 'framer-motion'
import {
  Plane,
  Building2,
  Map,
  Wallet,
  MessagesSquare,
  Workflow,
  CloudSun,
} from 'lucide-react'

export const AGENTS = [
  {
    key: 'flight',
    name: 'Flight Agent',
    icon: Plane,
    role: 'Flight & route intelligence',
    description:
      'Identifies likely departure and arrival airports, airlines serving the route, typical durations, airfare ranges and booking guidance using live AviationStack data.',
    backend: true,
  },
  {
    key: 'hotel',
    name: 'Hotel Agent',
    icon: Building2,
    role: 'Stay research',
    description:
      'Searches the web for well-reviewed hotels and stays that match your destination, budget and travel style.',
    backend: true,
  },
  {
    key: 'weather',
    name: 'Weather Agent',
    icon: CloudSun,
    role: 'Conditions & forecast',
    description:
      'Pulls current conditions and forecasts for your destination so the itinerary can adapt to real weather.',
    backend: true,
  },
  {
    key: 'itinerary',
    name: 'Itinerary Agent',
    icon: Map,
    role: 'Day-by-day planning',
    description:
      'Synthesizes flights, stays and weather into a practical, budget-aware day-by-day travel plan.',
    backend: true,
  },
  {
    key: 'final',
    name: 'Supervisor Agent',
    icon: Workflow,
    role: 'Orchestration & final answer',
    description:
      'Coordinates the specialist agents through a LangGraph workflow and merges every result into one polished final travel response.',
    backend: true,
  },
  {
    key: 'assistant',
    name: 'General Travel Assistant',
    icon: MessagesSquare,
    role: 'Open-ended travel help',
    description:
      'Handles free-form travel questions and follow-up requests inside the same conversational thread.',
    backend: false,
  },
]

export function AgentCard({ agent, index = 0, dark = true, compact = false }) {
  const Icon = agent.icon
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.55, delay: index * 0.07, ease: [0.22, 1, 0.36, 1] }}
      className={`group relative overflow-hidden rounded-2xl border p-5 transition-all duration-300 ${
        dark
          ? 'border-white/10 bg-white/[0.04] hover:bg-white/[0.07] hover:border-white/25'
          : 'border-navy/10 bg-card hover:border-navy/30 hover:shadow-xl hover:shadow-navy/5'
      }`}
    >
      <div className="flex items-start justify-between">
        <div
          className={`flex h-11 w-11 items-center justify-center rounded-xl ${
            dark ? 'bg-white/10 text-ivory' : 'bg-navy/10 text-navy'
          }`}
        >
          <Icon size={22} />
        </div>
        {!agent.backend && (
          <span className="rounded-full bg-white/10 px-2 py-0.5 text-[10px] font-medium uppercase tracking-wider text-white/50">
            Planned
          </span>
        )}
      </div>
      <h3 className={`mt-4 font-display text-lg font-semibold ${dark ? 'text-ivory' : 'text-navy'}`}>
        {agent.name}
      </h3>
      <p
        className={`text-xs font-semibold uppercase tracking-wider ${
          dark ? 'text-white/50' : 'text-navy/50'
        }`}
      >
        {agent.role}
      </p>
      {!compact && (
        <p className={`mt-3 text-sm leading-relaxed ${dark ? 'text-white/55' : 'text-navy/60'}`}>
          {agent.description}
        </p>
      )}
    </motion.div>
  )
}
