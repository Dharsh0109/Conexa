import { lazy, Suspense } from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider }         from './context/AuthContext.jsx'
import { NotificationProvider, useNotifications } from './context/NotificationContext.jsx'
import { InterviewProvider }    from './context/InterviewContext.jsx'
import { EvaluationProvider }   from './context/EvaluationContext.jsx'

// Layouts
import PublicLayout from './layouts/PublicLayout.jsx'
import AuthLayout   from './layouts/AuthLayout.jsx'

// Guards
import ProtectedRoute from './components/ProtectedRoute.jsx'

// Public pages
import LandingPage     from './pages/LandingPage.jsx'
import ForCollegesPage from './pages/public/ForCollegesPage.jsx'
import ForExpertsPage  from './pages/public/ForExpertsPage.jsx'
import HowItWorksPage  from './pages/public/HowItWorksPage.jsx'
import AboutPage       from './pages/public/AboutPage.jsx'
import ContactPage     from './pages/public/ContactPage.jsx'

// Auth pages
import LoginPage    from './pages/LoginPage.jsx'
import RegisterPage from './pages/RegisterPage.jsx'

// Placeholder for coming-soon pages
import { ComingSoonPage } from './pages/PlaceholderPages.jsx'

// Notifications page (shared, role-specific via prop)
import NotificationsPage from './pages/NotificationsPage.jsx'

// Expert dashboard
import ExpertLayout         from './layouts/ExpertLayout.jsx'
import ExpertOverview       from './pages/expert/ExpertOverview.jsx'
import ExpertProfile        from './pages/expert/ExpertProfile.jsx'
import ExpertSkills         from './pages/expert/ExpertSkills.jsx'
import ExpertCertifications from './pages/expert/ExpertCertifications.jsx'
import ExpertProjects       from './pages/expert/ExpertProjects.jsx'
import ExpertGitHub         from './pages/expert/ExpertGitHub.jsx'
import ExpertVerification   from './pages/expert/ExpertVerification.jsx'
import ExpertOpportunities  from './pages/expert/ExpertOpportunities.jsx'
import ExpertInterviews     from './pages/expert/ExpertInterviews.jsx'
import ExpertSettings      from './pages/expert/ExpertSettings.jsx'

// College dashboard (lazy-loaded)
const CollegeLayout        = lazy(() => import('./layouts/CollegeLayout.jsx'))
const CollegeOverview      = lazy(() => import('./pages/college/CollegeOverview.jsx'))
const CollegeProfile       = lazy(() => import('./pages/college/CollegeProfile.jsx'))
const DiscoverExperts      = lazy(() => import('./pages/college/DiscoverExperts.jsx'))
const SavedExperts         = lazy(() => import('./pages/college/SavedExperts.jsx'))
const Applications         = lazy(() => import('./pages/college/Applications.jsx'))
const InterviewManagement  = lazy(() => import('./pages/college/InterviewManagement.jsx'))
const EvaluationFeedback   = lazy(() => import('./pages/college/EvaluationFeedback.jsx'))
const VerifiedExperts      = lazy(() => import('./pages/college/VerifiedExperts.jsx'))
const CollegeSettings      = lazy(() => import('./pages/college/CollegeSettings.jsx'))

const Spinner = () => (
  <div className="flex items-center justify-center h-screen bg-cream-100">
    <div className="w-6 h-6 rounded-full border-2 border-sage-500 border-t-transparent animate-spin" />
  </div>
)

// Inner tree — has access to NotificationContext
function AppRoutes() {
  const { pushNotification } = useNotifications()

  return (
    <InterviewProvider pushNotification={pushNotification}>
    <EvaluationProvider pushNotification={pushNotification}>
    <Suspense fallback={<Spinner />}>
      <Routes>

        {/* ── Public website ──────────────────────────── */}
        <Route element={<PublicLayout />}>
          <Route path="/"             element={<LandingPage />} />
          <Route path="/about"        element={<AboutPage />} />
          <Route path="/for-colleges" element={<ForCollegesPage />} />
          <Route path="/for-experts"  element={<ForExpertsPage />} />
          <Route path="/how-it-works" element={<HowItWorksPage />} />
          <Route path="/contact"      element={<ContactPage />} />
        </Route>

        {/* ── Auth pages ──────────────────────────────── */}
        <Route element={<AuthLayout />}>
          <Route path="/login"    element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
        </Route>

        {/* ── Expert dashboard ────────────────────────── */}
        <Route element={<ProtectedRoute allowedRole="expert" />}>
          <Route element={<ExpertLayout />}>
            <Route path="/expert"                element={<ExpertOverview />} />
            <Route path="/expert/profile"        element={<ExpertProfile />} />
            <Route path="/expert/skills"         element={<ExpertSkills />} />
            <Route path="/expert/certifications" element={<ExpertCertifications />} />
            <Route path="/expert/projects"       element={<ExpertProjects />} />
            <Route path="/expert/github"         element={<ExpertGitHub />} />
            <Route path="/expert/verification"   element={<ExpertVerification />} />
            <Route path="/expert/opportunities"  element={<ExpertOpportunities />} />
            <Route path="/expert/interviews"     element={<ExpertInterviews />} />
            <Route path="/expert/notifications"  element={<NotificationsPage role="expert" />} />
            <Route path="/expert/settings"       element={<ExpertSettings />} />
          </Route>
        </Route>

        {/* ── College dashboard ───────────────────────── */}
        <Route element={<ProtectedRoute allowedRole="institution" />}>
          <Route element={<CollegeLayout />}>
            <Route path="/college"               element={<CollegeOverview />} />
            <Route path="/college/profile"       element={<CollegeProfile />} />
            <Route path="/college/discover"      element={<DiscoverExperts />} />
            <Route path="/college/saved"         element={<SavedExperts />} />
            <Route path="/college/applications"  element={<Applications />} />
            <Route path="/college/interviews"    element={<InterviewManagement />} />
            <Route path="/college/evaluation"    element={<EvaluationFeedback />} />
            <Route path="/college/verified"      element={<VerifiedExperts />} />
            <Route path="/college/notifications" element={<NotificationsPage role="college" />} />
            <Route path="/college/settings"      element={<CollegeSettings />} />
          </Route>
        </Route>

        {/* ── Catch-all ───────────────────────────────── */}
        <Route path="/dashboard" element={<Navigate to="/" replace />} />
        <Route path="*"          element={<Navigate to="/" replace />} />

      </Routes>
    </Suspense>
    </EvaluationProvider>
    </InterviewProvider>
  )
}

export default function App() {
  return (
    <AuthProvider>
      <NotificationProvider>
        <AppRoutes />
      </NotificationProvider>
    </AuthProvider>
  )
}
