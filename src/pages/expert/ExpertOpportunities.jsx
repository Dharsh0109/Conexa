import { useState } from 'react'
import { Building2, Tag, Clock, IndianRupee, CalendarDays, ChevronDown, ChevronUp, Send, Check } from 'lucide-react'
import { opportunities as initialOpps } from '../../data/expertMockData.js'

const statusConfig = {
  new:         { label: 'New',         color: 'bg-sage-100 text-sage-700' },
  applied:     { label: 'Applied',     color: 'bg-moss-100 text-moss-700' },
  shortlisted: { label: 'Shortlisted', color: 'bg-terracotta-100 text-terracotta-600' },
  rejected:    { label: 'Not Selected',color: 'bg-sand-100 text-moss-400' },
}

const typeColor = {
  'Project Mentoring': 'bg-sage-50 text-sage-700 border-sage-200',
  'Workshop':          'bg-terracotta-50 text-terracotta-600 border-terracotta-200',
  'Guest Lecture':     'bg-moss-50 text-moss-700 border-moss-200',
  'Curriculum Design': 'bg-sand-100 text-moss-600 border-sand-300',
}

export default function ExpertOpportunities() {
  const [opps, setOpps]       = useState(initialOpps)
  const [expanded, setExpanded] = useState(null)
  const [filter, setFilter]   = useState('all')
  const [applied, setApplied] = useState(null)

  const filters = ['all', 'new', 'applied', 'shortlisted', 'rejected']

  const visible = filter === 'all' ? opps : opps.filter(o => o.status === filter)

  const handleApply = (id) => {
    setApplied(id)
    setTimeout(() => {
      setOpps(opps.map(o => o.id === id ? { ...o, status: 'applied' } : o))
      setApplied(null)
    }, 1000)
  }

  return (
    <div className="space-y-6 max-w-3xl">
      <div>
        <h2 className="text-xl font-bold text-moss-700">College Opportunities</h2>
        <p className="text-sm text-moss-400 mt-0.5">{opps.filter(o => o.status === 'new').length} new opportunities matching your profile.</p>
      </div>

      {/* Filter tabs */}
      <div className="flex gap-1 flex-wrap">
        {filters.map(f => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium capitalize transition-colors
              ${filter === f ? 'bg-sage-500 text-white' : 'bg-white border border-sand-200 text-moss-500 hover:bg-sand-50'}`}
          >
            {f === 'all' ? `All (${opps.length})` : `${statusConfig[f]?.label} (${opps.filter(o => o.status === f).length})`}
          </button>
        ))}
      </div>

      {/* Cards */}
      <div className="space-y-4">
        {visible.length === 0 && (
          <div className="card p-10 text-center">
            <p className="text-sm text-moss-400">No opportunities in this category.</p>
          </div>
        )}
        {visible.map(opp => {
          const isOpen = expanded === opp.id
          const cfg = statusConfig[opp.status]
          return (
            <div key={opp.id} className="card overflow-hidden">
              {/* Header */}
              <div className="p-5">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-start gap-3 flex-1 min-w-0">
                    <div className="w-10 h-10 rounded-xl bg-sand-100 flex items-center justify-center flex-shrink-0">
                      <Building2 size={18} className="text-moss-500" />
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <p className="text-sm font-semibold text-moss-800">{opp.role}</p>
                        <span className={`text-[10px] px-2 py-0.5 rounded-full font-medium ${cfg.color}`}>{cfg.label}</span>
                      </div>
                      <p className="text-xs text-moss-500 mt-0.5">{opp.college} · {opp.department}</p>
                      <div className="flex flex-wrap gap-3 mt-2 text-xs text-moss-400">
                        <span className="flex items-center gap-1"><Clock size={11} /> {opp.duration}</span>
                        <span className="flex items-center gap-1"><IndianRupee size={11} /> {opp.budget}</span>
                        <span className="flex items-center gap-1"><CalendarDays size={11} /> Deadline: {opp.deadline}</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 flex-shrink-0">
                    <span className={`text-[10px] px-2 py-0.5 rounded-full border font-medium ${typeColor[opp.type] ?? 'bg-sand-100 text-moss-500 border-sand-200'}`}>
                      {opp.type}
                    </span>
                    <button
                      onClick={() => setExpanded(isOpen ? null : opp.id)}
                      className="p-1.5 rounded hover:bg-sand-100 text-moss-400 transition-colors"
                    >
                      {isOpen ? <ChevronUp size={15} /> : <ChevronDown size={15} />}
                    </button>
                  </div>
                </div>

                {/* Tags */}
                <div className="flex flex-wrap gap-1.5 mt-3">
                  {opp.tags.map(t => (
                    <span key={t} className="flex items-center gap-1 px-2 py-0.5 rounded-full bg-sand-100 text-moss-500 text-[10px]">
                      <Tag size={9} />{t}
                    </span>
                  ))}
                </div>
              </div>

              {/* Expanded */}
              {isOpen && (
                <div className="px-5 pb-5 border-t border-sand-100 pt-4 space-y-4">
                  <p className="text-xs text-moss-600 leading-relaxed">{opp.description}</p>
                  <div className="flex items-center gap-2">
                    {opp.status === 'new' ? (
                      <button
                        onClick={() => handleApply(opp.id)}
                        disabled={applied === opp.id}
                        className="btn-primary text-xs py-1.5 flex items-center gap-1.5 disabled:opacity-70"
                      >
                        {applied === opp.id
                          ? <><Check size={13} /> Applying…</>
                          : <><Send size={13} /> Apply Now</>
                        }
                      </button>
                    ) : (
                      <span className={`text-xs px-3 py-1.5 rounded-lg font-medium ${cfg.color}`}>
                        {cfg.label}
                      </span>
                    )}
                    <span className="text-xs text-moss-400">Posted: {opp.postedDate}</span>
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
