import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Sparkles, Send, Check } from 'lucide-react'
import { FALLBACK_IMAGE } from '../../utils/destinations'

const u = (id, w = 800) =>
  `https://images.unsplash.com/${id}?q=80&w=${w}&auto=format&fit=crop`

const COLLAGE = [
  { src: u('photo-1540541338287-41700207dee6'), alt: 'Luxury tropical resort pool', className: 'col-span-2 aspect-[16/9]', pos: '' },
  { src: u('photo-1502680390469-be75c86b636f'), alt: 'Surfing ocean waves', className: 'aspect-square', pos: 'md:-mt-10' },
  { src: u('photo-1552832230-c0197dd311b5'), alt: 'The Colosseum in Rome', className: 'aspect-[4/3]', pos: 'md:mt-6' },
  { src: u('photo-1441974231531-c6227db76b6e'), alt: 'Sunlight through a forest', className: 'col-span-2 aspect-[21/9]', pos: 'md:-mt-8' },
]

const STEPS = [
  { n: '01', text: 'Tell us your travel preferences.' },
  { n: '02', text: 'Let AI plan your journey.' },
  { n: '03', text: 'Explore your personalized itinerary.' },
]

function CollageImage({ src, alt, className, pos }) {
  const [img, setImg] = useState(src)
  return (
    <motion.div
      initial={{ opacity: 0, y: 30, scale: 0.97 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className={`group relative overflow-hidden rounded-3xl ${className} ${pos}`}
    >
      <img
        src={img}
        alt={alt}
        loading="lazy"
        onError={() => setImg((s) => (s === FALLBACK_IMAGE ? s : FALLBACK_IMAGE))}
        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
      />
    </motion.div>
  )
}

export default function HowItWorks() {
  const [query, setQuery] = useState('')
  const navigate = useNavigate()

  const submit = (e) => {
    e.preventDefault()
    const text = query.trim()
    if (!text) return
    navigate(`/agent-workspace?prompt=${encodeURIComponent(text)}`)
  }

  return (
    <section id="how-it-works" className="relative overflow-hidden bg-abyss px-5 py-24 sm:px-6 sm:py-32">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -left-40 top-20 h-96 w-96 rounded-full bg-brand/15 blur-[120px]" />
        <div className="absolute -right-40 bottom-20 h-96 w-96 rounded-full bg-orchid/15 blur-[120px]" />
      </div>

      <div className="relative mx-auto grid max-w-7xl gap-14 lg:grid-cols-2 lg:gap-10">
        {/* Left — editorial copy */}
        <div className="flex flex-col justify-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.18em] text-white/70">
              <Sparkles size={12} className="text-brand" /> Simple Process
            </span>
            <h2 className="font-heading mt-6 text-4xl font-bold tracking-tight text-white sm:text-5xl md:text-6xl md:leading-[1.05]">
              How It Works
            </h2>
            <h3 className="font-heading mt-6 text-2xl font-bold tracking-tight text-white/90 sm:text-[1.7rem]">
              Tell us what you dream of.
              <br />
              <span className="text-gradient-brand">We'll handle the rest.</span>
            </h3>
            <p className="mt-5 max-w-lg text-base leading-relaxed text-white/55 sm:text-lg">
              Just describe your ideal trip. TripMate AI understands your preferences,
              explores destinations, and helps organize your complete travel experience.
            </p>
          </motion.div>

          <div className="mt-10 space-y-5">
            {STEPS.map((s, i) => (
              <motion.div
                key={s.n}
                initial={{ opacity: 0, x: -24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.55, delay: i * 0.12 }}
                className="flex items-center gap-5"
              >
                <span className="font-heading text-sm font-bold text-brand">{s.n}</span>
                <span className="h-px flex-1 bg-gradient-to-r from-brand/50 to-transparent" />
                <span className="flex items-center gap-2.5 text-[15px] font-medium text-white/75">
                  <Check size={15} className="text-brand" /> {s.text}
                </span>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Right — collage + chat */}
        <div className="relative">
          <div className="grid grid-cols-2 gap-4 md:gap-5">
            {COLLAGE.map((c, i) => (
              <CollageImage key={c.alt} {...c} />
            ))}
          </div>

          {/* Floating AI chat input */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="relative mx-auto -mt-10 max-w-md px-4 sm:-mt-14"
          >
            <div className="rounded-2xl bg-gradient-to-r from-brand via-orchid to-amber-400 p-[1.5px] shadow-[0_20px_60px_rgba(0,0,0,0.5)]">
              <form
                onSubmit={submit}
                className="flex items-center gap-3 rounded-2xl bg-abyss/90 px-4 py-3 backdrop-blur-xl"
              >
                <Sparkles size={18} className="shrink-0 text-brand" />
                <input
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Ask anything about your next trip..."
                  aria-label="Ask TripMate AI"
                  className="min-w-0 flex-1 bg-transparent text-sm text-white placeholder:text-white/35 focus:outline-none"
                />
                <button
                  type="submit"
                  aria-label="Send"
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-brand to-orchid text-white transition-transform hover:scale-105"
                >
                  <Send size={15} />
                </button>
              </form>
            </div>
            <p className="mt-3 text-center text-[11px] text-white/35">
              Powered by the same multi-agent pipeline behind the scenes.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
