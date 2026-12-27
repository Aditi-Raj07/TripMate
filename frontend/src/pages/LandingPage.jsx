import Hero from '../components/landing/Hero'
import SmartSearch from '../components/landing/SmartSearch'
import Destinations from '../components/landing/Destinations'
import HowItWorks from '../components/landing/HowItWorks'
import AgentsSection from '../components/landing/AgentsSection'
import CollaborationPreview from '../components/landing/CollaborationPreview'
import SampleItinerary from '../components/landing/SampleItinerary'
import MoreSections from '../components/landing/MoreSections'

export default function LandingPage() {
  return (
    <>
      <Hero />
      <SmartSearch />
      <Destinations />
      <HowItWorks />
      <AgentsSection />
      <CollaborationPreview />
      <SampleItinerary />
      <MoreSections />
    </>
  )
}
