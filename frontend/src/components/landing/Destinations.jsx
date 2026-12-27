import SectionHeading from '../common/SectionHeading'
import DestinationCard from '../cards/DestinationCard'
import { DESTINATIONS } from '../../utils/destinations'

export default function Destinations() {
  const featured = DESTINATIONS.slice(0, 8)
  return (
    <section className="bg-bg px-6 py-24">
      <SectionHeading
        eyebrow="Popular Destinations"
        title="Where will your AI team take you?"
        subtitle="Hand-picked escapes our agents know well — from Santorini sunsets to Kashmir houseboats."
      />
      <div className="mx-auto mt-14 grid max-w-7xl gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {featured.map((d, i) => (
          <DestinationCard key={d.id} destination={d} index={i} />
        ))}
      </div>
    </section>
  )
}
