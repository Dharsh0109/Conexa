import { useState } from 'react'
import { CheckCircle2, Circle, Clock, ChevronDown, ChevronUp, FileText } from 'lucide-react'
import { applications as initialApps } from '../../data/collegeMockData.js'

const statusConfig = {
  pending:             { label: 'Pending',             color: 'bg-sand-100 text-moss-500',             dot: 'bg-sand-400' },
  shortlisted:         { label: 'Shortlisted',         color: 'bg-terracotta-100 text-terracotta-600', dot: 'bg-terracotta-400' },
  interview_scheduled: { label: 'Interview Scheduled', color: 'bg-sage-100 text-sage-700',             dot: 'bg-sage-500' },
  confirmed:           { label: 'Confirmed',           color: 'bg-moss-100 text-moss-700',             dot: 'bg-moss-500' },
}

const typeColor = {
  'Project Mentoring': 'bg-sage-50 text-sage-700 border-sage-200',
  'Workshop':          'bg-terracotta-50 text-terracotta-600 border-terracotta-200',
  'Guest Lecture':     'bg-moss-50 text-moss-700 border-moss-200',
  'Curriculum Design': 'bg-sand-100 text-moss-600 border-sand-300',
}

const FILTERS = ['All', 'pending', 'shortlisted', 'interview_scheduled', 'confirmed']

export default function Applications() {
  const [apps] = useState(initialApps)
  const [expanded, setExpanded] = useState(null)
  const [filter, setFilter] = useState('All')

  const visible = filter === 'All' ? apps : apps.filter(a => a.status === filter)

  return (
    <div className="space-y-5 max-w-4xl">
      <div>
        <h2 className="text-xl font-bold text-moss-700">Applications & Requests</h2>
        <p className="text-sm text-moss-400 mt-0.5">{apps.length} total requests submitted.</p>
      </div>

      {/* Filter tabs */}
      <div className="flex gap-1.5 flex-wrap">
        {FILTERS.map(f => {
          const cfg = statusConfig[f]
          const count = f === 'All' ? apps.length : apps.filter(a => a.status === f).length
          return (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium capitalize transition-colors
                ${filter === f ? 'bg-sage-500 text-white' : 'bg-white border border-sand-200 text-moss-500 hover:bg-sand-50'}`}
            >
              {f === 'All' ? `All (${count})` : `${cfg.label} (${count})`}
            </button>
          )
        })}
      </div>

      {/* Application cards */}
      <div className="space-y-4">
        {visible.length === 0 && (
          <div className="card p-12 text-center">
            <FileText size={32} className="text-moss-300 mx-auto mb-3" />
            <p className="text-sm text-moss-400">No applications in this category.</p>
          </div>
        )}
        {visible.map(app => {
          const cfg = statusConfig[app.status]
          const isOpen = expanded === app.id
          return (
            <div key={app.id} className="card overflow-hidden">
              {/* Header */}
              <div className="p-5">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-start gap-3 flex-1 min-w-0">
                    <div className={`w-11 h-11 rounded-xl flex items-center justify-center text-white text-sm font-bold flex-shrink-0 ${app.expertAvatarColor}`}>
                      {app.expertAvatar}
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <p className="text-sm font-semibold text-moss-800">{app.expertName}</p>
                        <span className={`text-[10px] px-2 py-0.5 rounded-full font-medium ${cfg.color}`}>{cfg.label}</span>
                      </div>
                      <p className="text-xs text-moss-600 mt-0.5 font-medium">{app.title}</p>
                      <p className="text-[10px] text-moss-400 mt-0.5">{app.department} · {app.type} · {app.duration}</p>
                      <div className="flex items-center gap-3 mt-1 text-[10px] text-moss-400">
                        <span>Budget: <span className="font-medium text-moss-600">{app.budget}</span></span>
                        <span>Submitted: {app.submittedDate}</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 flex-shrink-0">
                    <span className={`text-[10px] px-2 py-0.5 rounded-full border font-medium ${typeColor[app.type] ?? 'bg-sand-100 text-moss-500 border-sand-200'}`}>
                      {app.type}
                    </span>
                    <button
                      onClick={() => setExpanded(isOpen ? null : app.id)}
                      className="p-1.5 rounded hover:bg-sand-100 text-moss-400 transition-colors"
                    >
                      {isOpen ? <ChevronUp size={15} /> : <ChevronDown size={15} />}
                    </button>
                  </div>
                </div>
              </div>

              {/* Expanded: description + timeline */}
              {isOpen && (
                <div className="px-5 pb-5 border-t border-sand-100 pt-4 space-y-5">
                  <p className="text-xs text-moss-600 leading-relaxed">{app.description}</p>

                  {/* Timeline */}
                  <div>
                    <p className="text-xs font-semibold text-moss-700 mb-4">Request Timeline</p>
                    <div className="space-y-0">
                      {app.timeline.map((step, i) => {
                        const isLast = i === app.timeline.length - 1
                        return (
                          <div key={i} className="flex gap-3">
                            <div className="flex flex-col items-center">
                              <div className={`w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 z-10
                                ${step.done ? 'bg-sage-500' : 'bg-white border-2 border-sand-300'}`}>
                                {step.done
                                  ? <CheckCircle2 size={14} className="text-white" />
                                  : <Circle size={10} className="text-moss-300" />}
                              </div>
                              {!isLast && <div className={`w-0.5 flex-1 my-1 ${step.done ? 'bg-sage-400' : 'bg-sand-200'}`} style={{ minHeight: '24px' }} />}
                            </div>
                            <div className={`pb-4 flex-1 ${isLast ? 'pb-0' : ''}`}>
                              <div className="flex items-center gap-2">
                                <p className={`text-xs font-medium ${step.done ? 'text-moss-700' : 'text-moss-400'}`}>{step.label}</p>
                                {step.date && <span className="text-[10px] text-moss-400">{step.date}</span>}
                                {!step.done && !step.date && <span className="text-[10px] text-moss-300">Pending</span>}
                              </div>
                            </div>
                          </div>
                        )
                      })}
                    </div>
                  </div>
                </div>
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}
