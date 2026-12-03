import {
  ShieldCheck, Search, FileText, Video, BarChart3,
  MessageSquare, CreditCard, Globe, Zap,
} from 'lucide-react'

const features = [
  { icon: ShieldCheck,  title: 'Verified Expert Profiles',    body: 'Every expert undergoes a multi-stage credential and background verification before going live.',          color: 'text-sage-500 bg-sage-50' },
  { icon: Search,       title: 'Smart Matching Engine',       body: 'AI-assisted matching surfaces the most relevant experts based on domain, availability, and past work.',   color: 'text-terracotta-500 bg-terracotta-50' },
  { icon: FileText,     title: 'Structured Contracts',        body: 'Auto-generated agreements with scope, milestones, IP clauses, and digital signatures built in.',          color: 'text-moss-600 bg-moss-50' },
  { icon: Video,        title: 'Live & Async Workshops',      body: 'Host live sessions or record async content — all managed, scheduled, and tracked within the platform.',   color: 'text-sage-500 bg-sage-50' },
  { icon: BarChart3,    title: 'Impact Analytics',            body: 'Institutions get detailed reports on engagement quality, student outcomes, and ROI per collaboration.',    color: 'text-terracotta-500 bg-terracotta-50' },
  { icon: MessageSquare,title: 'Integrated Messaging',        body: 'Secure, threaded communication between institutions and experts — no external tools needed.',             color: 'text-moss-600 bg-moss-50' },
  { icon: CreditCard,   title: 'Milestone-based Payments',   body: 'Funds are held in escrow and released on milestone approval — protecting both parties at every stage.',   color: 'text-sage-500 bg-sage-50' },
  { icon: Globe,        title: 'Pan-India Network',           body: 'Access experts and institutions across 18+ states, with support for remote and hybrid engagements.',      color: 'text-terracotta-500 bg-terracotta-50' },
  { icon: Zap,          title: 'Fast Onboarding',             body: 'Institutions go live in under 48 hours. Experts can complete verification and start accepting work in days.', color: 'text-moss-600 bg-moss-50' },
]

export default function Features() {
  return (
    <section id="features" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="max-w-2xl mx-auto text-center mb-16">
          <span className="badge-terracotta mb-4 inline-block">Platform Features</span>
          <h2 className="text-3xl sm:text-4xl font-bold text-moss-800 mb-4">
            Everything you need in one platform
          </h2>
          <p className="text-moss-500 text-lg">
            CONEXA is purpose-built for academic–industry collaboration — not a generic freelance
            marketplace adapted for education.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {features.map(({ icon: Icon, title, body, color }) => (
            <div
              key={title}
              className="card p-6 hover:shadow-panel hover:-translate-y-0.5 transition-all duration-200 group"
            >
              <div className={`w-10 h-10 rounded-xl ${color} flex items-center justify-center mb-4`}>
                <Icon size={18} />
              </div>
              <h3 className="text-sm font-semibold text-moss-800 mb-2">{title}</h3>
              <p className="text-sm text-moss-500 leading-relaxed">{body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
