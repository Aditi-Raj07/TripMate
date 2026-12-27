import SectionHeading from '../common/SectionHeading'
import { AgentCard, AGENTS } from '../ai-agents/AgentCard'

export default function AgentsSection() {
  return (
    <section id="agents" className="bg-ink px-6 py-24">
      <SectionHeading
        dark
        eyebrow="AI Travel Team"
        title="Meet your agents"
        subtitle="Six specialists orchestrated by LangGraph — each an expert in its own corner of travel."
      />
      <div className="mx-auto mt-14 grid max-w-7xl gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {AGENTS.map((a, i) => (
          <AgentCard key={a.key} agent={a} index={i} />
        ))}
      </div>
      <p className="mt-10 text-center text-xs text-white/35">
        Agents marked “Planned” are part of the product vision; the live pipeline currently runs the
        Flight, Hotel, Weather, Itinerary and Supervisor stages.
      </p>
    </section>
  )
}
