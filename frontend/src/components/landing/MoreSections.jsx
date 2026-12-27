import { useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronDown, Compass, BrainCircuit, ShieldCheck, Zap, HeartHandshake, Globe2 } from 'lucide-react'
import SectionHeading from '../common/SectionHeading'
import Reveal from '../animations/Reveal'

const WHY = [
  { icon: BrainCircuit, title: 'True multi-agent AI', text: 'Specialist agents research flights, stays, weather and plans — then a supervisor merges everything.' },
  { icon: Globe2, title: 'Real data sources', text: 'Live weather, flight-route intelligence and web research via MCP-connected tools.' },
  { icon: Zap, title: 'Seconds, not hours', text: 'What used to take a weekend of tab-hopping becomes one conversation.' },
  { icon: ShieldCheck, title: 'Honest recommendations', text: 'We show real agent output and flag when live pricing isn\u2019t available.' },
  { icon: HeartHandshake, title: 'Budget-aware plans', text: 'Every itinerary is optimized around the budget you actually set.' },
  { icon: Compass, title: 'Your journey, editable', text: 'Regenerate days, tweak stays and keep every plan in one place.' },
]

const TESTIMONIALS = [
  {
    name: 'Ananya Sharma',
    role: 'Sample traveller',
    text: 'The agent workspace felt like watching a real travel team at work. Our 10-day Japan plan came back with trains, stays and a day-by-day flow we still follow.',
    trip: 'Japan · 10 days',
  },
  {
    name: 'Rohan Mehta',
    role: 'Sample traveller',
    text: 'I described our Swiss honeymoon in one sentence. The itinerary balanced trains, hotels and budget better than the agency quote we got.',
    trip: 'Switzerland · 7 days',
  },
  {
    name: 'Sara Khan',
    role: 'Sample traveller',
    text: 'Weather-aware planning is the killer feature — it moved our Kashmir trek days around rain forecasts automatically.',
    trip: 'Kashmir · 6 days',
  },
]

const FAQS = [
  {
    q: 'How does TripMate AI plan trips?',
    a: 'A LangGraph workflow runs specialist agents — flights, hotels, weather and itinerary — then a supervisor agent merges their outputs into a single travel plan.',
  },
  {
    q: 'Are flight prices and hotel bookings real?',
    a: 'Agents return real research and route intelligence, but live ticket inventory depends on provider coverage. When pricing is unavailable, the plan says so honestly rather than guessing.',
  },
  {
    q: 'Can I edit the generated itinerary?',
    a: 'Yes — plans are editable and you can ask the assistant to regenerate days, change stays or optimize the budget.',
  },
  {
    q: 'Which languages does it support?',
    a: 'The planner understands natural-language requests in English and can respond in the language you prefer.',
  },
  {
    q: 'Is my data private?',
    a: 'Your requests and itineraries are tied to your account. We never sell travel data.',
  },
]

const CATEGORIES = ['Beach Escape', 'Mountains & Adventure', 'City Break', 'Cultural Discovery', 'Luxury Retreat', 'Budget Explorer']

