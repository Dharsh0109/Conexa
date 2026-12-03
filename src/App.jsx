import { lazy, Suspense } from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider } from './context/AuthContext.jsx'

// Layouts
import PublicLayout  from './layouts/PublicLayout.jsx'
import AuthLayout    from './layouts/AuthLayout.jsx'
import AppLayout     from './layouts/AppLayout.jsx'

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

// App pages
import DashboardPage from './pages/DashboardPage.jsx'
import {
  ExpertsPage, ProjectsPage, WorkshopsPage,
  MessagesPage, NotificationsPage, SettingsPage, ComingSoonPage,
} from './pages/PlaceholderPages.jsx'

// Expert dashboard (eager — small bundle)
import ExpertLayout          from './layouts/ExpertLayout.jsx'
import ExpertOverview        from './pages/expert/ExpertOverview.jsx'
import ExpertProfile         from './pages/expert/ExpertProfile.jsx'
import ExpertSkills          from './pages/expert/ExpertSkills.jsx'
import ExpertCertifications  from './pages/expert/ExpertCertifications.jsx'
import ExpertProjects        from './pages/expert/ExpertProjects.jsx'
import ExpertGitHub          from './pages/expert/ExpertGitHub.jsx'
import ExpertVerification    from './pages/expert/ExpertVerification.jsx'
import ExpertOpportunities   from './pages/expert/ExpertOpportunities.jsx'
import ExpertInterviews      from './pages/expert/ExpertInterviews.jsx'

// College dashboard (lazy)
const CollegeLayout   = lazy(() => import('./layouts/CollegeLayout.jsx'))
const CollegeOverview = lazy(() => import('./pages/college/CollegeOverview.jsx'))
const CollegeProfile  = lazy(() => import('./pages/college/CollegeProfile.jsx'))
const DiscoverExperts = lazy(() => import('./pages/college/DiscoverExperts.jsx'))
const SavedExperts    = lazy(() => import('./pages/college/SavedExperts.jsx'))
const Applications    = lazy(() => import('./pages/college/Applications.jsx'))

const Spinner = () => (
  <div className="flex items-center justify-center h-screen bg-cream-100">
    <div className="w-6 h-6 rounded-full border-2 border-sage-500 border-t-transparent animate-spin" />
  </div>
)

export default function App() {
  return (
    <AuthProvider>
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

          {/* ── Generic protected app (legacy) ─────────── */}
          <Route element={<ProtectedRoute />}>
            <Route element={<AppLayout />}>
              <Route path="/dashboard"     element={<DashboardPage />} />
              <Route path="/experts"       element={<ExpertsPage />} />
              <Route path="/projects"      element={<ProjectsPage />} />
              <Route path="/workshops"     element={<WorkshopsPage />} />
              <Route path="/messages"      element={<MessagesPage />} />
              <Route path="/notifications" element={<NotificationsPage />} />
              <Route path="/settings"      element={<SettingsPage />} />
            </Route>
          </Route>

          {/* ── Expert dashboard (role = expert) ────────── */}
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
              <Route path="/expert/notifications"  element={<NotificationsPage />} />
              <Route path="/expert/settings"       element={<SettingsPage />} />
            </Route>
          </Route>

          {/* ── College dashboard (role = institution) ──── */}
          <Route element={<ProtectedRoute allowedRole="institution" />}>
            <Route element={<CollegeLayout />}>
              <Route path="/college"               element={<CollegeOverview />} />
              <Route path="/college/profile"       element={<CollegeProfile />} />
              <Route path="/college/discover"      element={<DiscoverExperts />} />
              <Route path="/college/saved"         element={<SavedExperts />} />
              <Route path="/college/applications"  element={<Applications />} />
              <Route path="/college/interviews"    element={<ComingSoonPage title="Interview Management"  description="Schedule and manage expert interviews." />} />
              <Route path="/college/evaluation"    element={<ComingSoonPage title="Evaluation & Feedback" description="Review interview assessments and feedback." />} />
              <Route path="/college/verified"      element={<ComingSoonPage title="Verified Experts"      description="Review your verified expert engagements." />} />
              <Route path="/college/notifications" element={<ComingSoonPage title="Notifications"         description="Stay up to date with college activity." />} />
              <Route path="/college/settings"      element={<ComingSoonPage title="Settings"              description="Manage your college account and preferences." />} />
            </Route>
          </Route>

          {/* ── Fallback ────────────────────────────────── */}
          <Route path="*" element={<Navigate to="/" replace />} />

        </Routes>
      </Suspense>
    </AuthProvider>
  )
}
