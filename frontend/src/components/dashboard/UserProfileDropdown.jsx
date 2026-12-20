import { useState, useRef, useEffect } from 'react'
import { User, Settings, LogOut, ChevronDown } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext.jsx'

export default function UserProfileDropdown({ user }) {
  const [open, setOpen] = useState(false)
  const ref = useRef(null)
  const { logout } = useAuth()
  const navigate = useNavigate()

  const initials = user?.name
    ? user.name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2)
    : 'CX'

  useEffect(() => {
    const handler = (e) => { if (ref.current && !ref.current.contains(e.target)) setOpen(false) }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [])

  const handleLogout = () => { logout(); navigate('/login') }

  return (
    <div ref={ref} className="relative">
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center gap-2 p-1 rounded-lg hover:bg-sand-100 transition-colors"
        aria-label="User menu"
      >
        <div className="w-8 h-8 rounded-full bg-sage-500 flex items-center justify-center text-white text-xs font-semibold">
          {initials}
        </div>
        <ChevronDown size={13} className={`text-moss-400 transition-transform ${open ? 'rotate-180' : ''}`} />
      </button>

      {open && (
        <div className="absolute right-0 top-full mt-2 w-52 card shadow-panel z-30">
          <div className="px-4 py-3 border-b border-sand-200">
            <p className="text-sm font-semibold text-moss-800">{user?.name ?? 'User'}</p>
            <p className="text-xs text-moss-400 truncate">{user?.email ?? ''}</p>
          </div>
          <div className="py-1">
            {[
              { icon: User,     label: 'My Profile', action: () => navigate('/settings') },
              { icon: Settings, label: 'Settings',   action: () => navigate('/settings') },
            ].map(({ icon: Icon, label, action }) => (
              <button
                key={label}
                onClick={() => { action(); setOpen(false) }}
                className="w-full flex items-center gap-3 px-4 py-2 text-sm text-moss-600
                           hover:bg-sand-50 transition-colors"
              >
                <Icon size={14} className="text-moss-400" />
                {label}
              </button>
            ))}
          </div>
          <div className="border-t border-sand-200 py-1">
            <button
              onClick={handleLogout}
              className="w-full flex items-center gap-3 px-4 py-2 text-sm text-terracotta-500
                         hover:bg-terracotta-50 transition-colors"
            >
              <LogOut size={14} />
              Sign out
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
