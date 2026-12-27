import { useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import {
  MapPin, CalendarDays, Users, Wallet, Sparkles, ArrowRight, ArrowLeft,
  Mountain, Palmtree, Building2, Landmark, Utensils, Camera, Check,
} from 'lucide-react'

const STEPS = ['Destination & Dates', 'Travelers & Budget', 'Preferences']

const inputCls =
  'w-full rounded-xl border border-navy/10 bg-card px-4 py-3 text-sm text-navy placeholder:text-navy/35 focus:border-teal focus:outline-none focus:ring-2 focus:ring-teal/20 transition'

const VIBES = [
  { icon: Mountain, label: 'Mountains & adventure' },
  { icon: Palmtree, label: 'Beaches & relaxation' },
  { icon: Building2, label: 'City exploration' },
  { icon: Landmark, label: 'Culture & history' },
  { icon: Utensils, label: 'Food & markets' },
  { icon: Camera, label: 'Photography spots' },
]

const ACCOMMODATION = ['Hotel', 'Resort', 'Homestay', 'Hostel', 'Villa', 'Any']

export default function TripPlannerPage() {
  const [params] = useSearchParams()
  const navigate = useNavigate()
  const [step, setStep] = useState(0)
  const [form, setForm] = useState({
    destination: params.get('destination') || '',
    departure: '',
    start: '',
    end: '',
    travelers: '2',
    budget: '',
    vibes: [],
    accommodation: 'Any',
    notes: '',
  })

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }))
  const toggleVibe = (v) =>
    setForm((f) => ({
      ...f,
      vibes: f.vibes.includes(v) ? f.vibes.filter((x) => x !== v) : [...f.vibes, v],
    }))

  const next = () => setStep((s) => Math.min(s + 1, STEPS.length - 1))
  const back = () => setStep((s) => Math.max(s - 1, 0))

  const canNext =
    step === 0 ? form.destination.trim().length > 1 : step === 1 ? form.travelers && form.budget : true

  const submit = () => {
    const duration =
      form.start && form.end
        ? Math.max(1, Math.round((new Date(form.end) - new Date(form.start)) / 86400000) + 1)
        : null

    const prompt = [
      `Plan a ${duration ? `${duration}-day ` : ''}trip to ${form.destination}`,
      form.departure ? `from ${form.departure}` : '',
      form.start && form.end ? `from ${form.start} to ${form.end}` : '',
      `for ${form.travelers} travellers`,
      form.budget ? `with a total budget of ${form.budget}` : '',
      form.accommodation !== 'Any' ? `preferring ${form.accommodation.toLowerCase()} stays` : '',
      form.vibes.length ? `. We love ${form.vibes.map((v) => v.toLowerCase()).join(', ')}` : '',
      form.notes ? `. Special requirements: ${form.notes}` : '',
    ]
      .filter(Boolean)
      .join(' ')

    navigate(`/agent-workspace?prompt=${encodeURIComponent(prompt)}`)
  }

  return (
    <div className="mx-auto max-w-3xl">
      <div className="mb-8 text-center">
        <span className="text-xs font-semibold uppercase tracking-[0.2em] text-teal-dark">AI Trip Planner</span>
        <h1 className="font-display mt-2 text-4xl font-semibold text-navy">Shape your journey</h1>
        <p className="mt-2 text-navy/60">Three quick steps — then your AI agents take over.</p>
      </div>

      {/* Stepper */}
      <div className="mb-8 flex items-center justify-center gap-2">
        {STEPS.map((s, i) => (
          <div key={s} className="flex items-center gap-2">
            <div
              className={`flex h-8 w-8 items-center justify-center rounded-full text-xs font-bold transition-colors ${
                i < step ? 'bg-teal text-bg' : i === step ? 'bg-teal text-bg' : 'bg-navy/10 text-navy/40'
              }`}
            >
              {i < step ? <Check size={14} /> : i + 1}
            </div>
            <span className={`hidden text-xs font-medium sm:block ${i === step ? 'text-navy' : 'text-navy/40'}`}>
              {s}
            </span>
            {i < STEPS.length - 1 && <div className="mx-2 h-px w-8 bg-navy/15" />}
          </div>
        ))}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={step}
          initial={{ opacity: 0, x: 24 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -24 }}
          transition={{ duration: 0.3 }}
          className="rounded-3xl border border-navy/10 bg-card p-6 shadow-sm md:p-8"
        >
          {step === 0 && (
            <div className="space-y-5">
              <Field icon={MapPin} label="Where to?">
                <input className={inputCls} placeholder="Destination (e.g. Switzerland, Bali, Kashmir)" value={form.destination} onChange={set('destination')} autoFocus />
              </Field>
              <Field icon={MapPin} label="Departing from (optional)">
                <input className={inputCls} placeholder="e.g. New Delhi" value={form.departure} onChange={set('departure')} />
              </Field>
              <div className="grid gap-5 sm:grid-cols-2">
                <Field icon={CalendarDays} label="Start date">
                  <input type="date" className={inputCls} value={form.start} onChange={set('start')} />
                </Field>
                <Field icon={CalendarDays} label="End date">
                  <input type="date" className={inputCls} value={form.end} onChange={set('end')} min={form.start || undefined} />
                </Field>
              </div>
            </div>
          )}

          {step === 1 && (
            <div className="space-y-5">
              <Field icon={Users} label="Number of travellers">
                <select className={inputCls} value={form.travelers} onChange={set('travelers')}>
                  {[1, 2, 3, 4, 5, 6, 8, 10].map((n) => (
                    <option key={n} value={n}>{n} traveller{n > 1 ? 's' : ''}</option>
                  ))}
                  <option value="10+">10+ travellers</option>
                </select>
              </Field>
              <Field icon={Wallet} label="Total budget">
                <input className={inputCls} placeholder="e.g. ₹1,50,000" value={form.budget} onChange={set('budget')} />
              </Field>
              <Field icon={Building2} label="Accommodation preference">
                <div className="flex flex-wrap gap-2">
                  {ACCOMMODATION.map((a) => (
                    <button
                      key={a}
                      type="button"
                      onClick={() => setForm((f) => ({ ...f, accommodation: a }))}
                      className={`rounded-full px-4 py-2 text-xs font-semibold transition-all ${
                        form.accommodation === a ? 'bg-teal text-bg' : 'bg-bg text-navy/60 ring-1 ring-navy/10 hover:ring-teal'
                      }`}
                    >
                      {a}
                    </button>
                  ))}
                </div>
              </Field>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-6">
              <div>
                <p className="mb-3 text-sm font-semibold text-navy">What kind of experience?</p>
                <div className="grid gap-2.5 sm:grid-cols-2">
                  {VIBES.map((v) => {
                    const active = form.vibes.includes(v.label)
                    return (
                      <button
                        key={v.label}
                        type="button"
                        onClick={() => toggleVibe(v.label)}
                        className={`flex items-center gap-3 rounded-xl border p-3.5 text-left text-sm transition-all ${
                          active ? 'border-teal bg-teal/10 text-navy' : 'border-navy/10 text-navy/60 hover:border-teal/50'
                        }`}
                      >
                        <v.icon size={18} className={active ? 'text-teal-dark' : 'text-navy/35'} />
                        <span className="flex-1 font-medium">{v.label}</span>
                        {active && <Check size={15} className="text-teal-dark" />}
                      </button>
                    )
                  })}
                </div>
              </div>
              <div>
                <p className="mb-2 text-sm font-semibold text-navy">Anything else? (optional)</p>
                <textarea
                  rows={3}
                  className={`${inputCls} resize-none`}
                  placeholder="e.g. Honeymoon, travelling with kids, love street food, avoid early mornings…"
                  value={form.notes}
                  onChange={set('notes')}
                />
              </div>
            </div>
          )}

          {/* Nav buttons */}
          <div className="mt-8 flex items-center justify-between">
            <button
              type="button"
              onClick={back}
              disabled={step === 0}
              className="inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold text-navy/60 transition-colors hover:text-navy disabled:opacity-30"
            >
              <ArrowLeft size={15} /> Back
            </button>
            {step < STEPS.length - 1 ? (
              <button
                type="button"
                onClick={next}
                disabled={!canNext}
                className="inline-flex items-center gap-2 rounded-full bg-navy px-6 py-2.5 text-sm font-semibold text-bg transition-colors hover:bg-navy-soft disabled:opacity-40"
              >
                Continue <ArrowRight size={15} />
              </button>
            ) : (
              <button
                type="button"
                onClick={submit}
                className="group inline-flex items-center gap-2 rounded-full bg-teal px-7 py-3 text-sm font-semibold text-bg shadow-lg shadow-teal/25 transition-all hover:bg-teal-dark"
              >
                <Sparkles size={15} /> Start AI Planning
                <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" />
              </button>
            )}
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  )
}

function Field({ icon: Icon, label, children }) {
  return (
    <label className="block">
      <span className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-navy/50">
        <Icon size={13} /> {label}
      </span>
      {children}
    </label>
  )
}
