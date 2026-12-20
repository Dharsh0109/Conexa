import { CalendarClock, MapPin, User, Clock, Building2, FileText, CheckCircle2, AlertCircle } from 'lucide-react'
import { useInterviews } from '../../context/InterviewContext.jsx'

const statusConfig = {
  confirmed: { label: 'Confirmed', color: 'bg-sage-100 text-sage-700', icon: CheckCircle2, iconColor: 'text-sage-600' },
  pending:   { label: 'Pending',   color: 'bg-terracotta-100 text-terracotta-600', icon: AlertCircle, iconColor: 'text-terracotta-500' },
}

function InfoRow({ icon: Icon, label, value }) {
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

export default function ExpertInterviews() {
  const { interviews } = useInterviews()
  return (
    <div className="space-y-6 max-w-3xl">
      <div>
        <h2 className="text-xl font-bold text-moss-700">Interview Schedule</h2>
        <p className="text-sm text-moss-400 mt-0.5">{interviews.length} interview{interviews.length !== 1 ? 's' : ''} scheduled.</p>
      </div>

      {interviews.length === 0 && (
        <div className="card p-12 text-center">
          <CalendarClock size={32} className="text-moss-300 mx-auto mb-3" />
          <p className="text-sm text-moss-500">No interviews scheduled yet.</p>
          <p className="text-xs text-moss-400 mt-1">Interviews will appear here once a college schedules one with you.</p>
        </div>
      )}

      <div className="space-y-5">
        {interviews.map(iv => {
          const cfg = statusConfig[iv.status] ?? statusConfig.pending
          const StatusIcon = cfg.icon

          // Format date nicely
          const dateObj = new Date(iv.date)
          const dateStr = dateObj.toLocaleDateString('en-IN', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })

          return (
            <div key={iv.id} className={`card overflow-hidden border-l-4 ${iv.status === 'confirmed' ? 'border-l-sage-500' : 'border-l-terracotta-400'}`}>
              {/* Header */}
              <div className="p-5 flex items-start justify-between gap-3">
                <div className="flex items-start gap-3">
                  <div className={`w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0
                    ${iv.status === 'confirmed' ? 'bg-sage-100' : 'bg-terracotta-100'}`}>
                    <CalendarClock size={20} className={iv.status === 'confirmed' ? 'text-sage-600' : 'text-terracotta-500'} />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-moss-800">{iv.role}</p>
                    <p className="text-xs text-moss-500 mt-0.5">{iv.college} · {iv.department}</p>
                  </div>
                </div>
                <span className={`flex items-center gap-1.5 text-xs px-2.5 py-1 rounded-full font-medium flex-shrink-0 ${cfg.color}`}>
                  <StatusIcon size={12} className={cfg.iconColor} />
                  {cfg.label}
                </span>
              </div>

              {/* Details grid */}
              <div className="px-5 pb-5 grid sm:grid-cols-2 gap-4 border-t border-sand-100 pt-4">
                <InfoRow icon={CalendarClock} label="Date"        value={dateStr} />
                <InfoRow icon={Clock}         label="Time & Duration" value={`${iv.time} · ${iv.duration}`} />
                <InfoRow icon={User}          label="Interviewer" value={iv.interviewer} />
                <InfoRow icon={Building2}     label="Mode"        value={iv.mode} />
                <div className="sm:col-span-2">
                  <InfoRow icon={MapPin} label="Location" value={iv.location} />
                </div>
              </div>

              {/* Notes */}
              {iv.notes && (
                <div className="mx-5 mb-5 flex items-start gap-3 p-3 rounded-lg bg-sand-50 border border-sand-200">
                  <FileText size={14} className="text-moss-400 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="text-[10px] font-semibold text-moss-500 uppercase tracking-wide mb-1">Preparation Notes</p>
                    <p className="text-xs text-moss-600 leading-relaxed">{iv.notes}</p>
                  </div>
                </div>
              )}

              {/* Actions */}
              <div className="px-5 pb-5 flex gap-2">
                <button className="btn-outline text-xs py-1.5">Add to Calendar</button>
                {iv.status === 'pending' && (
                  <button className="btn-primary text-xs py-1.5">Confirm Attendance</button>
                )}
              </div>
            </div>
          )
        })}
      </div>

      {/* Info note */}
      <div className="flex items-start gap-3 p-4 rounded-xl bg-sage-50 border border-sage-200">
        <CalendarClock size={15} className="text-sage-600 flex-shrink-0 mt-0.5" />
        <p className="text-xs text-sage-700 leading-relaxed">
          All interviews are <strong>in-person</strong> at the college campus. Please arrive 15 minutes early
          and carry a printed copy of your certifications and portfolio summary.
        </p>
      </div>
    </div>
  )
}
