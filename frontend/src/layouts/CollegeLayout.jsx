import { useState } from 'react'
import { NavLink, Outlet, useNavigate } from 'react-router-dom'
import {
  LayoutDashboard, Building2, Search, Bookmark, FileText,
  CalendarClock, ClipboardList, ShieldCheck, Bell, Settings,
  ChevronLeft, ChevronRight, LogOut,
} from 'lucide-react'
import Logo from '../components/ui/Logo.jsx'
import { collegeProfile } from '../data/collegeMockData.js'
import { useNotifications } from '../context/NotificationContext.jsx'

const NAV = [
  { label: 'Overview',               icon: LayoutDashboard, to: '/college' },
  { label: 'College Profile',        icon: Building2,       to: '/college/profile' },
  { label: 'Discover Experts',       icon: Search,          to: '/college/discover' },
  { label: 'Saved Experts',          icon: Bookmark,        to: '/college/saved' },
  { label: 'Applications',           icon: FileText,        to: '/college/applications' },
  { label: 'Interview Management',   icon: CalendarClock,   to: '/college/interviews' },
  { label: 'Evaluation & Feedback',  icon: ClipboardList,   to: '/college/evaluation' },
  { label: 'Verified Experts',       icon: ShieldCheck,     to: '/college/verified' },
  { label: 'Notifications',          icon: Bell,            to: '/college/notifications' },
  { label: 'Settings',               icon: Settings,        to: '/college/settings' },
]

export default function CollegeLayout() {
  const [collapsed, setCollapsed] = useState(false)
  const navigate = useNavigate()
  const { unreadCount } = useNotifications()
  const unread = unreadCount('college')

  return (
    <div className="flex h-screen overflow-hidden bg-cream-100">
      {/* Sidebar */}
      <aside className={`relative flex flex-col h-screen bg-olive-700 border-r border-olive-800
        transition-all duration-200 flex-shrink-0 ${collapsed ? 'w-16' : 'w-64'}`}>

        {/* Logo */}
        <div className="flex items-center px-4 py-5 border-b border-olive-800">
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

        {/* College mini-profile */}
        {!collapsed && (
          <div className="px-4 py-4 border-b border-olive-800">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-moss-600 flex items-center justify-center
                              text-white text-sm font-bold flex-shrink-0">
                {collegeProfile.logo}
              </div>
              <div className="min-w-0">
                <p className="text-xs font-semibold text-cream-100 truncate">{collegeProfile.shortName}</p>
                <p className="text-[10px] text-cream-400 truncate">College Dashboard</p>
              </div>
            </div>
          </div>
        )}

        {/* Nav */}
        <nav className="flex-1 px-2 py-3 space-y-0.5 overflow-y-auto">
          {NAV.map(({ label, icon: Icon, to }) => (
            <NavLink
              key={to}
              to={to}
              end={to === '/college'}
              className={({ isActive }) => isActive ? 'sidebar-link-active' : 'sidebar-link'}
              title={collapsed ? label : undefined}
            >
              <div className="relative flex-shrink-0">
                <Icon size={17} />
                {label === 'Notifications' && unread > 0 && (
                  <span className="absolute -top-1 -right-1 w-3.5 h-3.5 rounded-full bg-terracotta-400
                                   text-white text-[8px] font-bold flex items-center justify-center">
                    {unread > 9 ? '9+' : unread}
                  </span>
                )}
              </div>
              {!collapsed && <span className="text-sm">{label}</span>}
            </NavLink>
          ))}
        </nav>

        {/* Logout */}
        <div className="px-2 py-3 border-t border-olive-800">
          <button
            onClick={() => navigate('/')}
            className="sidebar-link w-full text-left text-terracotta-300 hover:text-terracotta-200 hover:bg-olive-800"
            title={collapsed ? 'Exit' : undefined}
          >
            <LogOut size={17} className="flex-shrink-0" />
            {!collapsed && <span className="text-sm">Exit Dashboard</span>}
          </button>
        </div>
      </aside>

      {/* Main */}
      <div className="flex flex-col flex-1 overflow-hidden">
        {/* Topbar */}
        <header className="h-14 flex items-center justify-between px-6 bg-cream-100 border-b border-sand-200 flex-shrink-0">
          <p className="text-sm font-semibold text-moss-700">College Dashboard</p>
          <div className="flex items-center gap-3">
            <span className="text-xs text-moss-400 hidden sm:block">
              {collegeProfile.shortName} · <span className="text-sage-600 font-medium">NAAC {collegeProfile.naacGrade}</span>
            </span>
            {/* Bell button */}
            <NavLink
              to="/college/notifications"
              className="relative p-1.5 rounded-lg hover:bg-sand-100 transition-colors"
              aria-label="Notifications"
            >
              <Bell size={17} className="text-moss-500" />
              {unread > 0 && (
                <span className="absolute -top-0.5 -right-0.5 w-4 h-4 rounded-full bg-terracotta-400
                                 text-white text-[8px] font-bold flex items-center justify-center">
                  {unread > 9 ? '9+' : unread}
                </span>
              )}
            </NavLink>
            <div className="w-8 h-8 rounded-full bg-moss-600 flex items-center justify-center text-white text-xs font-semibold">
              {collegeProfile.logo}
            </div>
          </div>
        </header>

        <main className="flex-1 overflow-y-auto p-6">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
