import { useEffect, useRef, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Send, Plane, Building2, CloudSun, Map, Workflow, CheckCircle2,
  AlertCircle, ArrowRight, RotateCcw, Save, Sparkles, Clock, Loader2,
  FileText, WifiOff, ServerCrash, ListChecks, Hotel, Sun,
} from 'lucide-react'
import { planTrip, saveResult, saveTrip } from '../services/tripService'
import { uid } from '../utils/format'
import Markdown from '../components/common/Markdown'
import { DESTINATIONS } from '../utils/destinations'

const WORKFLOW_AGENTS = [
  { key: 'flight', name: 'Flight Agent', icon: Plane, output: 'flight_results', desc: 'Routes, airlines, fares' },
  { key: 'hotel', name: 'Hotel Agent', icon: Building2, output: 'hotel_results', desc: 'Stays & accommodation' },
  { key: 'weather', name: 'Weather Agent', icon: CloudSun, output: 'weather_results', desc: 'Conditions & forecast' },
  { key: 'itinerary', name: 'Itinerary Agent', icon: Map, output: 'itinerary', desc: 'Day-by-day plan' },
  { key: 'supervisor', name: 'Supervisor Agent', icon: Workflow, output: 'answer', desc: 'Final merged response', center: true },
]

const SUGGESTIONS = [
  '7-day Japan itinerary under ₹2L',
  'Romantic 5-day Goa getaway',
  '10-day Kashmir road trip',
]

const STATUS_META = {
  idle: { label: 'Waiting', cls: 'text-navy/35' },
  running: { label: 'Running', cls: 'text-teal' },
  done: { label: 'Completed', cls: 'text-teal' },
  empty: { label: 'No output', cls: 'text-navy/35' },
}

function describeError(e, fallback) {
  // Axios network failure — backend unreachable or timed out.
  if (!e.response || e.code === 'ECONNABORTED') {
    return {
      kind: 'network',
      title: "Can't reach the TripMate backend",
      message:
        'The planning service at localhost:8000 did not respond. Make sure the FastAPI server is running, then try again.',
    }
  }
  const status = e.response?.status
  if (status >= 500) {
    return {
      kind: 'backend',
      title: `Backend error (${status})`,
      message: e.response?.data?.error || e.response?.data?.detail || fallback || 'The server failed while planning your trip.',
    }
  }
  return {
    kind: 'agent',
    title: 'Planning failed',
    message: e.response?.data?.error || e.message || fallback || 'The agent pipeline could not complete this request.',
  }
}

