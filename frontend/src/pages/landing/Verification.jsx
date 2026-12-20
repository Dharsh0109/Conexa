import { FileCheck, UserCheck, Video, BadgeCheck, ShieldCheck } from 'lucide-react'

const stages = [
  {
    step: 1,
    icon: FileCheck,
    title: 'Document Submission',
    body: 'Experts submit government ID, educational certificates, and professional credentials for initial review.',
    tag: 'Identity',
    color: 'border-sage-300 bg-sage-50',
    iconColor: 'text-sage-600 bg-sage-100',
  },
  {
    step: 2,
    icon: UserCheck,
    title: 'Professional Background Check',
    body: 'Employment history, LinkedIn profile, and domain-specific work samples are reviewed by our verification team.',
    tag: 'Background',
    color: 'border-terracotta-300 bg-terracotta-50',
    iconColor: 'text-terracotta-500 bg-terracotta-100',
  },
  {
    step: 3,
    icon: Video,
    title: 'Live Technical Interview',
    body: 'A 30-minute structured interview with a domain expert assesses depth of knowledge and communication quality.',
    tag: 'Technical',
    color: 'border-moss-300 bg-moss-50',
    iconColor: 'text-moss-600 bg-moss-100',
  },
  {
    step: 4,
    icon: BadgeCheck,
    title: 'Reference Verification',
    body: 'At least two professional references are contacted and verified before the profile is approved.',
    tag: 'References',
    color: 'border-sand-300 bg-sand-50',
    iconColor: 'text-sand-500 bg-sand-100',
  },
  {
    step: 5,
    icon: ShieldCheck,
    title: 'Verified Badge Awarded',
    body: 'Only experts who pass all four stages receive the CONEXA Verified badge — visible to all institutions.',
    tag: 'Certified',
    color: 'border-sage-400 bg-sage-100',
    iconColor: 'text-sage-700 bg-sage-200',
  },
]

export default function Verification() {
  return (
    <section id="verification" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="max-w-2xl mx-auto text-center mb-16">
          <span className="badge-moss mb-4 inline-block">Trust & Safety</span>
          <h2 className="text-3xl sm:text-4xl font-bold text-moss-800 mb-4">
            A verification process institutions can trust
          </h2>
          <p className="text-moss-500 text-lg">
            Less than 30% of applicants pass our full verification. Every CONEXA Verified expert
            has been rigorously screened — so you don't have to.
          </p>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Connector line */}
          <div className="hidden lg:block absolute top-10 left-[10%] right-[10%] h-px bg-sand-200 z-0" />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 relative z-10">
            {stages.map(({ step, icon: Icon, title, body, tag, color, iconColor }) => (
              <div key={step} className={`card border ${color} p-5 flex flex-col items-center text-center hover:shadow-panel transition-shadow duration-200`}>
                {/* Step number */}
                <div className="w-8 h-8 rounded-full bg-white border-2 border-sand-200 flex items-center justify-center text-xs font-bold text-moss-600 mb-4 shadow-card">
                  {step}
                </div>
                <div className={`w-11 h-11 rounded-xl ${iconColor} flex items-center justify-center mb-4`}>
                  <Icon size={20} />
                </div>
                <span className="badge-sage text-2xs mb-2">{tag}</span>
                <h4 className="text-sm font-semibold text-moss-800 mb-2">{title}</h4>
                <p className="text-xs text-moss-500 leading-relaxed">{body}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom callout */}
        <div className="mt-12 rounded-2xl bg-sage-500 p-8 text-center">
          <ShieldCheck size={32} className="text-white mx-auto mb-3" />
          <h3 className="text-xl font-bold text-white mb-2">Only the best make it through</h3>
          <p className="text-sage-100 text-sm max-w-xl mx-auto">
            Our verification process takes 5–7 business days. Institutions can browse verified
            profiles with full confidence — every badge is earned, not bought.
          </p>
        </div>
      </div>
    </section>
  )
}
