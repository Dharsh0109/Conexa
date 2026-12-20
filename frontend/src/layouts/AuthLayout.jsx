import { Outlet } from 'react-router-dom'
import Logo from '../components/ui/Logo.jsx'

export default function AuthLayout() {
  return (
    <div className="min-h-screen bg-cream-100 flex flex-col items-center justify-center px-4">
      {/* Brand */}
      <div className="mb-8">
        <Logo />
      </div>

      {/* Card */}
      <div className="card w-full max-w-md p-8 shadow-panel">
        <Outlet />
      </div>

      <p className="mt-6 text-xs text-moss-300">
        © {new Date().getFullYear()} CONEXA. All rights reserved.
      </p>
    </div>
  )
}
