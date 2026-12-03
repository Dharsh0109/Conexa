import { Search, Bell } from 'lucide-react'
import { useAuth } from '../../context/AuthContext.jsx'
import NotificationDropdown from './NotificationDropdown.jsx'
import UserProfileDropdown from './UserProfileDropdown.jsx'

export default function DashboardNavbar({ title = 'CONEXA' }) {
  const { user } = useAuth()

  return (
    <header className="h-14 flex items-center justify-between px-6 bg-cream-100 border-b border-sand-200 flex-shrink-0">
      <h1 className="text-sm font-semibold text-moss-700">{title}</h1>

      <div className="flex items-center gap-3">
        <div className="relative hidden sm:block">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-moss-300" />
          <input
            type="text"
            placeholder="Search…"
            className="input-base pl-8 py-1.5 w-52 text-xs"
          />
        </div>
        <NotificationDropdown />
        <UserProfileDropdown user={user} />
      </div>
    </header>
  )
}