export default function MoreSections() {
  const [openFaq, setOpenFaq] = useState(0)

  return (
    <>
      {/* Why choose us */}
      <section id="about" className="bg-bg px-6 py-24">
        <SectionHeading
          eyebrow="Why TripMate"
          title="A travel team that never sleeps"
          subtitle="We combined editorial travel design with a LangGraph multi-agent backend — the result is planning that feels personal and precise."
        />
        <div className="mx-auto mt-14 grid max-w-6xl gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {WHY.map((w, i) => (
            <Reveal key={w.title} delay={i * 0.07}>
              <div className="group h-full rounded-2xl border border-navy/10 bg-card p-6 transition-all duration-300 hover:-translate-y-1 hover:border-teal/40 hover:shadow-xl hover:shadow-navy/5">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-navy/10 text-navy transition-colors group-hover:bg-teal group-hover:text-bg">
                  <w.icon size={20} />
                </div>
                <h3 className="font-display mt-4 text-lg font-semibold text-navy">{w.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-navy/60">{w.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Categories */}
      <section className="bg-beige/50 px-6 py-16">
        <div className="mx-auto max-w-6xl">
          <SectionHeading
            eyebrow="Travel Categories"
            title="Every kind of journey"
            subtitle="From silent beaches to silent peaks — pick a mood, let the agents do the rest."
          />
          <div className="mt-10 flex flex-wrap justify-center gap-3">
            {CATEGORIES.map((c) => (
              <Link
                key={c}
                to={`/discover?category=${encodeURIComponent(c)}`}
                className="rounded-full border border-navy/15 bg-card px-5 py-2.5 text-sm font-medium text-navy/70 transition-all hover:border-teal hover:bg-teal hover:text-bg"
              >
                {c}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials (sample) */}
      <section className="bg-bg px-6 py-24">
        <SectionHeading
          eyebrow="Traveller Stories"
          title="Loved by explorers"
          subtitle="Sample testimonials shown for design preview — real reviews will appear as the community grows."
        />
        <div className="mx-auto mt-14 grid max-w-6xl gap-6 md:grid-cols-3">
          {TESTIMONIALS.map((t, i) => (
            <Reveal key={t.name} delay={i * 0.1}>
              <figure className="flex h-full flex-col rounded-3xl border border-navy/10 bg-card p-7 shadow-sm">
                <div className="flex gap-1 text-teal">
                  {[...Array(5)].map((_, s) => (
                    <svg key={s} viewBox="0 0 20 20" className="h-4 w-4 fill-current"><path d="M10 1l2.6 5.6 6.1.7-4.5 4.2 1.2 6L10 14.5 4.6 17.5l1.2-6L1.3 7.3l6.1-.7L10 1z"/></svg>
                  ))}
                </div>
                <blockquote className="mt-4 flex-1 text-sm leading-relaxed text-navy/70">
                  “{t.text}”
                </blockquote>
                <figcaption className="mt-6 border-t border-navy/10 pt-4">
                  <p className="text-sm font-semibold text-navy">{t.name}</p>
                  <p className="text-xs text-navy/50">{t.role} · {t.trip}</p>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="bg-ink px-6 py-24">
        <SectionHeading
          dark
          eyebrow="FAQ"
          title="Questions, answered"
          subtitle="Everything you need to know about planning with AI agents."
        />
        <div className="mx-auto mt-12 max-w-3xl space-y-3">
          {FAQS.map((f, i) => {
            const open = openFaq === i
            return (
              <div key={f.q} className="overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04]">
                <button
                  onClick={() => setOpenFaq(open ? -1 : i)}
                  className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                >
                  <span className="font-display text-lg font-medium text-ivory">{f.q}</span>
                  <ChevronDown size={18} className={`shrink-0 text-ivory transition-transform duration-300 ${open ? 'rotate-180' : ''}`} />
                </button>
                <AnimatePresence initial={false}>
                  {open && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <p className="px-6 pb-5 text-sm leading-relaxed text-white/60">{f.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            )
          })}
        </div>
      </section>

      {/* CTA */}
      <section className="relative overflow-hidden bg-ink px-6 py-24">
        <div
          className="pointer-events-none absolute inset-0 opacity-30"
          style={{
            backgroundImage:
              'radial-gradient(circle at 20% 30%, rgba(255,255,255,0.14), transparent 40%), radial-gradient(circle at 80% 70%, rgba(255,255,255,0.08), transparent 40%)',
          }}
        />
        <div className="relative mx-auto max-w-3xl text-center">
          <h2 className="font-display text-4xl font-semibold text-ivory md:text-5xl">
            Ready for your next adventure?
          </h2>
          <p className="mt-4 text-lg text-white/65">
            Let your AI travel team plan the trip you’ve been dreaming about.
          </p>
          <div className="mt-9 flex flex-wrap justify-center gap-4">
            <Link
              to="/signup"
              className="rounded-full bg-ivory px-8 py-4 text-sm font-semibold text-black shadow-xl transition-all hover:bg-white"
            >
              Get Started Free
            </Link>
            <Link
              to="/plan-trip"
              className="rounded-full border border-white/25 px-8 py-4 text-sm font-semibold text-white transition-colors hover:bg-white/10"
            >
              Plan a Trip Now
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
