import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight, Clock, Wallet, MapPin } from 'lucide-react'
import SectionHeading from '../common/SectionHeading'

const DAYS = [
  {
    day: 'Day 01',
    title: 'Arrival in Bali',
    image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?q=80&w=800&auto=format&fit=crop',
    activities: ['Airport transfer to Ubud villa', 'Tegallalang rice terrace walk', 'Sunset at Campuhan Ridge', 'Welcome dinner at Locavore'],
    cost: '₹8,500',
  },
  {
    day: 'Day 02',
    title: 'Temples & Culture',
    image: 'https://images.unsplash.com/photo-1518548419970-58e3b4079ab2?q=80&w=800&auto=format&fit=crop',
    activities: ['Tirta Empul water purification', 'Tegenungan waterfall swim', 'Traditional Balinese cooking class', 'Legian beach evening'],
    cost: '₹6,200',
  },
  {
    day: 'Day 03',
    title: 'Island Hopping',
    image: 'https://images.unsplash.com/photo-1555400038-63f5ba517a47?q=80&w=800&auto=format&fit=crop',
    activities: ['Fast boat to Nusa Penida', 'Kelingking Beach viewpoint', 'Snorkelling with manta rays', 'Beach club sunset in Uluwatu'],
    cost: '₹12,400',
  },
]

export default function SampleItinerary() {
  return (
    <section className="bg-bg px-6 py-24">
      <SectionHeading
        eyebrow="Sample Itinerary"
        title="A taste of what your agents deliver"
        subtitle="Every plan blends logistics, experiences and budget — like this 3-day Bali preview."
      />
      <div className="mx-auto mt-14 grid max-w-6xl gap-6 lg:grid-cols-3">
        {DAYS.map((d, i) => (
          <motion.article
            key={d.day}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.6, delay: i * 0.12 }}
            className="overflow-hidden rounded-3xl border border-navy/10 bg-card shadow-sm"
          >
            <div className="relative h-48 overflow-hidden">
              <img src={d.image} alt={d.title} loading="lazy" className="h-full w-full object-cover" />
              <span className="absolute left-4 top-4 rounded-full bg-ink/80 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-ivory backdrop-blur">
                {d.day}
              </span>
            </div>
            <div className="p-5">
              <h3 className="font-display text-xl font-semibold text-navy">{d.title}</h3>
              <ul className="mt-4 space-y-2.5">
                {d.activities.map((a) => (
                  <li key={a} className="flex items-start gap-2.5 text-sm text-navy/70">
                    <MapPin size={15} className="mt-0.5 shrink-0 text-teal-dark" />
                    {a}
                  </li>
                ))}
              </ul>
              <div className="mt-5 flex items-center justify-between border-t border-navy/10 pt-4">
                <span className="flex items-center gap-1.5 text-xs text-navy/50">
                  <Clock size={13} /> ~8 hrs
                </span>
                <span className="flex items-center gap-1.5 text-sm font-semibold text-navy">
                  <Wallet size={14} className="text-teal-dark" /> {d.cost}
                </span>
              </div>
            </div>
          </motion.article>
        ))}
      </div>
      <div className="mt-10 text-center">
        <Link
          to="/plan-trip"
          className="group inline-flex items-center gap-2 rounded-full bg-navy px-8 py-3.5 text-sm font-semibold text-bg transition-colors hover:bg-navy-soft"
        >
          View Full Itinerary
          <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" />
        </Link>
      </div>
    </section>
  )
}
