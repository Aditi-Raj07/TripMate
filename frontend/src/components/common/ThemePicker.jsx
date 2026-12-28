import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Check, Palette } from 'lucide-react'
import { useTheme } from '../../context/ThemeContext'

const EASE = [0.22, 1, 0.36, 1]

export default function ThemePicker({ className = '' }) {
  const { theme, themes, setTheme } = useTheme()
  const [open, setOpen] = useState(false)
  const ref = useRef(null)

  useEffect(() => {
    if (!open) return
    const onDown = (e) => { if (ref.current && !ref.current.contains(e.target)) setOpen(false) }
    const onKey = (e) => { if (e.key === 'Escape') setOpen(false) }
    document.addEventListener('mousedown', onDown)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('mousedown', onDown)
      document.removeEventListener('keydown', onKey)
    }
  }, [open])

  return (
    <div ref={ref} className={`relative ${className}`}>
      <button
        onClick={() => setOpen((v) => !v)}
        aria-label="Choose theme"
        aria-expanded={open}
        aria-haspopup="dialog"
        className="flex h-9 w-9 items-center justify-center rounded-full text-navy/55 transition-colors hover:bg-navy/[0.06] hover:text-navy"
      >
        <Palette size={17} />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            role="dialog"
            aria-label="Choose your theme"
            initial={{ opacity: 0, y: 10, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.97 }}
            transition={{ duration: 0.22, ease: EASE }}
            className="absolute right-0 top-11 z-50 w-[300px] rounded-2xl border border-line bg-card p-4 shadow-[0_24px_60px_rgba(15,23,42,0.18)]"
          >
            <p className="font-heading text-sm font-bold text-navy">Choose Your Theme</p>
            <p className="mt-0.5 text-[11px] text-navy/50">Personalize your TripMate experience.</p>
            <div className="mt-3 grid grid-cols-2 gap-2">
              {themes.map((t) => {
                const active = theme === t.id
                return (
                  <button
                    key={t.id}
                    onClick={() => { setTheme(t.id); setOpen(false) }}
                    aria-pressed={active}
                    className={`group relative flex items-center gap-2.5 rounded-xl border p-2.5 text-left transition-all duration-200 ${
                      active ? 'border-brand bg-brand/[0.07] ring-1 ring-brand/40' : 'border-line hover:border-navy/25 hover:bg-navy/[0.04]'
                    }`}
                  >
                    <span className="flex h-8 w-8 shrink-0 overflow-hidden rounded-lg ring-1 ring-navy/10">
                      <span className="h-full w-1/2" style={{ background: t.bg }} />
                      <span className="flex h-full flex-1 flex-col">
                        <span className="h-1/2" style={{ background: t.primary }} />
                        <span className="h-1/2" style={{ background: t.secondary }} />
                      </span>
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-[11px] font-bold text-navy">{t.name}</span>
                      <span className="block text-[9px] font-medium uppercase tracking-wider text-navy/40">{t.dark ? 'Dark' : 'Light'}</span>
                    </span>
                    {active && (
                      <motion.span
                        initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring', damping: 18, stiffness: 400 }}
                        className="absolute -right-1 -top-1 flex h-4.5 w-4.5 items-center justify-center rounded-full bg-gradient-to-br from-brand to-orchid text-white"
                      >
                        <Check size={10} strokeWidth={3.5} />
                      </motion.span>
                    )}
                  </button>
                )
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
