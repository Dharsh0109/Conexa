import { useState, useEffect } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { Menu, X, ChevronDown } from 'lucide-react'
import Logo from '../../components/ui/Logo.jsx'

const navLinks = [
  { label: 'Home',         to: '/' },
  { label: 'About',        to: '/about' },
  { label: 'For Colleges', to: '/for-colleges' },
  { label: 'For Experts',  to: '/for-experts' },
  { label: 'How It Works', to: '/how-it-works' },
  { label: 'Contact',      to: '/contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled]   = useState(false)
  const [menuOpen, setMenuOpen]   = useState(false)
  const navigate = useNavigate()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300
        ${scrolled
          ? 'bg-cream-50/95 backdrop-blur-md border-b border-sand-200 shadow-card'
          : 'bg-transparent'
        }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">

          {/* Logo */}
          <Link to="/" className="flex-shrink-0">
            <Logo />
          </Link>

          {/* Desktop nav */}
          <nav className="hidden lg:flex items-center gap-1">
            {navLinks.map(({ label, to }) => (
              <NavLink
                key={to}
                to={to}
                end={to === '/'}
                className={({ isActive }) =>
                  `px-3 py-1.5 rounded-lg text-sm font-medium transition-colors duration-150
                  ${isActive
                    ? 'text-sage-600 bg-sage-50'
                    : 'text-moss-600 hover:text-moss-800 hover:bg-sand-100'
                  }`
                }
              >
                {label}
              </NavLink>
            ))}
          </nav>

          {/* Desktop CTAs */}
          <div className="hidden lg:flex items-center gap-2">
            <Link to="/login" className="btn-ghost text-sm py-1.5">
              Sign in
            </Link>
            <Link to="/register" className="btn-cta text-sm py-1.5">
              Get started
            </Link>
          </div>

          {/* Mobile hamburger */}
          <button
            className="lg:hidden p-2 rounded-lg text-moss-600 hover:bg-sand-100 transition-colors"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="lg:hidden bg-cream-50 border-t border-sand-200 px-4 py-4 space-y-1">
          {navLinks.map(({ label, to }) => (
            <NavLink
              key={to}
              to={to}
              end={to === '/'}
              onClick={() => setMenuOpen(false)}
              className={({ isActive }) =>
                `block px-3 py-2 rounded-lg text-sm font-medium transition-colors
                ${isActive ? 'text-sage-600 bg-sage-50' : 'text-moss-600 hover:bg-sand-100'}`
              }
            >
              {label}
            </NavLink>
          ))}
          <div className="pt-3 border-t border-sand-200 flex flex-col gap-2">
            <Link to="/login"    onClick={() => setMenuOpen(false)} className="btn-outline w-full justify-center">Sign in</Link>
            <Link to="/register" onClick={() => setMenuOpen(false)} className="btn-cta w-full justify-center">Get started</Link>
          </div>
        </div>
      )}
    </header>
  )
}