export default function AgentWorkspacePage() {
  const [params, setParams] = useSearchParams()
  const [messages, setMessages] = useState([]) // {role, content}
  const [input, setInput] = useState('')
  const [running, setRunning] = useState(false)
  const [result, setResult] = useState(null)
  const [threadId, setThreadId] = useState(null)
  const [error, setError] = useState(null)
  const [saved, setSaved] = useState(false)
  const bottomRef = useRef(null)
  const autoRan = useRef(false)
  const lastRequest = useRef(null)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, result, running])

  const run = async (text, tid = threadId) => {
    if (!text.trim() || running) return
    lastRequest.current = text
    setRunning(true)
    setError(null)
    setSaved(false)
    setResult(null)
    setMessages((m) => [...m, { role: 'user', content: text }])

    try {
      const res = await planTrip(text, tid)
      if (!res.success) throw new Error(res.error || 'Planning failed')

      setThreadId(res.thread_id)
      setResult(res)
      saveResult(res.thread_id, res)
      setMessages((m) => [...m, { role: 'assistant', content: res.answer }])
    } catch (e) {
      setError(describeError(e, 'Something went wrong'))
      setMessages((m) => m.slice(0, -1))
    } finally {
      setRunning(false)
    }
  }

  const retry = () => {
    if (lastRequest.current) run(lastRequest.current, threadId)
  }

  // Auto-run when arriving with ?prompt=
  useEffect(() => {
    const prompt = params.get('prompt')
    if (prompt && !autoRan.current) {
      autoRan.current = true
      setParams({}, { replace: true })
      run(prompt)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const saveCurrentTrip = () => {
    if (!result) return
    const firstLine = messages.find((m) => m.role === 'user')?.content || 'AI trip'
    const destMatch = firstLine.match(/trip to ([^,.]+)/i)
    const dest = (destMatch?.[1] || 'Custom destination').trim()
    const img =
      DESTINATIONS.find((d) => dest.toLowerCase().includes(d.name.toLowerCase()))?.image ||
      DESTINATIONS[0].image
    saveTrip({
      id: uid('trip'),
      threadId: result.thread_id,
      destination: dest.replace(/\b\w/g, (c) => c.toUpperCase()),
      startDate: new Date().toISOString(),
      endDate: new Date(Date.now() + 7 * 864e5).toISOString(),
      travelers: 2,
      status: 'Planned',
      image: img,
      createdAt: new Date().toISOString(),
    })
    setSaved(true)
  }

  const statusFor = (agent) => {
    if (!result) return running ? 'running' : 'idle'
    const val = result[agent.output]
    return val && String(val).trim() ? 'done' : 'empty'
  }

  const doneCount = result
    ? WORKFLOW_AGENTS.filter((a) => statusFor(a) === 'done').length
    : 0

  return (
    <div className="mx-auto flex max-w-7xl flex-col gap-6 lg:h-[calc(100vh-7rem)]">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="font-display text-3xl font-semibold text-navy">Agent Workspace</h1>
          <p className="text-sm text-navy/55">
            Watch the LangGraph pipeline run — flights, stays, weather, itinerary, final plan.
          </p>
        </div>
        <div className="flex items-center gap-2">
          {threadId && (
            <button
              onClick={() => { setMessages([]); setResult(null); setThreadId(null); setError(null); setSaved(false) }}
              className="inline-flex items-center gap-1.5 rounded-full border border-line bg-card px-4 py-2 text-xs font-semibold text-navy/60 transition-colors hover:border-navy/30 hover:text-navy"
            >
              <RotateCcw size={13} /> New conversation
            </button>
          )}
          {result && !saved && (
            <button
              onClick={saveCurrentTrip}
              className="inline-flex items-center gap-1.5 rounded-full bg-navy px-4 py-2 text-xs font-semibold text-bg transition-colors hover:bg-navy-soft"
            >
              <Save size={13} /> Save trip
            </button>
          )}
          {saved && (
            <Link
              to="/my-trips"
              className="inline-flex items-center gap-1.5 rounded-full bg-teal px-4 py-2 text-xs font-semibold text-bg transition-colors hover:bg-teal-dark"
            >
              Saved ✓ View trips
            </Link>
          )}
        </div>
      </div>

      <div className="grid flex-1 gap-6 lg:grid-cols-[320px_1fr] lg:min-h-0">
        {/* Agent pipeline panel */}
        <aside className="order-2 lg:order-1">
          <div className="flex h-full flex-col rounded-3xl border border-line bg-card p-5">
            <div className="flex items-center justify-between">
              <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-navy/50">
                <Workflow size={14} className="text-teal" /> Live pipeline
              </p>
              {result && (
                <span className="rounded-full bg-teal/10 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-teal">
                  {doneCount}/{WORKFLOW_AGENTS.length} done
                </span>
              )}
            </div>
            <p className="mt-1.5 text-[11px] leading-relaxed text-navy/40">
              {running
                ? 'Agents are executing on the backend…'
                : result
                  ? `Completed · ${result.llm_calls ?? '—'} LLM calls`
                  : 'Waiting for your request'}
            </p>

            {/* Progress track */}
            <div className="mt-4 h-1 overflow-hidden rounded-full bg-navy/10">
              <motion.div
                className="h-full rounded-full bg-teal"
                animate={{ width: result ? `${(doneCount / WORKFLOW_AGENTS.length) * 100}%` : running ? '35%' : '0%' }}
                transition={{ duration: 0.6, ease: 'easeOut' }}
              />
            </div>

            {error && (
              <div className="mt-4 flex items-start gap-2.5 rounded-xl border border-red-500/25 bg-red-500/5 px-3 py-2.5 text-[11px] leading-relaxed text-red-500">
                <AlertCircle size={14} className="mt-0.5 shrink-0" />
                <span>Last request failed — agent states reset. See the chat for details.</span>
              </div>
            )}

            <div className="relative mt-5 flex-1 space-y-2.5">
              <div className="absolute bottom-6 left-[27px] top-6 w-px bg-line" />
              {WORKFLOW_AGENTS.map((a) => {
                const status = statusFor(a)
                const meta = STATUS_META[status]
                const Icon = a.icon
                return (
                  <motion.div
                    key={a.key}
                    animate={status === 'running' ? { scale: [1, 1.015, 1] } : {}}
                    transition={{ repeat: status === 'running' ? Infinity : 0, duration: 1.4 }}
                    className={`relative flex items-center gap-3 rounded-2xl border p-3 transition-colors ${
                      a.center
                        ? 'border-teal/30 bg-teal/5'
                        : 'border-line bg-bg/60'
                    } ${status === 'running' ? 'border-teal/50 bg-teal/10' : ''} ${
                      status === 'done' ? 'border-teal/20' : ''
                    }`}
                  >
                    <span
                      className={`relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition-colors ${
                        status === 'done' || status === 'running'
                          ? 'bg-teal/15 text-teal'
                          : 'bg-navy/5 text-navy/35'
                      }`}
                    >
                      {status === 'running' ? (
                        <Loader2 size={17} className="animate-spin" />
                      ) : status === 'done' ? (
                        <CheckCircle2 size={18} />
                      ) : (
                        <Icon size={16} />
                      )}
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className={`truncate text-sm font-semibold ${status === 'idle' || status === 'empty' ? 'text-navy/45' : 'text-navy'}`}>
                        {a.name}
                      </p>
                      <p className="truncate text-[11px] text-navy/40">
                        {status === 'running' ? 'Executing…' : status === 'done' ? 'Completed' : status === 'empty' ? 'No output returned' : a.desc}
                      </p>
                    </div>
                    <span className={`flex shrink-0 items-center gap-1 text-[10px] font-semibold uppercase tracking-wider ${meta.cls}`}>
                      {status === 'running' && <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-teal" />}
                      {meta.label}
                    </span>
                  </motion.div>
                )
              })}
            </div>
          </div>
        </aside>

        {/* Conversation + outputs */}
        <section className="order-1 flex min-h-[60vh] flex-col overflow-hidden rounded-3xl border border-line bg-card lg:order-2 lg:min-h-0">
          {/* Messages */}
          <div className="flex-1 space-y-4 overflow-y-auto p-5 dark-scroll lg:p-6">
            {messages.length === 0 && !running && (
              <div className="flex h-full flex-col items-center justify-center py-8 text-center">
                <motion.span
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  className="flex h-16 w-16 items-center justify-center rounded-2xl bg-teal/10 text-teal"
                >
                  <Sparkles size={28} />
                </motion.span>
                <h2 className="font-display mt-5 text-2xl font-semibold text-navy">Describe your dream trip</h2>
                <p className="mt-2 max-w-md text-sm leading-relaxed text-navy/55">
                  e.g. “I want to travel to Switzerland for 7 days with my friends. Our total budget
                  is ₹1,50,000. We love mountains, adventure and scenic train journeys.”
                </p>
                <div className="mt-6 flex flex-wrap justify-center gap-2">
                  {SUGGESTIONS.map((s) => (
                    <button
                      key={s}
                      onClick={() => run(s)}
                      className="rounded-full border border-line bg-bg px-4 py-2 text-xs font-medium text-navy/60 transition-all hover:-translate-y-0.5 hover:border-teal/50 hover:text-teal"
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <AnimatePresence>
              {messages.map((m, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  {m.role === 'user' ? (
                    <div className="max-w-[85%] whitespace-pre-wrap rounded-2xl rounded-br-sm bg-navy px-5 py-3.5 text-sm leading-relaxed text-bg">
                      {m.content}
                    </div>
                  ) : (
                    <div className="max-w-[90%] rounded-2xl rounded-bl-sm bg-surface px-5 py-3.5 ring-1 ring-line">
                      <Markdown text={m.content} />
                    </div>
                  )}
                </motion.div>
              ))}
            </AnimatePresence>

            {running && (
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex items-center gap-3"
              >
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-teal/10 text-teal">
                  <Workflow size={16} />
                </span>
                <div className="rounded-2xl rounded-bl-sm bg-surface px-4 py-3 ring-1 ring-line">
                  <span className="flex items-center gap-1.5">
                    {[0, 1, 2].map((d) => (
                      <motion.span
                        key={d}
                        className="h-1.5 w-1.5 rounded-full bg-teal"
                        animate={{ y: [0, -4, 0], opacity: [0.4, 1, 0.4] }}
                        transition={{ repeat: Infinity, duration: 1, delay: d * 0.15 }}
                      />
                    ))}
                  </span>
                  <p className="mt-1.5 text-[11px] text-navy/45">AI agents are planning your trip — this can take a minute…</p>
                </div>
              </motion.div>
            )}

            {error && (
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                className="rounded-2xl border border-red-500/30 bg-red-500/5 p-4"
              >
                <div className="flex items-start gap-3">
                  {error.kind === 'network' ? (
                    <WifiOff size={18} className="mt-0.5 shrink-0 text-red-500" />
                  ) : error.kind === 'backend' ? (
                    <ServerCrash size={18} className="mt-0.5 shrink-0 text-red-500" />
                  ) : (
                    <AlertCircle size={18} className="mt-0.5 shrink-0 text-red-500" />
                  )}
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-semibold text-red-500">{error.title}</p>
                    <p className="mt-0.5 text-sm leading-relaxed text-navy/70">{error.message}</p>
                  </div>
                  <button
                    onClick={retry}
                    className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-red-500/30 px-3.5 py-1.5 text-xs font-semibold text-red-500 transition-colors hover:bg-red-500/10"
                  >
                    <RotateCcw size={12} /> Retry
                  </button>
                </div>
              </motion.div>
            )}

            {/* Agent output panels */}
            {result && (
              <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="space-y-4 pt-2">
                <OutputTabs result={result} />
                <Link
                  to={`/itinerary/${result.thread_id}`}
                  className="group flex items-center justify-between rounded-2xl bg-gradient-to-r from-forest to-ink p-5 text-ivory transition-transform hover:scale-[1.01]"
                >
                  <div>
                    <p className="font-display text-lg font-semibold">View as itinerary</p>
                    <p className="text-xs text-ivory/60">Open the formatted trip plan page</p>
                  </div>
                  <ArrowRight size={20} className="transition-transform group-hover:translate-x-1" />
                </Link>
              </motion.div>
            )}
            <div ref={bottomRef} />
          </div>

          {/* Input */}
          <form
            onSubmit={(e) => {
              e.preventDefault()
              run(input)
              setInput('')
            }}
            className="border-t border-line bg-card/60 p-4"
          >
            <div className="flex items-end gap-3">
              <textarea
                rows={1}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && !e.shiftKey) {
                    e.preventDefault()
                    run(input)
                    setInput('')
                  }
                }}
                placeholder={threadId ? 'Ask a follow-up or refine the trip…' : 'Describe your trip…'}
                className="max-h-32 flex-1 resize-none rounded-2xl border border-line bg-bg px-4 py-3 text-sm text-navy placeholder:text-navy/35 transition-colors focus:border-teal focus:outline-none focus:ring-2 focus:ring-teal/20"
              />
              <motion.button
                type="submit"
                disabled={running || !input.trim()}
                whileTap={{ scale: 0.9 }}
                whileHover={input.trim() && !running ? { scale: 1.06 } : {}}
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-teal text-bg shadow-sm transition-colors hover:bg-teal-dark disabled:opacity-40"
                aria-label="Send message"
              >
                <Send size={17} />
              </motion.button>
            </div>
            <p className="mt-2 text-[11px] text-navy/35">
              Requests run through the real FastAPI + LangGraph backend. Follow-ups continue the same agent thread.
            </p>
          </form>
        </section>
      </div>
    </div>
  )
}

function OutputTabs({ result }) {
  const [tab, setTab] = useState('answer')
  const tabs = [
    { key: 'answer', label: 'Final Plan', icon: FileText, value: result.answer },
    { key: 'itinerary', label: 'Itinerary', icon: ListChecks, value: result.itinerary },
    { key: 'flights', label: 'Flights', icon: Plane, value: result.flight_results },
    { key: 'hotels', label: 'Hotels', icon: Hotel, value: result.hotel_results },
    { key: 'weather', label: 'Weather', icon: Sun, value: result.weather_results },
  ]
  const active = tabs.find((t) => t.key === tab)

  return (
    <div className="overflow-hidden rounded-2xl border border-line bg-card">
      <div className="flex gap-1 overflow-x-auto border-b border-line bg-bg/60 px-2 dark-scroll">
        {tabs.map((t) => {
          const Icon = t.icon
          const on = tab === t.key
          return (
            <button
              key={t.key}
              onClick={() => setTab(t.key)}
              className={`flex whitespace-nowrap items-center gap-1.5 border-b-2 px-4 py-2.5 text-xs font-semibold transition-colors ${
                on ? 'border-teal text-teal' : 'border-transparent text-navy/50 hover:text-navy'
              }`}
            >
              <Icon size={13} />
              {t.label}
            </button>
          )
        })}
      </div>
      <div className="max-h-[480px] overflow-auto p-5 dark-scroll">
        {active?.value ? (
          <Markdown text={active.value} className="text-sm" />
        ) : (
          <p className="flex items-center gap-2 text-sm text-navy/45">
            <Clock size={14} /> No output returned for this stage.
          </p>
        )}
      </div>
    </div>
  )
}
