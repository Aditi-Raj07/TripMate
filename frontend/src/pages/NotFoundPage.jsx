import { Link } from 'react-router-dom'
import { Compass, ArrowLeft } from 'lucide-react'

export default function NotFoundPage() {
  return (
    <div className="flex min-h-[70vh] flex-col items-center justify-center bg-bg px-6 text-center">
      <span className="flex h-20 w-20 items-center justify-center rounded-3xl bg-ink text-ivory">
        <Compass size={36} />
      </span>
      <p className="font-display mt-8 text-7xl font-semibold text-navy/15">404</p>
      <h1 className="font-display mt-2 text-3xl font-semibold text-navy">Lost at the airport?</h1>
      <p className="mt-3 max-w-sm text-navy/55">
        The page you’re looking for doesn’t exist — but your next adventure definitely does.
      </p>
      <Link
        to="/"
        className="mt-8 inline-flex items-center gap-2 rounded-full bg-teal px-7 py-3.5 text-sm font-semibold text-bg hover:bg-teal-dark"
      >
        <ArrowLeft size={15} /> Back to home
      </Link>
    </div>
  )
}
