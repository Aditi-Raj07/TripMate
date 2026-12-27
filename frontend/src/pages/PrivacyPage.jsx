import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'

export default function PrivacyPage() {
  return (
    <div className="mx-auto max-w-3xl px-5 py-24 sm:px-6">
      <Link to="/" className="inline-flex items-center gap-2 text-sm font-semibold text-fog transition-colors hover:text-coal">
        <ArrowLeft size={15} /> Back to home
      </Link>
      <h1 className="font-heading mt-8 text-4xl font-bold tracking-tight text-coal">Privacy Policy</h1>
      <div className="prose-sm mt-8 space-y-5 text-[15px] leading-relaxed text-fog">
        <p>
          TripMate AI ("we", "us") helps you plan trips using AI agents. This page explains
          what information we collect and how it is used.
        </p>
        <h2 className="font-heading text-xl font-bold text-coal">Information we collect</h2>
        <p>
          When you create an account we store your name, email address and encrypted password.
          Trip requests, generated itineraries and preferences are stored so you can revisit
          your plans in My Trips.
        </p>
        <h2 className="font-heading text-xl font-bold text-coal">How we use it</h2>
        <p>
          Your requests are processed by our planning pipeline to generate itineraries.
          We never sell your data, and we do not share your travel details with third parties
          beyond the data sources our agents query (such as weather and flight providers).
        </p>
        <h2 className="font-heading text-xl font-bold text-coal">Your choices</h2>
        <p>
          You can review and update your profile at any time, and you may request deletion of
          your account and associated data by contacting us.
        </p>
        <p className="text-xs text-fog/70">Last updated: {new Date().getFullYear()}</p>
      </div>
    </div>
  )
}
