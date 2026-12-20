import { useState } from 'react'
import { CalendarClock, Plus, LayoutList, Calendar, CheckCircle2, XCircle, RotateCcw, Search } from 'lucide-react'
import { useInterviews } from '../../context/InterviewContext.jsx'
import CalendarView from './CalendarView.jsx'
import InterviewDetailModal from './InterviewDetailModal.jsx'
import ScheduleModal from './ScheduleModal.jsx'

const STATUS_TABS = [
  { key: 'all',       label: 'All' },
  { key: 'scheduled', label: 'Scheduled' },
  { key: 'completed', label: 'Completed' },
  { key: 'cancelled', label: 'Cancelled' },
]

const statusCfg = {
  scheduled:   { label: 'Scheduled',   color: 'bg-sage-100 text-sage-700',             dot: 'bg-sage-500' },
  completed:   { label: 'Completed',   color: 'bg-moss-100 text-moss-700',             dot: 'bg-moss-500' },
  cancelled:   { label: 'Cancelled',   color: 'bg-sand-100 text-moss-400',             dot: 'bg-sand-400' },
  rescheduled: { label: 'Rescheduled', color: 'bg-terracotta-100 text-terracotta-600', dot: 'bg-terracotta-400' },
}

export default function InterviewManagement() {
  const { interviews, scheduleInterview, rescheduleInterview, cancelInterview } = useInterviews()

  const [view,        setView]        = useState('list')   // 'list' | 'calendar'
  const [statusTab,   setStatusTab]   = useState('all')
  const [search,      setSearch]      = useState('')
  const [selected,    setSelected]    = useState(null)     // for detail modal
  const [scheduleFor, setScheduleFor] = useState(null)     // null | 'new' | interview obj (reschedule)

  // ── Derived list ──────────────────────────────────────────────
  const filtered = interviews.filter(iv => {
    if (statusTab !== 'all' && iv.status !== statusTab) return false
    if (search) {
      const q = search.toLowerCase()
      return (
        iv.expertName?.toLowerCase().includes(q) ||
        iv.department?.toLowerCase().includes(q) ||
        iv.evaluationCategory?.toLowerCase().includes(q)
      )
    }
    return true
  })

  // ── Handlers ──────────────────────────────────────────────────
  const handleScheduleConfirm = (payload) => {
    if (scheduleFor && scheduleFor !== 'new') {
      rescheduleInterview(scheduleFor.id, payload)
    } else {
      scheduleInterview(payload)
    }
    setScheduleFor(null)
  }

  const handleCancel = (id) => {
    cancelInterview(id)
    setSelected(null)
  }

  // ── Stats bar ─────────────────────────────────────────────────
  const counts = interviews.reduce((acc, iv) => {
    acc[iv.status] = (acc[iv.status] ?? 0) + 1
    return acc
  }, {})

  return (
    <div className="space-y-6">
      {/* Page header */}
      <div className="flex items-start justify-between gap-4 flex-wrap">
        <div>
          <h1 className="text-xl font-bold text-moss-700">Interview Management</h1>
          <p className="text-sm text-moss-400 mt-0.5">Schedule and manage expert interviews for your college.</p>
        </div>
        <button
          onClick={() => setScheduleFor('new')}
          className="btn-primary text-sm flex items-center gap-2 flex-shrink-0"
        >
          <Plus size={15} /> Schedule Interview
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {[
          ['Total',     interviews.length,       'bg-sage-50 border-sage-200 text-sage-700'],
          ['Scheduled', counts.scheduled ?? 0,   'bg-sage-50 border-sage-200 text-sage-700'],
          ['Completed', counts.completed ?? 0,   'bg-moss-50 border-moss-200 text-moss-700'],
          ['Cancelled', counts.cancelled ?? 0,   'bg-sand-50 border-sand-200 text-moss-500'],
        ].map(([label, val, cls]) => (
          <div key={label} className={`rounded-xl border px-4 py-3 ${cls}`}>
            <p className="text-2xl font-bold">{val}</p>
            <p className="text-xs mt-0.5 opacity-70">{label}</p>
          </div>
        ))}
      </div>

      {/* Toolbar */}
      <div className="flex flex-wrap items-center gap-3">
        {/* Status tabs */}
        <div className="flex gap-1 bg-sand-100 rounded-lg p-1">
          {STATUS_TABS.map(t => (
            <button
              key={t.key}
              onClick={() => setStatusTab(t.key)}
              className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors
                ${statusTab === t.key ? 'bg-white text-moss-700 shadow-sm' : 'text-moss-500 hover:text-moss-700'}`}
            >
              {t.label}
            </button>
          ))}
        </div>

        {/* Search */}
        <div className="relative flex-1 min-w-[180px]">
          <Search size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-moss-400" />
          <input
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Search expert, department…"
            className="input-base text-sm pl-8 w-full"
          />
        </div>

        {/* View toggle */}
        <div className="flex gap-1 bg-sand-100 rounded-lg p-1 ml-auto">
          {[['list', LayoutList], ['calendar', Calendar]].map(([v, Icon]) => (
            <button
              key={v}
              onClick={() => setView(v)}
              className={`p-1.5 rounded-md transition-colors
                ${view === v ? 'bg-white text-moss-700 shadow-sm' : 'text-moss-400 hover:text-moss-600'}`}
            >
              <Icon size={15} />
            </button>
          ))}
        </div>
      </div>

      {/* Content */}
      {view === 'calendar' ? (
        <CalendarView interviews={filtered} onSelectInterview={setSelected} />
      ) : (
        <div className="space-y-3">
          {filtered.length === 0 && (
            <div className="card p-12 text-center">
              <CalendarClock size={32} className="text-moss-300 mx-auto mb-3" />
              <p className="text-sm text-moss-500">No interviews found.</p>
              <p className="text-xs text-moss-400 mt-1">Try adjusting your filters or schedule a new interview.</p>
            </div>
          )}

          {filtered.map(iv => {
            const cfg = statusCfg[iv.status] ?? statusCfg.scheduled
            const dateStr = iv.date
              ? new Date(iv.date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })
              : '—'

            return (
              <div
                key={iv.id}
                onClick={() => setSelected(iv)}
                className="card p-4 flex items-center gap-4 cursor-pointer hover:shadow-md transition-shadow"
              >
                {/* Avatar */}
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center text-white text-xs font-bold flex-shrink-0 ${iv.expertAvatarColor}`}>
                  {iv.expertAvatar}
                </div>

                {/* Main info */}
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-moss-800 truncate">{iv.expertName}</p>
                  <p className="text-xs text-moss-500 truncate">{iv.evaluationCategory} · {iv.department}</p>
                </div>

                {/* Date + time */}
                <div className="hidden sm:block text-right flex-shrink-0">
                  <p className="text-xs font-medium text-moss-700">{dateStr}</p>
                  <p className="text-[10px] text-moss-400 mt-0.5">{iv.time} · {iv.duration}</p>
                </div>

                {/* Status badge */}
                <span className={`flex items-center gap-1.5 text-[10px] px-2.5 py-1 rounded-full font-medium flex-shrink-0 ${cfg.color}`}>
                  <span className={`w-1.5 h-1.5 rounded-full ${cfg.dot}`} />
                  {cfg.label}
                </span>

                {/* Quick actions */}
                {iv.status === 'scheduled' && (
                  <div className="flex gap-1 flex-shrink-0" onClick={e => e.stopPropagation()}>
                    <button
                      onClick={() => setScheduleFor(iv)}
                      title="Reschedule"
                      className="p-1.5 rounded-lg hover:bg-sand-100 text-moss-400 hover:text-moss-600 transition-colors"
                    >
                      <RotateCcw size={13} />
                    </button>
                    <button
                      onClick={() => handleCancel(iv.id)}
                      title="Cancel"
                      className="p-1.5 rounded-lg hover:bg-terracotta-50 text-moss-400 hover:text-terracotta-500 transition-colors"
                    >
                      <XCircle size={13} />
                    </button>
                  </div>
                )}
                {iv.status === 'completed' && (
                  <CheckCircle2 size={16} className="text-moss-400 flex-shrink-0" />
                )}
              </div>
            )
          })}
        </div>
      )}

      {/* Detail modal */}
      {selected && (
        <InterviewDetailModal
          interview={selected}
          onClose={() => setSelected(null)}
          onReschedule={(iv) => setScheduleFor(iv)}
          onCancel={handleCancel}
        />
      )}

      {/* Schedule / Reschedule modal */}
      {scheduleFor && (
        <ScheduleModal
          mode={scheduleFor === 'new' ? 'schedule' : 'reschedule'}
          existing={scheduleFor !== 'new' ? scheduleFor : null}
          onConfirm={handleScheduleConfirm}
          onClose={() => setScheduleFor(null)}
        />
      )}
    </div>
  )
}
