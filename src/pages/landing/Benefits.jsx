import { useState } from 'react'
import { Link } from 'react-router-dom'
import { CheckCircle2, ArrowRight, Building2, Users } from 'lucide-react'

const collegeBenefits = [
  'Access 1,400+ verified technical experts across 60+ domains',
  'Launch industry-grade projects without full-time hiring',
  'Schedule workshops, hackathons, and guest lectures in days',
  'Structured contracts protect your institution legally',
  'Track student engagement and project outcomes with analytics',
  'Flexible budgets — from one-off sessions to semester-long projects',
  'Dedicated account manager for Tier-1 institutions',
  'Seamless integration with existing LMS platforms',
]

const expertBenefits = [
  'Earn meaningful income while contributing to education',
  'Build a verified academic impact portfolio',
  'Choose your own schedule, domain, and engagement type',
  'Milestone-based payments with escrow protection',
  'Access to 200+ institutions actively seeking your skills',
  'Grow your professional reputation with verified reviews',
  'Tax-compliant invoicing and payment infrastructure',
  'Community of 1,400+ peers for collaboration and referrals',
]

export default function Benefits() {
  const [tab, setTab] = useState('college')
  const isCollege = tab === 'college'

  return (
    <section id="benefits" className="py-24 bg-cream-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="max-w-2xl mx-auto text-center mb-12">
          <span className="badge-sage mb-4 inline-block">Why CONEXA</span>
          <h2 className="text-3xl sm:text-4xl font-bold text-moss-800 mb-4">
            Built for both sides of the equation
          </h2>
          <p className="text-moss-500 text-lg">
            CONEXA delivers real value whether you're an institution seeking expertise
            or a professional ready to make an impact.
          </p>
        </div>

        {/* Tab switcher */}
        <div className="flex justify-center mb-10">
          <div className="inline-flex bg-sand-100 border border-sand-200 rounded-xl p-1 gap-1">
            {[
              { id: 'college', label: 'For Colleges',  icon: Building2 },
              { id: 'expert',  label: 'For Experts',   icon: Users },
            ].map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                onClick={() => setTab(id)}
                className={`flex items-center gap-2 px-5 py-2 rounded-lg text-sm font-medium transition-all duration-200
                  ${tab === id
                    ? 'bg-white text-moss-800 shadow-card'
                    : 'text-moss-500 hover:text-moss-700'
                  }`}
              >
                <Icon size={15} />
                {label}
              </button>
            ))}
          </div>
        </div>

        {/* Content */}
        <div className="grid lg:grid-cols-2 gap-10 items-center">
          {/* Benefits list */}
          <div className="card p-8 shadow-panel">
            <h3 className="text-xl font-bold text-moss-800 mb-6">
              {isCollege ? 'What institutions get' : 'What experts get'}
            </h3>
            <ul className="space-y-3">
              {(isCollege ? collegeBenefits : expertBenefits).map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <CheckCircle2 size={16} className="text-sage-500 mt-0.5 flex-shrink-0" />
                  <span className="text-sm text-moss-600 leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>
            <Link
              to={isCollege ? '/for-colleges' : '/for-experts'}
              className="btn-primary mt-8 inline-flex"
            >
              {isCollege ? 'Explore for colleges' : 'Explore for experts'}
              <ArrowRight size={15} />
            </Link>
          </div>

          {/* Visual panel */}
          <div className={`rounded-2xl p-10 flex flex-col justify-center min-h-72
            ${isCollege ? 'bg-olive-700' : 'bg-moss-700'}`}
          >
            <div className="text-5xl mb-6">{isCollege ? '🏛️' : '🧑‍💻'}</div>
            <h3 className="text-2xl font-bold text-cream-100 mb-3">
              {isCollege
                ? 'Elevate your institution\'s technical capability'
                : 'Turn your expertise into academic impact'
              }
            </h3>
            <p className="text-cream-300 text-sm leading-relaxed mb-6">
              {isCollege
                ? 'Join 200+ institutions already running industry-grade projects, workshops, and mentoring programs through CONEXA.'
                : 'Join 1,400+ professionals who are shaping the next generation of engineers and technologists through structured academic engagements.'
              }
            </p>
            <div className="flex gap-4">
              {(isCollege
                ? [{ v: '200+', l: 'Institutions' }, { v: '3,800+', l: 'Projects' }]
                : [{ v: '1,400+', l: 'Experts' }, { v: '98%', l: 'Satisfaction' }]
              ).map(({ v, l }) => (
                <div key={l} className="bg-white/10 rounded-xl px-5 py-3">
                  <p className="text-xl font-bold text-cream-100">{v}</p>
                  <p className="text-xs text-cream-400">{l}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
