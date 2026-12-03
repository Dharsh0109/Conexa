import { Link } from 'react-router-dom'
import { ArrowRight, Sparkles, Users, Building2 } from 'lucide-react'

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-cream-100 pt-16">

      {/* Background decorative blobs */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-32 -right-32 w-[600px] h-[600px] rounded-full bg-sage-100/60 blur-3xl" />
        <div className="absolute -bottom-24 -left-24 w-[500px] h-[500px] rounded-full bg-terracotta-100/40 blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full bg-sand-100/50 blur-3xl" />
      </div>

      {/* Subtle grid pattern */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `linear-gradient(#283822 1px, transparent 1px), linear-gradient(90deg, #283822 1px, transparent 1px)`,
          backgroundSize: '48px 48px',
        }}
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 lg:py-32">
        <div className="max-w-4xl mx-auto text-center">

          {/* Eyebrow badge */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-sage-100 border border-sage-200 text-sage-700 text-xs font-semibold mb-8 animate-fade-in">
            <Sparkles size={12} />
            Academic–Industry Collaboration Platform
          </div>

          {/* Headline */}
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-moss-800 leading-[1.1] tracking-tight mb-6">
            Connecting Talent.{' '}
            <span className="text-sage-500">Empowering</span>{' '}
            Institutions.{' '}
            <br className="hidden sm:block" />
            Building the{' '}
            <span className="relative inline-block">
              <span className="relative z-10 text-terracotta-500">Future.</span>
              <span className="absolute bottom-1 left-0 right-0 h-3 bg-terracotta-100 -z-0 rounded" />
            </span>
          </h1>

          {/* Description */}
          <p className="text-lg sm:text-xl text-moss-500 leading-relaxed max-w-2xl mx-auto mb-10">
            CONEXA bridges the gap between educational institutions and skilled technical experts —
            enabling real-world projects, workshops, mentoring, and industry collaboration at scale.
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
            <Link
              to="/for-colleges"
              className="btn-cta px-6 py-3 text-base rounded-xl shadow-md hover:shadow-lg transition-shadow"
            >
              <Building2 size={18} />
              Explore Experts
              <ArrowRight size={16} />
            </Link>
            <Link
              to="/for-experts"
              className="btn-outline px-6 py-3 text-base rounded-xl border-moss-300 text-moss-700 hover:bg-sand-100"
            >
              <Users size={18} />
              Join as an Expert
            </Link>
          </div>

          {/* Social proof strip */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 sm:gap-10 text-sm text-moss-400">
            {[
              { value: '200+', label: 'Institutions onboarded' },
              { value: '1,400+', label: 'Verified experts' },
              { value: '3,800+', label: 'Projects completed' },
            ].map(({ value, label }) => (
              <div key={label} className="flex items-center gap-2">
                <span className="text-xl font-bold text-moss-700">{value}</span>
                <span>{label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Floating cards */}
        <div className="hidden lg:flex justify-center gap-6 mt-20">
          {[
            { icon: Building2, title: 'IIT Bangalore',    sub: 'AI Research Project',    color: 'bg-sage-50 border-sage-200' },
            { icon: Users,     title: 'Dr. Priya Sharma', sub: 'ML Expert · 12 projects', color: 'bg-terracotta-50 border-terracotta-200' },
            { icon: Sparkles,  title: 'Workshop Live',    sub: 'Cloud Architecture',      color: 'bg-sand-100 border-sand-200' },
          ].map(({ icon: Icon, title, sub, color }) => (
            <div
              key={title}
              className={`card ${color} px-5 py-4 flex items-center gap-3 shadow-panel hover:-translate-y-1 transition-transform duration-300`}
            >
              <div className="w-9 h-9 rounded-lg bg-white flex items-center justify-center shadow-card">
                <Icon size={16} className="text-sage-500" />
              </div>
              <div>
                <p className="text-sm font-semibold text-moss-700">{title}</p>
                <p className="text-xs text-moss-400">{sub}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
