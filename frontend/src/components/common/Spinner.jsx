export default function Spinner({ label = 'Working…', light = false }) {
  return (
    <div className="flex flex-col items-center justify-center gap-3 py-10">
      <div
        className={`h-10 w-10 animate-spin rounded-full border-[3px] border-t-transparent ${
          light ? 'border-white/20 border-t-white' : 'border-navy/15 border-t-teal-dark'
        }`}
      />
      <p className={`text-sm ${light ? 'text-white/60' : 'text-navy/60'}`}>{label}</p>
    </div>
  )
}
