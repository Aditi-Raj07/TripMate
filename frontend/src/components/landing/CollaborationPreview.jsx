import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { CheckCircle2, Loader2, Send, Plane, Building2, Map, Wallet, Workflow } from 'lucide-react'
import SectionHeading from '../common/SectionHeading'

const DEMO_AGENTS = [
  { key: 'flight', name: 'Flight Agent', icon: Plane, task: 'Finding flight options' },
  { key: 'hotel', name: 'Hotel Agent', icon: Building2, task: 'Comparing accommodation' },
  { key: 'itinerary', name: 'Itinerary Agent', icon: Map, task: 'Discovering attractions' },
  { key: 'budget', name: 'Budget Agent', icon: Wallet, task: 'Estimating expenses' },
  { key: 'supervisor', name: 'Supervisor Agent', icon: Workflow, task: 'Coordinating recommendations' },
]

const STAGES = [
  'Reading your request',
  'Consulting flight options',
  'Comparing stays',
  'Checking destination weather',
  'Building your itinerary',
  'Composing the final plan',
]

export default function CollaborationPreview() {
  const [activeCount, setActiveCount] = useState(0)
  const [stageIdx, setStageIdx] = useState(0)
  const [done, setDone] = useState(false)

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduce) {
      setActiveCount(DEMO_AGENTS.length)
      setDone(true)
      return
    }
    let step = 0
    const timers = []
    const tick = () => {
      step += 1
      if (step <= DEMO_AGENTS.length) setActiveCount(step)
      if (step <= STAGES.length) setStageIdx(step)
      if (step > STAGES.length + 6) setDone(true)
      else timers.push(setTimeout(tick, 900))
    }
    timers.push(setTimeout(tick, 700))
    return () => timers.forEach(clearTimeout)
  }, [])

  return (
    <section className="bg-ink px-6 py-24">
      <SectionHeading
        dark
        eyebrow="Live Orchestration"
        title="Watch your AI team collaborate"
        subtitle="Every request fans out to specialist agents, then converges into one plan — powered by a real LangGraph workflow."
      />

      <div className="mx-auto mt-14 grid max-w-6xl gap-8 lg:grid-cols-[1fr_1.2fr]">
        {/* Request bubble */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-col justify-center"
        >
          <div className="rounded-2xl rounded-bl-sm bg-white/10 p-5 backdrop-blur-md">
            <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-ivory">
              <Send size={13} /> Sample request
            </p>
            <p className="font-display mt-3 text-xl italic leading-snug text-ivory">
              “Plan a 6-day trip to Bali for two people.”
            </p>
          </div>

          <div className="mt-6 space-y-2.5">
            {STAGES.map((s, i) => {
              const state = done || i < stageIdx ? 'done' : i === stageIdx ? 'active' : 'pending'
              return (
                <div key={s} className="flex items-center gap-3 text-sm">
                  {state === 'done' ? (
                    <CheckCircle2 size={16} className="shrink-0 text-ivory" />
                  ) : state === 'active' ? (
                    <Loader2 size={16} className="shrink-0 animate-spin text-ivory" />
                  ) : (
                    <span className="h-4 w-4 shrink-0 rounded-full border border-white/20" />
                  )}
                  <span className={state === 'pending' ? 'text-white/35' : 'text-white/85'}>{s}</span>
                </div>
              )
            })}
          </div>
        </motion.div>

        {/* Agent cards */}
        <div className="relative">
          <div className="absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-white/25 to-transparent" />
          <div className="grid gap-3 sm:grid-cols-2">
            {DEMO_AGENTS.map((a, i) => {
              const active = i < activeCount || done
              const isSupervisor = a.key === 'supervisor'
              return (
                <motion.div
                  key={a.key}
                  animate={active ? { opacity: 1, y: 0 } : { opacity: 0.45, y: 8 }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  className={`relative rounded-2xl border p-4 backdrop-blur-md transition-colors ${
                    isSupervisor
                      ? 'border-white/25 bg-white/10 sm:col-span-2'
                      : 'border-white/10 bg-white/[0.06]'
                  } ${active ? 'shadow-lg shadow-black/20' : ''}`}
                >
                  <div className="flex items-center gap-3">
                    <span
                      className={`flex h-10 w-10 items-center justify-center rounded-xl ${
                        active ? 'bg-ivory/20 text-ivory' : 'bg-white/10 text-white/40'
                      }`}
                    >
                      {active && !done ? (
                        <Loader2 size={18} className="animate-spin" />
                      ) : (
                        <a.icon size={18} />
                      )}
                    </span>
                    <div>
                      <p className="text-sm font-semibold text-ivory">{a.name}</p>
                      <p className="text-xs text-white/50">{a.task}{active && !done ? '…' : ''}</p>
                    </div>
                    {active && (
                      <CheckCircle2 size={16} className="ml-auto text-ivory" />
                    )}
                  </div>
                </motion.div>
              )
            })}
          </div>
        </div>
      </div>

      <div className="mt-12 text-center">
        <Link
          to="/agent-workspace"
          className="inline-flex items-center gap-2 rounded-full bg-ivory px-7 py-3.5 text-sm font-semibold text-black transition-colors hover:bg-white"
        >
          Try the real workspace
        </Link>
      </div>
    </section>
  )
}
