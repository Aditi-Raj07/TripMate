import Reveal from '../animations/Reveal'

export default function SectionHeading({ eyebrow, title, subtitle, dark = false, center = true }) {
  return (
    <Reveal className={center ? 'text-center mx-auto max-w-2xl' : 'max-w-2xl'}>
      {eyebrow && (
        <span
          className={`inline-block text-xs font-semibold uppercase tracking-[0.2em] mb-4 ${
            dark ? 'text-white/50' : 'text-navy/50'
          }`}
        >
          {eyebrow}
        </span>
      )}
      <h2
        className={`font-display text-4xl md:text-5xl font-semibold leading-tight ${
          dark ? 'text-ivory' : 'text-navy'
        }`}
      >
        {title}
      </h2>
      {subtitle && (
        <p className={`mt-4 text-lg leading-relaxed ${dark ? 'text-white/60' : 'text-navy/60'}`}>
          {subtitle}
        </p>
      )}
    </Reveal>
  )
}
