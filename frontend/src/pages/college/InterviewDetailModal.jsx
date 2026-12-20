import { X, CalendarClock, Clock, MapPin, Users, Tag, FileText, CheckCircle2, AlertCircle, XCircle, RotateCcw } from 'lucide-react'

const statusCfg = {
  scheduled:  { label: 'Scheduled',  color: 'bg-sage-100 text-sage-700',             icon: CalendarClock, border: 'border-l-sage-500' },
  completed:  { label: 'Completed',  color: 'bg-moss-100 text-moss-700',             icon: CheckCircle2,  border: 'border-l-moss-500' },
  cancelled:  { label: 'Cancelled',  color: 'bg-sand-100 text-moss-400',             icon: XCircle,       border: 'border-l-sand-400' },
  rescheduled:{ label: 'Rescheduled',color: 'bg-terracotta-100 text-terracotta-600', icon: RotateCcw,     border: 'border-l-terracotta-400' },
}

function Row({ icon: Icon, label, value }) {
  return (
    <div className="flex items-start gap-3">
      <Icon size={14} className="text-moss-400 flex-shrink-0 mt-0.5" />
      <div>
        <p className="text-[10px] text-moss-400 uppercase tracking-wide">{label}</p>
        <p className="text-xs font-medium text-moss-700 mt-0.5">{value}</p>
      </div>
    </div>
  )
}

export default function InterviewDetailModal({ interview, onClose, onReschedule, onCancel }) {
  const iv = interview
  const cfg = statusCfg[iv.status] ?? statusCfg.scheduled
  const StatusIcon = cfg.icon

  const dateStr = iv.date
    ? new Date(iv.date).toLocaleDateString('en-IN', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })
    : '—'

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-moss-900/40 backdrop-blur-sm">
      <div className="bg-white rounded-2xl shadow-modal w-full max-w-xl max-h-[90vh] flex flex-col">
        {/* Header */}
        <div className={`flex items-start justify-between px-6 py-4 border-b border-sand-200 border-l-4 rounded-tl-2xl ${cfg.border}`}>
          <div className="flex items-start gap-3">
            <div className={`w-10 h-10 rounded-xl flex items-center justify-center text-white text-sm font-bold flex-shrink-0 ${iv.expertAvatarColor}`}>
              {iv.expertAvatar}
            </div>
            <div>
              <p className="text-sm font-semibold text-moss-800">{iv.expertName}</p>
              <p className="text-xs text-moss-500 mt-0.5">{iv.expertHeadline}</p>
              <span className={`inline-flex items-center gap-1 mt-1.5 text-[10px] px-2 py-0.5 rounded-full font-medium ${cfg.color}`}>
                <StatusIcon size={10} />{cfg.label}
              </span>
            </div>
          </div>
          <button onClick={onClose} className="p-1.5 rounded-lg hover:bg-sand-100 transition-colors flex-shrink-0">
            <X size={16} className="text-moss-500" />
          </button>
        </div>

        {/* Body */}
        <div className="overflow-y-auto flex-1 px-6 py-5 space-y-5">
          <div className="grid sm:grid-cols-2 gap-4">
            <Row icon={CalendarClock} label="Date"        value={dateStr} />
            <Row icon={Clock}         label="Time"        value={`${iv.time} · ${iv.duration}`} />
            <Row icon={MapPin}        label="Location"    value={iv.location} />
            <Row icon={Tag}           label="Category"    value={iv.evaluationCategory} />
            <Row icon={FileText}      label="Department"  value={iv.department} />
            <Row icon={CalendarClock} label="Mode"        value={iv.mode ?? 'In-Person'} />
          </div>

          {/* Panel */}
          {iv.panel?.length > 0 && (
            <div>
              <p className="text-xs font-semibold text-moss-600 mb-2 flex items-center gap-1.5">
                <Users size={13} className="text-moss-400" /> Interview Panel
              </p>
              <div className="flex flex-wrap gap-1.5">
                {iv.panel.map(p => (
                  <span key={p} className="text-[10px] px-2.5 py-1 rounded-full bg-sage-50 border border-sage-200 text-sage-700">{p}</span>
                ))}
              </div>
            </div>
          )}

          {/* Notes */}
          {iv.notes && (
            <div className="p-3 rounded-lg bg-sand-50 border border-sand-200">
              <p className="text-[10px] font-semibold text-moss-500 uppercase tracking-wide mb-1">Instructions / Notes</p>
              <p className="text-xs text-moss-600 leading-relaxed">{iv.notes}</p>
            </div>
          )}
        </div>

        {/* Footer actions */}
        {iv.status === 'scheduled' && (
          <div className="flex items-center gap-2 px-6 py-4 border-t border-sand-200 flex-shrink-0">
            <button onClick={() => { onClose(); onReschedule(iv) }}
              className="btn-outline text-xs flex items-center gap-1.5">
              <RotateCcw size={13} /> Reschedule
            </button>
            <button onClick={() => { onClose(); onCancel(iv.id) }}
              className="flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium text-terracotta-600 border border-terracotta-200 hover:bg-terracotta-50 transition-colors">
              <XCircle size={13} /> Cancel Interview
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
