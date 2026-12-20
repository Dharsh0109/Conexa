import { Link } from 'react-router-dom'
import { CheckCircle2, ArrowRight, DollarSign, Clock, Award, Shield, TrendingUp, Users } from 'lucide-react'
import CTABanner from '../landing/CTABanner.jsx'

const engagementTypes = [
  { icon: Users,      title: 'Project Mentoring',    body: 'Guide student teams through semester-long capstone projects in your domain of expertise.' },
  { icon: Clock,      title: 'Workshops',            body: 'Deliver focused 1–5 day technical workshops to students and faculty at institutions.' },
  { icon: Award,      title: 'Guest Lectures',       body: 'Share your industry experience in structured 1–2 hour sessions, live or recorded.' },
  { icon: TrendingUp, title: 'Curriculum Design',    body: 'Help institutions modernize their syllabus with current industry standards and practices.' },
  { icon: Shield,     title: 'Research Advisory',    body: 'Advise on applied research projects, co-author papers, and guide funded initiatives.' },
  { icon: DollarSign, title: 'Ongoing Retainer',     body: 'Work with institutions on a monthly retainer for continuous mentoring and advisory support.' },
]

const benefits = [
  'Earn ₹2,000–₹15,000 per hour depending on domain and engagement type',
  'Milestone-based escrow payments — always on time, always protected',
  'Choose your own schedule, availability, and engagement preferences',
  'Build a verified academic impact portfolio visible to all institutions',
  'Tax-compliant invoicing and GST-ready payment infrastructure',
  'Access to 200+ institutions actively seeking your specific skills',
  'Community of 1,400+ peers for collaboration and referrals',
  'Dedicated support team for onboarding and dispute resolution',
]

export default function ForExpertsPage() {
  return (
    <>
      {/* Hero */}
      <section className="pt-32 pb-20 bg-cream-100 relative overflow-hidden">
        <div className="absolute -top-32 -left-32 w-[500px] h-[500px] rounded-full bg-terracotta-100/40 blur-3xl pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="max-w-3xl">
            <span className="badge-terracotta mb-5 inline-block">For Experts</span>
            <h1 className="text-4xl sm:text-5xl font-bold text-moss-800 leading-tight mb-6">
              Turn your expertise into{' '}
              <span className="text-terracotta-500">academic impact</span>
            </h1>
            <p className="text-xl text-moss-500 leading-relaxed mb-8 max-w-2xl">
              CONEXA connects verified technical professionals with institutions that need
              your skills — on your terms, at your pace, with guaranteed payments.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link to="/register" className="btn-cta px-6 py-3 text-base rounded-xl">
                Apply as an Expert <ArrowRight size={16} />
              </Link>
              <Link to="/how-it-works" className="btn-outline px-6 py-3 text-base rounded-xl">
                See how it works
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Engagement types */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mx-auto text-center mb-12">
            <h2 className="text-3xl font-bold text-moss-800 mb-3">Ways to contribute</h2>
            <p className="text-moss-500">Choose the engagement type that fits your lifestyle and goals.</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {engagementTypes.map(({ icon: Icon, title, body }) => (
              <div key={title} className="card p-6 hover:shadow-panel transition-shadow">
                <div className="w-10 h-10 rounded-xl bg-terracotta-50 text-terracotta-500 flex items-center justify-center mb-4">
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
            <div className="rounded-2xl bg-moss-700 p-10 grid grid-cols-2 gap-4">
              {[
                { v: '₹2K–15K', l: 'Per hour range' },
                { v: '5–7d',    l: 'Verification time' },
                { v: '1,400+',  l: 'Active experts' },
                { v: '4.9★',    l: 'Average rating' },
              ].map(({ v, l }) => (
                <div key={l} className="bg-moss-800/60 rounded-xl p-5 border border-moss-600">
                  <p className="text-2xl font-bold text-cream-100">{v}</p>
                  <p className="text-xs text-cream-400 mt-1">{l}</p>
                </div>
              ))}
            </div>
            <div>
              <h2 className="text-3xl font-bold text-moss-800 mb-4">Why experts choose CONEXA</h2>
              <p className="text-moss-500 mb-8">A platform built around your professional needs — not just the institution's.</p>
              <ul className="space-y-3">
                {benefits.map((b) => (
                  <li key={b} className="flex items-start gap-3">
                    <CheckCircle2 size={16} className="text-sage-500 mt-0.5 flex-shrink-0" />
                    <span className="text-sm text-moss-600">{b}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <CTABanner />
    </>
  )
}
