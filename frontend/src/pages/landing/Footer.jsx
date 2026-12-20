import { Link } from 'react-router-dom'
import { Twitter, Linkedin, Github, Mail, MapPin, Phone } from 'lucide-react'
import Logo from '../../components/ui/Logo.jsx'

const footerLinks = {
  Platform: [
    { label: 'For Colleges',  to: '/for-colleges' },
    { label: 'For Experts',   to: '/for-experts' },
    { label: 'How It Works',  to: '/how-it-works' },
    { label: 'Pricing',       to: '/pricing' },
    { label: 'Case Studies',  to: '/case-studies' },
  ],
  Company: [
    { label: 'About Us',      to: '/about' },
    { label: 'Blog',          to: '/blog' },
    { label: 'Careers',       to: '/careers' },
    { label: 'Press',         to: '/press' },
    { label: 'Contact',       to: '/contact' },
  ],
  Legal: [
    { label: 'Privacy Policy',    to: '/privacy' },
    { label: 'Terms of Service',  to: '/terms' },
    { label: 'Cookie Policy',     to: '/cookies' },
    { label: 'Refund Policy',     to: '/refunds' },
  ],
}

const socials = [
  { icon: Twitter,  href: '#', label: 'Twitter' },
  { icon: Linkedin, href: '#', label: 'LinkedIn' },
  { icon: Github,   href: '#', label: 'GitHub' },
]

export default function Footer() {
  return (
    <footer className="bg-olive-800 border-t border-olive-700">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Main footer grid */}
        <div className="py-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">

          {/* Brand column */}
          <div className="lg:col-span-2">
            <Logo light />
            <p className="mt-4 text-sm text-cream-400 leading-relaxed max-w-xs">
              CONEXA connects educational institutions with verified technical experts for
              projects, workshops, mentoring, and industry collaboration.
            </p>

            {/* Contact info */}
            <div className="mt-6 space-y-2">
              {[
                { icon: Mail,    text: 'hello@conexa.in' },
                { icon: Phone,   text: '+91 98765 43210' },
                { icon: MapPin,  text: 'Bangalore, Karnataka, India' },
              ].map(({ icon: Icon, text }) => (
                <div key={text} className="flex items-center gap-2 text-xs text-cream-500">
                  <Icon size={13} className="text-sage-400 flex-shrink-0" />
                  {text}
                </div>
              ))}
            </div>

            {/* Socials */}
            <div className="mt-6 flex gap-3">
              {socials.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="w-8 h-8 rounded-lg bg-olive-700 border border-olive-600 flex items-center justify-center
                             text-cream-400 hover:text-cream-100 hover:bg-olive-600 transition-colors"
                >
                  <Icon size={14} />
                </a>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(footerLinks).map(([group, links]) => (
            <div key={group}>
              <p className="text-xs font-semibold uppercase tracking-widest text-cream-500 mb-4">{group}</p>
              <ul className="space-y-2.5">
                {links.map(({ label, to }) => (
                  <li key={label}>
                    <Link
                      to={to}
                      className="text-sm text-cream-400 hover:text-cream-100 transition-colors"
                    >
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="py-5 border-t border-olive-700 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-cream-600">
            © {new Date().getFullYear()} CONEXA Technologies Pvt. Ltd. All rights reserved.
          </p>
          <div className="flex items-center gap-1">
            <span className="text-xs text-cream-600">Made with</span>
            <span className="text-terracotta-400 text-xs">♥</span>
            <span className="text-xs text-cream-600">in India</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
