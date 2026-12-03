import { Search, Bell } from 'lucide-react'
import { useAuth } from '../context/AuthContext.jsx'

export default function Topbar({ title = 'CONEXA' }) {
  const { user } = useAuth()

  const initials = user?.name
    ? user.name.split(' ').map((n) => n[0]).join('').toUpperCase().slice(0, 2)
    : 'CX'

  return (
    <header className="h-14 flex items-center justify-between px-6 bg-cream-100 border-b border-sand-200 flex-shrink-0">
      {/* Page title */}
      <h1 className="text-sm font-semibold text-moss-700">{title}</h1>

      {/* Right controls */}
      <div className="flex items-center gap-3">
        {/* Search */}
        <div className="relative hidden sm:block">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-moss-300" />
          <input
            type="text"
            placeholder="Search…"
            className="input-base pl-8 py-1.5 w-52 text-xs"
          />
        </div>

        {/* Notifications */}
        <button className="relative p-2 rounded-lg hover:bg-sand-100 text-moss-500 transition-colors">
          <Bell size={16} />
          <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 rounded-full bg-terracotta-400" />
        </button>

        {/* Avatar */}
        <div className="w-8 h-8 rounded-full bg-sage-500 flex items-center justify-center
                        text-white text-xs font-semibold cursor-pointer select-none">
          {initials}
        </div>
      </div>
    </header>
  )
}
