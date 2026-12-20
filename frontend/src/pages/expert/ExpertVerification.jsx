import { CheckCircle2, Clock, Circle, ShieldCheck } from 'lucide-react'
import { verificationSteps } from '../../data/expertMockData.js'

const stepConfig = {
  completed: {
    icon: CheckCircle2,
    ring: 'border-sage-500 bg-sage-500',
    iconColor: 'text-white',
    label: 'bg-sage-100 text-sage-700',
    line: 'bg-sage-400',
  },
  current: {
    icon: Clock,
    ring: 'border-terracotta-400 bg-terracotta-400',
    iconColor: 'text-white',
    label: 'bg-terracotta-100 text-terracotta-600',
    line: 'bg-sand-200',
  },
  upcoming: {
    icon: Circle,
    ring: 'border-sand-300 bg-white',
    iconColor: 'text-moss-300',
    label: 'bg-sand-100 text-moss-400',
    line: 'bg-sand-200',
  },
}

export default function ExpertVerification() {
  const completed = verificationSteps.filter(s => s.status === 'completed').length
  const total     = verificationSteps.length
  const pct       = Math.round((completed / total) * 100)

  return (
    <div className="space-y-6 max-w-2xl">
      <div>
        <h2 className="text-xl font-bold text-moss-700">Verification Status</h2>
        <p className="text-sm text-moss-400 mt-0.5">Track your progress through the CONEXA expert verification process.</p>
      </div>

      {/* Progress summary */}
      <div className="card p-5 flex items-center gap-5">
        <div className="relative w-20 h-20 flex-shrink-0">
          <svg className="w-20 h-20 -rotate-90" viewBox="0 0 80 80">
            <circle cx="40" cy="40" r="32" fill="none" stroke="#e5dac8" strokeWidth="8" />
            <circle
              cx="40" cy="40" r="32" fill="none"
              stroke="#527a50" strokeWidth="8"
              strokeDasharray={`${2 * Math.PI * 32}`}
              strokeDashoffset={`${2 * Math.PI * 32 * (1 - pct / 100)}`}
              strokeLinecap="round"
              className="transition-all duration-700"
            />
          </svg>
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-sm font-bold text-moss-700">{pct}%</span>
          </div>
        </div>
        <div>
          <p className="text-base font-semibold text-moss-700">{completed} of {total} stages complete</p>
          <p className="text-xs text-moss-400 mt-1">
            Current stage: <span className="text-terracotta-500 font-medium">
              {verificationSteps.find(s => s.status === 'current')?.label}
            </span>
          </p>
          <p className="text-xs text-moss-400 mt-1">
            Estimated completion: <span className="font-medium text-moss-600">7–10 business days</span>
          </p>
        </div>
      </div>

      {/* Step tracker */}
      <div className="card p-6">
        <p className="text-sm font-semibold text-moss-700 mb-6">Verification Pipeline</p>
        <div className="space-y-0">
          {verificationSteps.map((step, i) => {
            const cfg = stepConfig[step.status]
            const Icon = cfg.icon
            const isLast = i === verificationSteps.length - 1

            return (
              <div key={step.id} className="flex gap-4">
                {/* Left: icon + line */}
                <div className="flex flex-col items-center">
                  <div className={`w-9 h-9 rounded-full border-2 flex items-center justify-center flex-shrink-0 z-10 ${cfg.ring}`}>
                    <Icon size={16} className={cfg.iconColor} />
                  </div>
                  {!isLast && <div className={`w-0.5 flex-1 my-1 ${cfg.line}`} style={{ minHeight: '32px' }} />}
                </div>

                {/* Right: content */}
                <div className={`pb-6 flex-1 ${isLast ? 'pb-0' : ''}`}>
                  <div className="flex items-center gap-2 flex-wrap">
                    <p className={`text-sm font-semibold ${step.status === 'upcoming' ? 'text-moss-400' : 'text-moss-800'}`}>
                      {step.label}
                    </p>
                    <span className={`text-[10px] px-2 py-0.5 rounded-full font-medium ${cfg.label}`}>
                      {step.status === 'completed' ? 'Completed' : step.status === 'current' ? 'In Progress' : 'Upcoming'}
                    </span>
                    {step.date && <span className="text-[10px] text-moss-400">{step.date}</span>}
                  </div>
                  <p className={`text-xs mt-1 leading-relaxed ${step.status === 'upcoming' ? 'text-moss-300' : 'text-moss-500'}`}>
                    {step.description}
                  </p>
                </div>
              </div>
            )
          })}
        </div>
      </div>

      {/* Info box */}
      <div className="flex items-start gap-3 p-4 rounded-xl bg-sage-50 border border-sage-200">
        <ShieldCheck size={16} className="text-sage-600 flex-shrink-0 mt-0.5" />
        <div>
          <p className="text-xs font-semibold text-sage-700">About the Verification Process</p>
          <p className="text-xs text-sage-600 mt-1 leading-relaxed">
            CONEXA's 7-stage verification ensures only qualified experts receive the Verified badge.
            Less than 30% of applicants pass all stages. Once verified, your badge is visible to all
            institutions on the platform.
          </p>
        </div>
      </div>
    </div>
  )
}
