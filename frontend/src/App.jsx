import { lazy, Suspense } from 'react'
import { Routes, Route } from 'react-router-dom'
import PublicLayout from './layouts/PublicLayout'
import DashboardLayout from './layouts/DashboardLayout'
import ProtectedRoute from './components/common/ProtectedRoute'
import Spinner from './components/common/Spinner'

const LandingPage = lazy(() => import('./pages/LandingPage'))
const LoginPage = lazy(() => import('./pages/LoginPage'))
const SignupPage = lazy(() => import('./pages/SignupPage'))
const PrivacyPage = lazy(() => import('./pages/PrivacyPage'))
const TermsPage = lazy(() => import('./pages/TermsPage'))
const DashboardPage = lazy(() => import('./pages/DashboardPage'))
const DiscoverContent = lazy(() => import('./components/explore/DiscoverContent'))
const DiscoverPage = lazy(() => import('./pages/DiscoverPage'))
const TripPlannerPage = lazy(() => import('./pages/TripPlannerPage'))
const AgentWorkspacePage = lazy(() => import('./pages/AgentWorkspacePage'))
const ItineraryPage = lazy(() => import('./pages/ItineraryPage'))
const MyTripsPage = lazy(() => import('./pages/MyTripsPage'))
const ProfilePage = lazy(() => import('./pages/ProfilePage'))
const NotFoundPage = lazy(() => import('./pages/NotFoundPage'))

function PageLoader() {
  return (
    <div className="flex min-h-[60vh] items-center justify-center bg-bg">
      <Spinner label="Loading TripMate…" />
    </div>
  )
}

export default function App() {
  return (
    <Suspense fallback={<PageLoader />}>
      <Routes>
        <Route element={<PublicLayout />}>
          <Route path="/" element={<LandingPage />} />
          <Route path="/discover" element={<DiscoverPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/signup" element={<SignupPage />} />
          <Route path="/privacy" element={<PrivacyPage />} />
          <Route path="/terms" element={<TermsPage />} />
        </Route>

        <Route element={<ProtectedRoute />}>
          <Route element={<DashboardLayout />}>
            <Route path="/dashboard" element={<DashboardPage />} />
            <Route path="/dashboard/explore" element={<DiscoverContent />} />
            <Route path="/plan-trip" element={<TripPlannerPage />} />
            <Route path="/agent-workspace" element={<AgentWorkspacePage />} />
            <Route path="/itinerary/:id" element={<ItineraryPage />} />
            <Route path="/my-trips" element={<MyTripsPage />} />
            <Route path="/profile" element={<ProfilePage />} />
          </Route>
        </Route>

        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </Suspense>
  )
}
