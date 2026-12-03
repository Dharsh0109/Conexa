import { Outlet } from 'react-router-dom'
import Navbar from '../pages/landing/Navbar.jsx'
import Footer from '../pages/landing/Footer.jsx'

export default function PublicLayout() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}
