import { useRef, useState } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { MapPin } from 'lucide-react'
import { FALLBACK_IMAGE } from '../../utils/destinations'

const u = (id, w = 900) =>
  `https://images.unsplash.com/${id}?q=80&w=${w}&auto=format&fit=crop`

const PHOTOS = [
  {
    src: u('photo-1496442226666-8d4d0e62e6e9'),
    alt: 'New York City skyline at sunset',
    label: 'New York',
    className: 'lg:col-start-1 lg:row-start-1 lg:mt-10',
    aspect: 'aspect-[3/4]',
  },
  {
    src: u('photo-1433086966358-54859d0ed716'),
    alt: 'Traveler beside a misty waterfall',
    label: 'Waterfall Trail',
    className: 'lg:col-start-2 lg:row-start-1 lg:-mt-6',
    aspect: 'aspect-[4/5]',
  },
  {
    src: u('photo-1510414842594-a61c69b5ae57'),
    alt: 'Aerial view of a tropical beach',
    label: 'Island Escape',
    className: 'lg:col-start-3 lg:row-start-1 lg:mt-16',
    aspect: 'aspect-[3/4]',
  },
  {
    src: u('photo-1507608616759-54f48f0af0ee'),
    alt: 'Hot air balloons floating over mountains',
    label: 'Cappadocia Skies',
    className: 'lg:col-start-2 lg:row-start-2 lg:-mt-24',
    aspect: 'aspect-[16/10]',
  },
]

function PhotoCard({ photo, index }) {
  const [src, setSrc] = useState(photo.src)
  return (
    <motion.figure
      initial={{ opacity: 0, y: 48 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.8, delay: index * 0.12, ease: [0.22, 1, 0.36, 1] }}
      className={`group relative overflow-hidden rounded-[26px] shadow-[0_30px_60px_rgba(0,0,0,0.45)] ${photo.className} ${photo.aspect}`}
    >
      <img
        src={src}
        alt={photo.alt}
        loading="lazy"
        onError={() => setSrc((s) => (s === FALLBACK_IMAGE ? s : FALLBACK_IMAGE))}
        className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-abyss/60 via-transparent to-transparent" />
      <figcaption className="absolute bottom-4 left-5 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-white/90">
        <MapPin size={12} /> {photo.label}
      </figcaption>
    </motion.figure>
  )
}

export default function JourneySection() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const bgY = useTransform(scrollYProgress, [0, 1], ['-8%', '8%'])

  return (
    <section id="journey" ref={ref} className="relative overflow-hidden bg-abyss px-5 py-24 sm:px-6 sm:py-32">
      {/* Blurred scenic backdrop */}
      <motion.div style={{ y: bgY }} className="absolute inset-0 -z-0">
        <img
          src={u('photo-1470071459604-3b5ec3a7fe05', 1600)}
          alt=""
          aria-hidden="true"
          className="h-[116%] w-full scale-105 object-cover opacity-25 blur-[3px]"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-abyss via-abyss/70 to-abyss" />
      </motion.div>

      <div className="relative mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7 }}
          className="mx-auto max-w-2xl text-center"
        >
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-brand">Stories</span>
          <h2 className="font-heading mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl md:text-[2.75rem] md:leading-[1.1]">
            Your Journey
          </h2>
          <p className="mt-4 text-base leading-relaxed text-white/60 sm:text-lg">
            Every destination has a story. Discover unforgettable places and turn your
            travel dreams into memories.
          </p>
        </motion.div>

        {/* Photo collage with travel route */}
        <div className="relative mt-16">
          {/* Dashed route SVG */}
          <svg
            className="pointer-events-none absolute inset-0 hidden h-full w-full lg:block"
            viewBox="0 0 1200 620"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <motion.path
              d="M 180 480 C 320 380, 420 560, 560 430 S 820 240, 980 300"
              fill="none"
              stroke="url(#routeGrad)"
              strokeWidth="2.5"
              strokeDasharray="8 10"
              strokeLinecap="round"
              initial={{ pathLength: 0, opacity: 0 }}
              whileInView={{ pathLength: 1, opacity: 1 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 2.2, ease: 'easeInOut' }}
            />
            <defs>
              <linearGradient id="routeGrad" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#3563F6" />
                <stop offset="100%" stopColor="#8065F6" />
              </linearGradient>
            </defs>
          </svg>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:grid-rows-2 lg:gap-6">
            {PHOTOS.map((p, i) => (
              <PhotoCard key={p.label} photo={p} index={i} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
