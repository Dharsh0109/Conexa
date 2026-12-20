import { Navigate, Outlet } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'

/**
 * allowedRole — optional. If provided, also checks user.role matches.
 * Unauthenticated  → /login
 * Wrong role       → / (home)
 */
export default function ProtectedRoute({ allowedRole } = {}) {
  const { isAuthenticated, user } = useAuth()

  if (!isAuthenticated) return <Navigate to="/login" replace />

  if (allowedRole && user?.role !== allowedRole) {
    // Redirect to the correct dashboard for their actual role
    if (user?.role === 'institution') return <Navigate to="/college"       replace />
    if (user?.role === 'expert')      return <Navigate to="/expert/profile" replace />
    return <Navigate to="/" replace />
  }

  return <Outlet />
}
