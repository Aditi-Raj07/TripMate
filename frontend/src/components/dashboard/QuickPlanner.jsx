import { useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { MapPin, CalendarDays, Wallet, Users, Plane, Sparkles } from 'lucide-react'
import { DESTINATIONS, FALLBACK_IMAGE } from '../../utils/destinations'

const EASE = [0.22, 1, 0.36, 1]
const CHIPS = ['Kashmir', 'Goa', 'Bali', 'Switzerland', 'Dubai']

const u = (id, w = 200) => `https://images.unsplash.com/${id}?q=70&w=${w}&auto=format&fit=crop`
/* Chips not present in DESTINATIONS get dedicated images here */
const CHIP_IMAGES = {
  Goa: u('photo-1512343879784-a960bf40e7f2'),
}
const chipImg = (name) =>
  DESTINATIONS.find((d) => d.name.toLowerCase().includes(name.toLowerCase()))?.image ||
  CHIP_IMAGES[name] ||
  FALLBACK_IMAGE
const imgFallback = (e) => { e.currentTarget.src = FALLBACK_IMAGE }

const inputCls =
  'w-full rounded-2xl border border-line bg-card px-4 py-3.5 pl-11 text-sm font-medium text-navy placeholder:text-navy/35 shadow-sm transition-all duration-300 focus:border-brand focus:outline-none focus:ring-4 focus:ring-brand/15 hover:border-navy/20'

export default function QuickPlanner() {
  const navigate = useNavigate()
  const destRef = useRef(null)
  const [form, setForm] = useState({ destination: '', dates: '', budget: '', travelers: '2' })

  const submit = (e) => {
    e.preventDefault()
    const prompt = [
      `Plan a trip to ${form.destination || 'my dream destination'}`,
      form.dates ? `around ${form.dates}` : '',
      `for ${form.travelers} travellers`,
      form.budget ? `with budget ₹${form.budget}` : '',
    ].filter(Boolean).join(' ')
    navigate(`/agent-workspace?prompt=${encodeURIComponent(prompt)}`)
  }

  const pick = (c) => {
    setForm((f) => ({ ...f, destination: c }))
    destRef.current?.focus()
  }

  return (
    <motion.section
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.8, ease: EASE }}
      className="relative overflow-hidden rounded-[28px] border border-line bg-card shadow-sm"
    >
      {/* Sky gradient wash + clouds */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-brand/[0.07] via-transparent to-orchid/[0.08]" />
      <div className="pointer-events-none absolute -right-16 -top-20 h-64 w-64 rounded-full bg-brand/10 blur-3xl" />
      <div className="pointer-events-none absolute -left-10 top-1/2 h-48 w-48 rounded-full bg-orchid/10 blur-3xl" />
      {/* dotted flight path */}
      <svg className="pointer-events-none absolute right-8 top-8 hidden h-28 w-40 opacity-40 md:block" viewBox="0 0 160 110" fill="none">
        <path d="M8 96 C 50 20, 110 10, 152 34" stroke="var(--color-brand)" strokeWidth="1.5" strokeDasharray="3 6" strokeLinecap="round" />
        <circle cx="152" cy="34" r="3" fill="var(--color-orchid)" />
      </svg>
      {/* floating plane */}
      <motion.div
        className="pointer-events-none absolute right-16 top-10 hidden text-brand/50 md:block"
        animate={{ x: [0, 26, 0], y: [0, -10, 0], rotate: [0, 8, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
      >
        <Plane size={22} />
      </motion.div>

      <div className="relative p-6 md:p-8">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.22em] text-brand">
              <Sparkles size={11} /> AI Trip Planner
            </p>
            <h2 className="mt-1.5 font-heading text-2xl font-bold text-navy md:text-3xl">Plan your next journey with AI</h2>
            <p className="mt-1 max-w-xl text-sm text-navy/55">
              Tell us where, when and how much — our agents build the flights, stays and day-by-day itinerary.
            </p>
          </div>
          {/* floating destination photos */}
          <div className="hidden items-center gap-2 lg:flex">
            {CHIPS.slice(0, 3).map((c, i) => (
              <motion.img
                key={c}
                src={chipImg(c)}
                onError={imgFallback}
                alt={c}
                loading="lazy"
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 + i * 0.08 }}
                className="h-12 w-12 rounded-full border-2 border-card object-cover shadow-md"
                style={{ marginLeft: i ? -10 : 0 }}
              />
            ))}
          </div>
        </div>

        <form onSubmit={submit} className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr_auto]">
          {[
            { key: 'destination', icon: MapPin, placeholder: 'Destination', ref: destRef },
            { key: 'dates', icon: CalendarDays, placeholder: 'Dates or month' },
            { key: 'budget', icon: Wallet, placeholder: 'Budget (₹)' },
          ].map((f) => (
            <label key={f.key} className="group relative block">
              <f.icon size={15} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-navy/30 transition-colors group-focus-within:text-brand" />
              <input
                ref={f.ref}
                className={inputCls}
                placeholder={f.placeholder}
                value={form[f.key]}
                onChange={(e) => setForm({ ...form, [f.key]: e.target.value })}
              />
            </label>
          ))}
          <label className="group relative block">
            <Users size={15} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-navy/30 transition-colors group-focus-within:text-brand" />
            <select
              className={`${inputCls} appearance-none pr-4`}
              value={form.travelers}
              onChange={(e) => setForm({ ...form, travelers: e.target.value })}
            >
              {[1, 2, 3, 4, 5, 6].map((n) => (
                <option key={n} value={n}>{n} traveller{n > 1 ? 's' : ''}</option>
              ))}
            </select>
          </label>
          <motion.button
            type="submit"
            whileTap={{ scale: 0.96 }}
            whileHover={{ scale: 1.03 }}
            className="rounded-2xl bg-gradient-to-r from-brand to-orchid px-7 py-3.5 text-sm font-bold text-white shadow-lg shadow-brand/30 transition-shadow hover:shadow-brand/50"
          >
            Plan My Trip
          </motion.button>
        </form>

        <div className="mt-5 flex flex-wrap items-center gap-2.5">
          <span className="text-[11px] font-semibold uppercase tracking-wider text-navy/35">Popular</span>
          {CHIPS.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => pick(c)}
              className={`group flex items-center gap-2 rounded-full border py-1.5 pl-1.5 pr-4 text-xs font-bold transition-all duration-300 ${
                form.destination === c
                  ? 'border-brand bg-brand/[0.08] text-brand'
                  : 'border-line bg-bg/60 text-navy/60 hover:-translate-y-0.5 hover:border-brand/40 hover:text-brand'
              }`}
            >
              <img src={chipImg(c)} onError={imgFallback} alt={c} loading="lazy" className="h-7 w-7 rounded-full object-cover" />
              {c}
            </button>
          ))}
        </div>
      </div>
    </motion.section>
  )
}
