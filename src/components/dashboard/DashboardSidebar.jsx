import { useState } from 'react'
import { NavLink } from 'react-router-dom'
import { ChevronLeft, ChevronRight, LogOut } from 'lucide-react'
import Logo from '../ui/Logo.jsx'

export default function DashboardSidebar({ navItems = [], bottomItems = [], onLogout }) {
  const [collapsed, setCollapsed] = useState(false)

  return (
    <aside
      className={`relative flex flex-col h-screen bg-olive-700 border-r border-olive-800
        transition-all duration-200 flex-shrink-0 ${collapsed ? 'w-16' : 'w-60'}`}
    >
      <div className="flex items-center px-4 py-5 border-b border-olive-800">
        <Logo collapsed={collapsed} light />
      </div>

      <button
        onClick={() => setCollapsed(!collapsed)}
        className="absolute -right-3 top-6 w-6 h-6 rounded-full bg-olive-700 border border-olive-600
                   flex items-center justify-center text-cream-300 hover:text-cream-100
                   hover:bg-olive-600 transition-colors z-10"
        aria-label="Toggle sidebar"
      >
        {collapsed ? <ChevronRight size={12} /> : <ChevronLeft size={12} />}
      </button>

      <nav className="flex-1 px-2 py-4 space-y-0.5 overflow-y-auto">
        {!collapsed && <p className="section-title mb-2">Navigation</p>}
        {navItems.map(({ label, icon: Icon, to }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) => isActive ? 'sidebar-link-active' : 'sidebar-link'}
            title={collapsed ? label : undefined}
          >
            <Icon size={18} className="flex-shrink-0" />
            {!collapsed && <span>{label}</span>}
          </NavLink>
        ))}
      </nav>

      <div className="px-2 py-4 border-t border-olive-800 space-y-0.5">
        {bottomItems.map(({ label, icon: Icon, to }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) => isActive ? 'sidebar-link-active' : 'sidebar-link'}
            title={collapsed ? label : undefined}
          >
            <Icon size={18} className="flex-shrink-0" />
            {!collapsed && <span>{label}</span>}
          </NavLink>
        ))}
        {onLogout && (
          <button
            onClick={onLogout}
            className="sidebar-link w-full text-left text-terracotta-300 hover:text-terracotta-200 hover:bg-olive-800"
            title={collapsed ? 'Logout' : undefined}
          >
            <LogOut size={18} className="flex-shrink-0" />
            {!collapsed && <span>Logout</span>}
          </button>
        )}
      </div>
    </aside>
  )
}
