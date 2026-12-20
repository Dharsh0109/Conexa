import { Link } from 'react-router-dom'
import { CheckCircle2, ArrowRight, Briefcase, BookOpen, Users, BarChart3, FileText, Headphones } from 'lucide-react'
import CTABanner from '../landing/CTABanner.jsx'

const useCases = [
  { icon: Briefcase, title: 'Final-Year Projects',     body: 'Connect students with industry mentors who guide real-world capstone projects aligned with current tech stacks.' },
  { icon: BookOpen,  title: 'Technical Workshops',     body: 'Book verified experts for 1-day to 5-day intensive workshops on AI, cloud, DevOps, cybersecurity, and more.' },
  { icon: Users,     title: 'Guest Lectures',          body: 'Bring practitioners into your classrooms — live or recorded — to supplement your curriculum with industry insight.' },
  { icon: BarChart3, title: 'Curriculum Consulting',   body: 'Hire domain experts to audit and redesign your syllabus to match current industry expectations and hiring trends.' },
  { icon: FileText,  title: 'Research Collaboration',  body: 'Partner with technical professionals for applied research, publications, and funded project execution.' },
  { icon: Headphones,'title': 'Ongoing Mentoring',     body: 'Set up structured mentoring programs where students get regular 1:1 guidance from verified industry professionals.' },
]

const benefits = [
  'Access 1,400+ verified experts across 60+ technical domains',
  'Go live in under 48 hours — no lengthy procurement cycles',
  'Structured contracts with IP protection and milestone tracking',
  'Escrow-based payments — only pay when milestones are approved',
  'Dedicated account manager for Tier-1 institutions',
  'Analytics dashboard to track student outcomes and ROI',
  'Flexible engagement models — hourly, project-based, or retainer',
  'Seamless LMS integration and calendar scheduling',
]

export default function ForCollegesPage() {
  return (
    <>
      {/* Hero */}
      <section className="pt-32 pb-20 bg-cream-100 relative overflow-hidden">
        <div className="absolute -top-32 -right-32 w-[500px] h-[500px] rounded-full bg-sage-100/50 blur-3xl pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="max-w-3xl">
            <span className="badge-sage mb-5 inline-block">For Institutions</span>
            <h1 className="text-4xl sm:text-5xl font-bold text-moss-800 leading-tight mb-6">
              Give your students access to{' '}
              <span className="text-sage-500">real industry expertise</span>
            </h1>
            <p className="text-xl text-moss-500 leading-relaxed mb-8 max-w-2xl">
              CONEXA helps colleges and universities run industry-grade projects, workshops,
              and mentoring programs — without the overhead of full-time hiring.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link to="/register" className="btn-cta px-6 py-3 text-base rounded-xl">
                Get started free <ArrowRight size={16} />
              </Link>
              <Link to="/contact" className="btn-outline px-6 py-3 text-base rounded-xl">
                Talk to our team
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Use cases */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mx-auto text-center mb-12">
            <h2 className="text-3xl font-bold text-moss-800 mb-3">What you can do with CONEXA</h2>
            <p className="text-moss-500">Six powerful ways institutions use our platform.</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {useCases.map(({ icon: Icon, title, body }) => (
              <div key={title} className="card p-6 hover:shadow-panel transition-shadow">
                <div className="w-10 h-10 rounded-xl bg-sage-50 text-sage-500 flex items-center justify-center mb-4">
                  <Icon size={18} />
                </div>
                <h3 className="text-sm font-semibold text-moss-800 mb-2">{title}</h3>
                <p className="text-sm text-moss-500 leading-relaxed">{body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-20 bg-cream-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-moss-800 mb-4">Everything your institution needs</h2>
              <p className="text-moss-500 mb-8">Built specifically for the procurement, compliance, and quality standards of educational institutions.</p>
              <ul className="space-y-3">
                {benefits.map((b) => (
                  <li key={b} className="flex items-start gap-3">
                    <CheckCircle2 size={16} className="text-sage-500 mt-0.5 flex-shrink-0" />
                    <span className="text-sm text-moss-600">{b}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-2xl bg-olive-700 p-10 grid grid-cols-2 gap-4">
              {[
                { v: '200+', l: 'Institutions' },
                { v: '48h',  l: 'Onboarding time' },
                { v: '98%',  l: 'Satisfaction' },
                { v: '60+',  l: 'Domains covered' },
              ].map(({ v, l }) => (
                <div key={l} className="bg-olive-800/60 rounded-xl p-5 border border-olive-600">
                  <p className="text-2xl font-bold text-cream-100">{v}</p>
                  <p className="text-xs text-cream-400 mt-1">{l}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <CTABanner />
    </>
  )
}
