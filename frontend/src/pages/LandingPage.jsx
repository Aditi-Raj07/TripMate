import Hero from '../components/landing/Hero'
import InterestCards from '../components/landing/InterestCards'
import JourneySection from '../components/landing/JourneySection'
import HowItWorks from '../components/landing/HowItWorks'
import AgentsSection from '../components/landing/AgentsSection'
import Destinations from '../components/landing/Destinations'
import FinalCTA from '../components/landing/FinalCTA'

export default function LandingPage() {
  return (
    <div className="bg-mist text-coal">
      <Hero />
      <InterestCards />
      <JourneySection />
      <HowItWorks />
      <AgentsSection />
      <Destinations />
      <FinalCTA />
    </div>
  )
}
