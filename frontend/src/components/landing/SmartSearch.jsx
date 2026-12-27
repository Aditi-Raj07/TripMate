import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { MapPin, CalendarDays, Users, Wallet, Sparkles, ArrowRight, Plane } from 'lucide-react'

const inputCls =
  'w-full rounded-xl border border-navy/10 bg-card px-4 py-3 text-sm text-navy placeholder:text-navy/35 focus:border-teal focus:outline-none focus:ring-2 focus:ring-teal/20 transition'

export default function SmartSearch() {
  const [form, setForm] = useState({
    destination: '',
    departure: '',
    start: '',
    end: '',
    travelers: '2',
    budget: '',
    vibe: '',
  })
  const navigate = useNavigate()

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }))

  const submit = (e) => {
    e.preventDefault()
    const parts = [
      `Plan a trip to ${form.destination || 'my dream destination'}`,
      form.departure ? `from ${form.departure}` : '',
      form.start && form.end ? `from ${form.start} to ${form.end}` : '',
      `for ${form.travelers || 2} travellers`,
      form.budget ? `with a budget of ${form.budget}` : '',
      form.vibe ? `. We love ${form.vibe}` : '',
    ].filter(Boolean)
    navigate(`/agent-workspace?prompt=${encodeURIComponent(parts.join(' '))}`)
  }

  return (
    <section id="search" className="relative -mt-16 z-20 px-6">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="mx-auto max-w-5xl"
      >
        <form
          onSubmit={submit}
          className="rounded-3xl border border-navy/10 bg-card/95 p-5 shadow-2xl shadow-navy/15 backdrop-blur-xl md:p-7"
        >
          <div className="mb-5 flex items-center gap-2">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-ai/10 text-ai">
              <Sparkles size={16} />
            </span>
            <div>
              <h3 className="font-display text-lg font-semibold text-navy">Smart Trip Search</h3>
              <p className="text-xs text-navy/50">Tell us about your dream trip — our agents take it from there.</p>
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            <label className="relative">
              <MapPin size={15} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-navy/35" />
              <input className={`${inputCls} pl-10`} placeholder="Destination" value={form.destination} onChange={set('destination')} />
            </label>
            <label className="relative">
              <Plane size={15} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 -rotate-45 text-navy/35" />
              <input className={`${inputCls} pl-10`} placeholder="Departure city" value={form.departure} onChange={set('departure')} />
            </label>
            <label className="relative">
              <CalendarDays size={15} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-navy/35" />
              <input type="date" className={inputCls} value={form.start} onChange={set('start')} />
            </label>
            <label className="relative">
              <CalendarDays size={15} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-navy/35" />
              <input type="date" className={inputCls} value={form.end} onChange={set('end')} />
            </label>
            <label className="relative">
              <Users size={15} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-navy/35" />
              <select className={inputCls} value={form.travelers} onChange={set('travelers')}>
                {[1, 2, 3, 4, 5, 6].map((n) => (
                  <option key={n} value={n}>{n} traveller{n > 1 ? 's' : ''}</option>
                ))}
                <option value="7+">7+ travellers</option>
              </select>
            </label>
            <label className="relative">
              <Wallet size={15} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-navy/35" />
              <input className={`${inputCls} pl-10`} placeholder="Budget (e.g. ₹1,00,000)" value={form.budget} onChange={set('budget')} />
            </label>
          </div>

          <div className="mt-3">
            <input
              className={inputCls}
              placeholder="Travel preferences — e.g. mountains, adventure, scenic train journeys, vegetarian food…"
              value={form.vibe}
              onChange={set('vibe')}
            />
          </div>

          <div className="mt-5 flex flex-col items-stretch justify-between gap-3 sm:flex-row sm:items-center">
            <p className="text-xs text-navy/45">
              Or just describe your trip naturally in the AI workspace.
            </p>
            <button
              type="submit"
              className="group inline-flex items-center justify-center gap-2 rounded-full bg-sage-soft px-7 py-3.5 text-sm font-semibold text-pine shadow-lg shadow-fern/25 transition-all duration-300 hover:bg-mint hover:shadow-fern/35"
            >
              <Sparkles size={16} className="text-ivory" />
              Plan with AI Agents
              <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" />
            </button>
          </div>
        </form>
      </motion.div>
    </section>
  )
}
