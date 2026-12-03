import { useState } from 'react'
import { NavLink, useNavigate } from 'react-router-dom'
import {
  LayoutDashboard, Users, BookOpen, Briefcase, MessageSquare,
  Settings, ChevronLeft, ChevronRight, LogOut, Bell,
} from 'lucide-react'
import Logo from '../components/ui/Logo.jsx'
import { useAuth } from '../context/AuthContext.jsx'

const navItems = [
  { label: 'Dashboard',   icon: LayoutDashboard, to: '/dashboard' },
  { label: 'Experts',     icon: Users,            to: '/experts' },
  { label: 'Projects',    icon: Briefcase,        to: '/projects' },
  { label: 'Workshops',   icon: BookOpen,         to: '/workshops' },
  { label: 'Messages',    icon: MessageSquare,    to: '/messages' },
]

const bottomItems = [
  { label: 'Notifications', icon: Bell,     to: '/notifications' },
  { label: 'Settings',      icon: Settings, to: '/settings' },
]

export default function Sidebar() {
  const [collapsed, setCollapsed] = useState(false)
  const { logout } = useAuth()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  return (
    <aside
      className={`relative flex flex-col h-screen bg-olive-700 border-r border-olive-800
        transition-all duration-200 ease-in-out flex-shrink-0
        ${collapsed ? 'w-16' : 'w-60'}`}
    >
      {/* Logo */}
      <div className="flex items-center justify-between px-4 py-5 border-b border-olive-800">
        <Logo collapsed={collapsed} light />
      </div>

      {/* Collapse toggle */}
      <button
        onClick={() => setCollapsed(!collapsed)}
        className="absolute -right-3 top-6 w-6 h-6 rounded-full bg-olive-700 border border-olive-600
                   flex items-center justify-center text-cream-300 hover:text-cream-100
                   hover:bg-olive-600 transition-colors z-10"
        aria-label="Toggle sidebar"
      >
        {collapsed ? <ChevronRight size={12} /> : <ChevronLeft size={12} />}
      </button>

      {/* Main nav */}
      <nav className="flex-1 px-2 py-4 space-y-0.5 overflow-y-auto">
        {!collapsed && <p className="section-title mb-2">Navigation</p>}
        {navItems.map(({ label, icon: Icon, to }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              isActive ? 'sidebar-link-active' : 'sidebar-link'
            }
            title={collapsed ? label : undefined}
          >
            <Icon size={18} className="flex-shrink-0" />
            {!collapsed && <span>{label}</span>}
          </NavLink>
        ))}
      </nav>

      {/* Bottom nav */}
      <div className="px-2 py-4 border-t border-olive-800 space-y-0.5">
        {bottomItems.map(({ label, icon: Icon, to }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              isActive ? 'sidebar-link-active' : 'sidebar-link'
            }
            title={collapsed ? label : undefined}
          >
            <Icon size={18} className="flex-shrink-0" />
            {!collapsed && <span>{label}</span>}
          </NavLink>
        ))}

        <button
          onClick={handleLogout}
          className="sidebar-link w-full text-left text-terracotta-300 hover:text-terracotta-200 hover:bg-olive-800"
          title={collapsed ? 'Logout' : undefined}
        >
          <LogOut size={18} className="flex-shrink-0" />
          {!collapsed && <span>Logout</span>}
        </button>
      </div>
    </aside>
  )
}
