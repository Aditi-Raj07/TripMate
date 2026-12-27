import { motion } from 'framer-motion'
import { Sparkles, Workflow, Bot } from 'lucide-react'
import { AGENTS } from '../ai-agents/AgentCard'

// The six real agents — mirrors the LangGraph pipeline in AgentWorkspacePage.
const TEAM = [
  AGENTS.find((a) => a.key === 'flight'),
  AGENTS.find((a) => a.key === 'hotel'),
  AGENTS.find((a) => a.key === 'weather'),
  AGENTS.find((a) => a.key === 'itinerary'),
  AGENTS.find((a) => a.key === 'final'),
  AGENTS.find((a) => a.key === 'assistant'),
].filter(Boolean)

const LEFT = TEAM.slice(0, 3)
const RIGHT = TEAM.slice(3)

function AgentNode({ agent, side, index }) {
  const Icon = agent.icon
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.55, delay: index * 0.08 }}
      className="group relative"
    >
      {/* Connector line toward the hub */}
      <span
        className={`absolute top-1/2 hidden h-px w-10 bg-gradient-to-r from-transparent to-brand/50 lg:block ${
          side === 'left' ? 'right-0 translate-x-[calc(100%+2.5rem)]' : 'left-0 -translate-x-[calc(100%+2.5rem)] bg-gradient-to-l'
        }`}
      >
        <span className={`absolute top-1/2 h-1.5 w-1.5 -translate-y-1/2 rounded-full bg-brand ${side === 'left' ? '-right-0.5' : '-left-0.5'}`} />
      </span>

      <div className="flex items-center gap-4 rounded-2xl border border-slate-200/80 bg-white p-4 shadow-[0_10px_30px_rgba(16,24,40,0.06)] transition-all duration-300 group-hover:-translate-y-1 group-hover:border-brand/40 group-hover:shadow-[0_18px_40px_rgba(53,99,246,0.15)]">
        <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-brand/10 to-orchid/10 text-brand transition-colors group-hover:from-brand group-hover:to-orchid group-hover:text-white">
          <Icon size={22} />
        </span>
        <div className="min-w-0">
          <p className="truncate text-[15px] font-bold text-coal">{agent.name}</p>
          <p className="truncate text-xs font-medium text-fog">{agent.role}</p>
        </div>
      </div>
    </motion.div>
  )
}

export default function AgentsSection() {
  return (
    <section id="agents" className="relative overflow-hidden bg-mist px-5 py-24 sm:px-6 sm:py-32">
      <div className="pointer-events-none absolute left-1/2 top-0 h-px w-full max-w-4xl -translate-x-1/2 bg-gradient-to-r from-transparent via-brand/30 to-transparent" />
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7 }}
          className="mx-auto max-w-2xl text-center"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-brand/20 bg-brand/5 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.18em] text-brand">
            <Bot size={13} /> Multi-Agent AI
          </span>
          <h2 className="font-heading mt-5 text-3xl font-bold tracking-tight text-coal sm:text-4xl md:text-[2.75rem] md:leading-[1.1]">
            Your Personal AI Travel Team
          </h2>
          <p className="mt-4 text-base leading-relaxed text-fog sm:text-lg">
            Multiple intelligent agents. One perfectly planned journey.
          </p>
        </motion.div>

        {/* Hub + satellites */}
        <div className="relative mx-auto mt-16 grid max-w-5xl items-center gap-5 lg:grid-cols-[1fr_minmax(300px,380px)_1fr] lg:gap-x-24">
          {/* Ambient glow behind hub */}
          <div className="pointer-events-none absolute left-1/2 top-1/2 hidden h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-br from-brand/20 to-orchid/20 blur-3xl lg:block" />

          <div className="order-2 flex flex-col gap-5 lg:order-1">
            {LEFT.map((a, i) => (
              <AgentNode key={a.key} agent={a} side="left" index={i} />
            ))}
          </div>

          {/* Central hub */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="order-1 lg:order-2"
          >
            <div className="relative rounded-[28px] bg-gradient-to-br from-brand via-[#5B7CF5] to-orchid p-[1.5px] shadow-[0_30px_80px_rgba(53,99,246,0.35)]">
              <div className="rounded-[26px] bg-white px-6 py-10 text-center">
                <motion.span
                  animate={{ rotate: [0, 8, -8, 0] }}
                  transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
                  className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-brand to-orchid text-white shadow-lg shadow-brand/40"
                >
                  <Workflow size={30} />
                </motion.span>
                <h3 className="font-heading mt-5 text-2xl font-bold tracking-tight text-coal">
                  TripMate AI
                </h3>
                <p className="mt-1.5 text-sm font-medium text-fog">Supervisor Agent</p>
                <p className="mx-auto mt-4 max-w-[240px] text-[13px] leading-relaxed text-fog/80">
                  Orchestrates every specialist through a LangGraph workflow and merges
                  their research into one polished plan.
                </p>
                <span className="mt-5 inline-flex items-center gap-1.5 rounded-full bg-brand/10 px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-wider text-brand">
                  <Sparkles size={11} /> Always on
                </span>
              </div>
            </div>
          </motion.div>

          <div className="order-3 flex flex-col gap-5">
            {RIGHT.map((a, i) => (
              <AgentNode key={a.key} agent={a} side="right" index={i + 3} />
            ))}
          </div>
        </div>

        <p className="mt-12 text-center text-xs text-fog/70">
          Live pipeline: Flight, Hotel, Weather, Itinerary and Supervisor agents run on every request.
        </p>
      </div>
    </section>
  )
}
