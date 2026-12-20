import { X, Star, CheckCircle2, XCircle, AlertCircle, User, CalendarClock, Tag, Building2 } from 'lucide-react'

const CRITERIA_LABELS = {
  technicalKnowledge:      'Technical Knowledge',
  practicalImplementation: 'Practical Implementation',
  problemSolving:          'Problem Solving',
  communication:           'Communication',
  projectUnderstanding:    'Project Understanding',
  subjectExpertise:        'Subject Expertise',
}

const RECOMMENDATION_CFG = {
  pass:               { label: 'Pass',                       color: 'bg-sage-100 text-sage-700 border-sage-300',             icon: CheckCircle2 },
  fail:               { label: 'Fail',                       color: 'bg-terracotta-100 text-terracotta-700 border-terracotta-300', icon: XCircle },
  further_evaluation: { label: 'Further Evaluation Required', color: 'bg-sand-100 text-moss-600 border-sand-300',             icon: AlertCircle },
  // legacy key from mock data
  strongly_recommend: { label: 'Strongly Recommended',       color: 'bg-sage-100 text-sage-700 border-sage-300',             icon: CheckCircle2 },
}

function Stars({ value }) {
  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map(n => (
        <Star
          key={n}
          size={13}
          className={n <= value ? 'fill-terracotta-400 text-terracotta-400' : 'fill-sand-200 text-sand-300'}
        />
      ))}
      <span className="ml-1.5 text-xs font-semibold text-moss-700">{value}/5</span>
    </div>
  )
}

function InfoChip({ icon: Icon, label, value }) {
  return (
    <div className="flex items-start gap-2">
      <Icon size={13} className="text-moss-400 flex-shrink-0 mt-0.5" />
      <div>
        <p className="text-[10px] text-moss-400 uppercase tracking-wide">{label}</p>
        <p className="text-xs font-medium text-moss-700 mt-0.5">{value}</p>
      </div>
    </div>
  )
}

export default function EvaluationDetailModal({ evaluation: ev, onClose }) {
  const recCfg = RECOMMENDATION_CFG[ev.recommendation] ?? RECOMMENDATION_CFG.further_evaluation
  const RecIcon = recCfg.icon

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-moss-900/40 backdrop-blur-sm">
      <div className="bg-white rounded-2xl shadow-modal w-full max-w-2xl max-h-[92vh] flex flex-col">

        {/* Header */}
        <div className="flex items-start justify-between px-6 py-4 border-b border-sand-200 flex-shrink-0">
          <div className="flex items-start gap-3">
            <div className={`w-11 h-11 rounded-xl flex items-center justify-center text-white text-sm font-bold flex-shrink-0 ${ev.expertAvatarColor}`}>
              {ev.expertAvatar}
            </div>
            <div>
              <p className="text-sm font-semibold text-moss-800">{ev.expertName}</p>
              <p className="text-xs text-moss-500 mt-0.5">{ev.expertHeadline}</p>
              <div className="flex items-center gap-2 mt-1.5 flex-wrap">
                <span className="flex items-center gap-1 text-[10px] px-2 py-0.5 rounded-full bg-sage-50 border border-sage-200 text-sage-700 font-medium">
                  <Star size={9} className="fill-terracotta-400 text-terracotta-400" />
                  {ev.averageScore?.toFixed(2)} avg
                </span>
                <span className={`flex items-center gap-1 text-[10px] px-2 py-0.5 rounded-full border font-medium ${recCfg.color}`}>
                  <RecIcon size={9} />{recCfg.label}
                </span>
              </div>
            </div>
          </div>
          <button onClick={onClose} className="p-1.5 rounded-lg hover:bg-sand-100 transition-colors flex-shrink-0">
            <X size={16} className="text-moss-500" />
          </button>
        </div>

        {/* Body */}
        <div className="overflow-y-auto flex-1 px-6 py-5 space-y-6">

          {/* Meta */}
          <div className="grid sm:grid-cols-3 gap-3 p-4 rounded-xl bg-sand-50 border border-sand-200">
            <InfoChip icon={CalendarClock} label="Evaluated On"  value={ev.evaluationDate ?? ev.interviewDate ?? '—'} />
            <InfoChip icon={User}          label="Evaluated By"  value={ev.evaluatedBy} />
            <InfoChip icon={Tag}           label="Category"      value={ev.evaluationCategory} />
            <InfoChip icon={Building2}     label="Department"    value={ev.department} />
          </div>

          {/* Criteria scores */}
          <div>
            <p className="text-xs font-semibold text-moss-600 uppercase tracking-wide mb-3">Criteria Scores</p>
            <div className="space-y-4">
              {Object.entries(ev.scores ?? {}).map(([key, score]) => (
                <div key={key} className="space-y-1.5">
                  <div className="flex items-center justify-between gap-2 flex-wrap">
                    <p className="text-sm font-medium text-moss-700">{CRITERIA_LABELS[key] ?? key}</p>
                    <Stars value={score} />
                  </div>
                  {ev.feedback?.[key] && (
                    <p className="text-xs text-moss-500 leading-relaxed pl-1 border-l-2 border-sand-200">
                      {ev.feedback[key]}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Strengths & Improvements */}
          {(ev.strengths || ev.improvements) && (
            <div className="grid sm:grid-cols-2 gap-4">
              {ev.strengths && (
                <div className="p-3 rounded-lg bg-sage-50 border border-sage-200">
                  <p className="text-[10px] font-semibold text-sage-700 uppercase tracking-wide mb-1.5">Key Strengths</p>
                  <p className="text-xs text-moss-600 leading-relaxed">{ev.strengths}</p>
                </div>
              )}
              {ev.improvements && (
                <div className="p-3 rounded-lg bg-terracotta-50 border border-terracotta-200">
                  <p className="text-[10px] font-semibold text-terracotta-700 uppercase tracking-wide mb-1.5">Areas for Improvement</p>
                  <p className="text-xs text-moss-600 leading-relaxed">{ev.improvements}</p>
                </div>
              )}
            </div>
          )}

          {/* Overall feedback */}
          {ev.overallFeedback && (
            <div className="p-4 rounded-xl bg-sand-50 border border-sand-200">
              <p className="text-[10px] font-semibold text-moss-500 uppercase tracking-wide mb-2">Overall Feedback</p>
              <p className="text-xs text-moss-600 leading-relaxed">{ev.overallFeedback}</p>
            </div>
          )}

          {/* Admin notice */}
          <div className="flex items-start gap-3 p-3 rounded-xl bg-terracotta-50 border border-terracotta-200">
            <AlertCircle size={14} className="text-terracotta-500 flex-shrink-0 mt-0.5" />
            <p className="text-xs text-terracotta-700 leading-relaxed">
              This evaluation has been submitted. Final expert verification is pending <strong>Super Admin approval</strong> and will not be granted automatically.
            </p>
          </div>

        </div>

        {/* Footer */}
        <div className="flex justify-end px-6 py-4 border-t border-sand-200 flex-shrink-0">
          <button onClick={onClose} className="btn-outline text-sm">Close</button>
        </div>

      </div>
    </div>
  )
}
