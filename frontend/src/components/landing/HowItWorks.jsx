import { motion } from 'framer-motion'
import { MessageCircleHeart, BrainCircuit, Users, Combine, FileText } from 'lucide-react'
import SectionHeading from '../common/SectionHeading'

const STEPS = [
  {
    icon: MessageCircleHeart,
    title: 'Tell us about your dream trip',
    text: 'Describe it naturally — destination, dates, budget, vibes and must-dos.',
  },
  {
    icon: BrainCircuit,
    title: 'Supervisor understands your needs',
    text: 'Our supervisor agent parses intent, constraints and preferences from your request.',
  },
  {
    icon: Users,
    title: 'Specialist agents go to work',
    text: 'Flight, hotel, weather and itinerary agents research in parallel.',
  },
  {
    icon: Combine,
    title: 'Everything is combined',
    text: 'Agent outputs merge into one coherent, budget-aware travel plan.',
  },
  {
    icon: FileText,
    title: 'Receive your itinerary',
    text: 'A polished day-by-day plan with flights, stays, weather and budget notes.',
  },
]

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="bg-beige/50 px-6 py-24">
      <SectionHeading
        eyebrow="How It Works"
        title="From daydream to departure in five steps"
        subtitle="A LangGraph-orchestrated pipeline where specialist agents collaborate like a real travel team."
      />
      <div className="relative mx-auto mt-16 max-w-6xl">
        {/* connecting line */}
        <div className="absolute left-0 right-0 top-10 hidden h-px bg-gradient-to-r from-transparent via-teal/40 to-transparent lg:block" />
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-5">
          {STEPS.map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.55, delay: i * 0.12 }}
              className="relative text-center"
            >
              <div className="relative z-10 mx-auto flex h-20 w-20 items-center justify-center rounded-2xl border border-teal/30 bg-bg text-teal-dark shadow-sm">
                <s.icon size={28} />
                <span className="absolute -right-2 -top-2 flex h-6 w-6 items-center justify-center rounded-full bg-ink text-[11px] font-bold text-white">
                  {i + 1}
                </span>
              </div>
              <h3 className="font-display mt-5 text-lg font-semibold text-navy">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-navy/55">{s.text}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
