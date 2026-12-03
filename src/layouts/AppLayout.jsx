import { Outlet, useLocation } from 'react-router-dom'
import Sidebar from './Sidebar.jsx'
import Topbar from './Topbar.jsx'

const pageTitles = {
  '/dashboard':     'Dashboard',
  '/experts':       'Experts',
  '/projects':      'Projects',
  '/workshops':     'Workshops',
  '/messages':      'Messages',
  '/notifications': 'Notifications',
  '/settings':      'Settings',
}

export default function AppLayout() {
  const { pathname } = useLocation()
  const title = pageTitles[pathname] ?? 'CONEXA'

  return (
    <div className="flex h-screen overflow-hidden bg-cream-100">
      <Sidebar />

      <div className="flex flex-col flex-1 overflow-hidden">
        <Topbar title={title} />

        <main className="flex-1 overflow-y-auto p-6">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
