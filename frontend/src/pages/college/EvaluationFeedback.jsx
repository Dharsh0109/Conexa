import { useState } from 'react'
import {
  ClipboardList, CheckCircle2, ShieldAlert, Star,
  CalendarClock, Tag, Building2, AlertCircle, Eye,
  ClipboardCheck, Clock,
} from 'lucide-react'
import { useInterviews }  from '../../context/InterviewContext.jsx'
import { useEvaluations } from '../../context/EvaluationContext.jsx'
import { ToastContainer } from '../../components/dashboard/ToastNotification.jsx'
import { useToast }       from '../../hooks/useToast.js'
import EvaluationForm        from './EvaluationForm.jsx'
import EvaluationDetailModal from './EvaluationDetailModal.jsx'

// ── Helpers ───────────────────────────────────────────────────
const TABS = [
  { key: 'pending',     label: 'Pending Evaluations',   icon: Clock },
  { key: 'completed',   label: 'Completed Evaluations', icon: ClipboardCheck },
  { key: 'awaiting',    label: 'Awaiting Verification', icon: ShieldAlert },
]

const REC_CFG = {
  pass:               { label: 'Pass',                       color: 'bg-sage-100 text-sage-700' },
  fail:               { label: 'Fail',                       color: 'bg-terracotta-100 text-terracotta-700' },
  further_evaluation: { label: 'Further Evaluation',         color: 'bg-sand-100 text-moss-600' },
  strongly_recommend: { label: 'Strongly Recommended',       color: 'bg-sage-100 text-sage-700' },
}

function ScoreBar({ score }) {
  const pct = (score / 5) * 100
  const color = score >= 4 ? 'bg-sage-500' : score >= 3 ? 'bg-moss-400' : 'bg-terracotta-400'
  return (
    <div className="flex items-center gap-2">
      <div className="flex-1 h-1.5 bg-sand-200 rounded-full overflow-hidden">
        <div className={`h-full rounded-full transition-all ${color}`} style={{ width: `${pct}%` }} />
      </div>
      <span className="text-xs font-semibold text-moss-700 w-8 text-right">{score?.toFixed(2)}</span>
    </div>
  )
}

// ── Main page ─────────────────────────────────────────────────
export default function EvaluationFeedback() {
  const { interviews, markInterviewEvaluated } = useInterviews()
  const { evaluations, verifiedExperts, submitEvaluation } = useEvaluations()
  const { toasts, toast, dismiss } = useToast()

  const [activeTab,    setActiveTab]    = useState('pending')
  const [formFor,      setFormFor]      = useState(null)   // interview obj → open form
  const [detailFor,    setDetailFor]    = useState(null)   // evaluation obj → open detail

  // Pending = completed interviews that haven't been evaluated yet
  const evaluatedInterviewIds = new Set(evaluations.map(e => e.interviewId))
  const pendingInterviews = interviews.filter(
    iv => iv.status === 'completed' && !evaluatedInterviewIds.has(iv.id)
  )

  // ── Submit handler ────────────────────────────────────────
  const handleSubmit = (payload) => {
    submitEvaluation(payload, markInterviewEvaluated)
    setFormFor(null)
    toast({
      type:    'success',
      title:   'Evaluation Submitted',
      message: `Evaluation for ${payload.expertName} has been saved. Awaiting Super Admin approval.`,
    })
  }

  // ── Stats ─────────────────────────────────────────────────
  const awaitingCount = verifiedExperts.filter(v => v.verificationStatus === 'pending_admin').length

  return (
    <div className="space-y-6">

      {/* Page header */}
      <div>
        <h1 className="text-xl font-bold text-moss-700">Evaluation & Feedback</h1>
        <p className="text-sm text-moss-400 mt-0.5">
          Evaluate experts after in-person interviews. Final verification requires Super Admin approval.
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-3">
        {[
          ['Pending',    pendingInterviews.length, 'bg-terracotta-50 border-terracotta-200 text-terracotta-700'],
          ['Completed',  evaluations.length,        'bg-moss-50 border-moss-200 text-moss-700'],
          ['Awaiting Approval', awaitingCount,      'bg-sand-50 border-sand-200 text-moss-600'],
        ].map(([label, val, cls]) => (
          <div key={label} className={`rounded-xl border px-4 py-3 ${cls}`}>
            <p className="text-2xl font-bold">{val}</p>
            <p className="text-xs mt-0.5 opacity-70">{label}</p>
          </div>
        ))}
      </div>

      {/* Tabs */}
      <div className="flex gap-1 bg-sand-100 rounded-lg p-1 w-fit">
        {TABS.map(({ key, label, icon: Icon }) => (
          <button
            key={key}
            onClick={() => setActiveTab(key)}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium transition-colors
              ${activeTab === key ? 'bg-white text-moss-700 shadow-sm' : 'text-moss-500 hover:text-moss-700'}`}
          >
            <Icon size={13} />
            {label}
            {key === 'pending' && pendingInterviews.length > 0 && (
              <span className="ml-0.5 w-4 h-4 rounded-full bg-terracotta-400 text-white text-[9px] font-bold flex items-center justify-center">
                {pendingInterviews.length}
              </span>
            )}
          </button>
        ))}
      </div>

      {/* ── Tab: Pending ── */}
      {activeTab === 'pending' && (
        <div className="space-y-3">
          {pendingInterviews.length === 0 && (
            <div className="card p-12 text-center">
              <ClipboardList size={32} className="text-moss-300 mx-auto mb-3" />
              <p className="text-sm text-moss-500">No pending evaluations.</p>
              <p className="text-xs text-moss-400 mt-1">
                Evaluations appear here once an interview is marked as completed.
              </p>
            </div>
          )}
          {pendingInterviews.map(iv => {
            const dateStr = iv.date
              ? new Date(iv.date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })
              : '—'
            return (
              <div key={iv.id} className="card p-5 flex items-start gap-4">
                <div className={`w-11 h-11 rounded-xl flex items-center justify-center text-white text-sm font-bold flex-shrink-0 ${iv.expertAvatarColor}`}>
                  {iv.expertAvatar}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-moss-800">{iv.expertName}</p>
                  <p className="text-xs text-moss-500 mt-0.5">{iv.expertHeadline}</p>
                  <div className="flex flex-wrap gap-3 mt-2">
                    <span className="flex items-center gap-1 text-[10px] text-moss-500">
                      <Tag size={10} className="text-moss-400" />{iv.evaluationCategory}
                    </span>
                    <span className="flex items-center gap-1 text-[10px] text-moss-500">
                      <Building2 size={10} className="text-moss-400" />{iv.department}
                    </span>
                    <span className="flex items-center gap-1 text-[10px] text-moss-500">
                      <CalendarClock size={10} className="text-moss-400" />{dateStr} · {iv.time}
                    </span>
                  </div>
                  {iv.panel?.length > 0 && (
                    <div className="flex flex-wrap gap-1 mt-2">
                      {iv.panel.map(p => (
                        <span key={p} className="text-[10px] px-2 py-0.5 rounded-full bg-sage-50 border border-sage-200 text-sage-700">
                          {p}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
                <button
                  onClick={() => setFormFor(iv)}
                  className="btn-primary text-xs flex-shrink-0 flex items-center gap-1.5"
                >
                  <ClipboardList size={13} /> Evaluate
                </button>
              </div>
            )
          })}
        </div>
      )}

      {/* ── Tab: Completed ── */}
      {activeTab === 'completed' && (
        <div className="space-y-3">
          {evaluations.length === 0 && (
            <div className="card p-12 text-center">
              <CheckCircle2 size={32} className="text-moss-300 mx-auto mb-3" />
              <p className="text-sm text-moss-500">No evaluations submitted yet.</p>
            </div>
          )}
          {evaluations.map(ev => {
            const recCfg = REC_CFG[ev.recommendation] ?? REC_CFG.further_evaluation
            return (
              <div key={ev.id} className="card p-5">
                <div className="flex items-start gap-4">
                  <div className={`w-11 h-11 rounded-xl flex items-center justify-center text-white text-sm font-bold flex-shrink-0 ${ev.expertAvatarColor}`}>
                    {ev.expertAvatar}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-3 flex-wrap">
                      <div>
                        <p className="text-sm font-semibold text-moss-800">{ev.expertName}</p>
                        <p className="text-xs text-moss-500 mt-0.5">{ev.engagementTitle ?? ev.evaluationCategory}</p>
                      </div>
                      <div className="flex items-center gap-2 flex-shrink-0">
                        <span className={`text-[10px] px-2.5 py-1 rounded-full font-medium ${recCfg.color}`}>
                          {recCfg.label}
                        </span>
                        <button
                          onClick={() => setDetailFor(ev)}
                          className="btn-outline text-xs flex items-center gap-1.5 py-1"
                        >
                          <Eye size={12} /> View
                        </button>
                      </div>
                    </div>

                    {/* Score bar */}
                    <div className="mt-3">
                      <div className="flex items-center justify-between mb-1">
                        <p className="text-[10px] text-moss-400 uppercase tracking-wide">Average Score</p>
                        <div className="flex items-center gap-1">
                          <Star size={11} className="fill-terracotta-400 text-terracotta-400" />
                          <span className="text-xs font-bold text-moss-700">{ev.averageScore?.toFixed(2)} / 5.00</span>
                        </div>
                      </div>
                      <ScoreBar score={ev.averageScore} />
                    </div>

                    <div className="flex flex-wrap gap-3 mt-2">
                      <span className="flex items-center gap-1 text-[10px] text-moss-500">
                        <CalendarClock size={10} className="text-moss-400" />
                        {ev.evaluationDate ?? ev.interviewDate}
                      </span>
                      <span className="flex items-center gap-1 text-[10px] text-moss-500">
                        Evaluated by {ev.evaluatedBy}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      )}

      {/* ── Tab: Awaiting Verification ── */}
      {activeTab === 'awaiting' && (
        <div className="space-y-4">
          {/* Info banner */}
          <div className="flex items-start gap-3 p-4 rounded-xl bg-terracotta-50 border border-terracotta-200">
            <AlertCircle size={15} className="text-terracotta-500 flex-shrink-0 mt-0.5" />
            <p className="text-xs text-terracotta-700 leading-relaxed">
              Experts listed here have completed their evaluation and are awaiting <strong>Super Admin approval</strong> before being granted verified status. No action is required from the college at this stage.
            </p>
          </div>

          {verifiedExperts.filter(v => v.verificationStatus === 'pending_admin').length === 0 && (
            <div className="card p-12 text-center">
              <ShieldAlert size={32} className="text-moss-300 mx-auto mb-3" />
              <p className="text-sm text-moss-500">No experts awaiting verification.</p>
            </div>
          )}

          {verifiedExperts
            .filter(v => v.verificationStatus === 'pending_admin')
            .map(v => {
              const recCfg = REC_CFG[v.recommendation] ?? REC_CFG.further_evaluation
              return (
                <div key={v.id} className="card p-5 flex items-start gap-4">
                  <div className={`w-11 h-11 rounded-xl flex items-center justify-center text-white text-sm font-bold flex-shrink-0 ${v.expertAvatarColor}`}>
                    {v.expertAvatar}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-3 flex-wrap">
                      <div>
                        <p className="text-sm font-semibold text-moss-800">{v.expertName}</p>
                        <p className="text-xs text-moss-500 mt-0.5">{v.headline}</p>
                      </div>
                      <span className="flex items-center gap-1.5 text-[10px] px-2.5 py-1 rounded-full bg-terracotta-50 border border-terracotta-200 text-terracotta-600 font-medium flex-shrink-0">
                        <AlertCircle size={9} /> Pending Admin Approval
                      </span>
                    </div>
                    <div className="flex flex-wrap gap-3 mt-2">
                      <span className="flex items-center gap-1 text-[10px] text-moss-500">
                        <Tag size={10} className="text-moss-400" />{v.engagementType}
                      </span>
                      <span className="flex items-center gap-1 text-[10px] text-moss-500">
                        <Building2 size={10} className="text-moss-400" />{v.department}
                      </span>
                      {v.lastEvaluationScore != null && (
                        <span className="flex items-center gap-1 text-[10px] text-moss-500">
                          <Star size={10} className="fill-terracotta-400 text-terracotta-400" />
                          Score: {v.lastEvaluationScore?.toFixed(2)}
                        </span>
                      )}
                      {v.recommendation && (
                        <span className={`text-[10px] px-2 py-0.5 rounded-full font-medium ${recCfg.color}`}>
                          {recCfg.label}
                        </span>
                      )}
                    </div>
                    {v.skills?.length > 0 && (
                      <div className="flex flex-wrap gap-1 mt-2">
                        {v.skills.map(s => (
                          <span key={s} className="text-[10px] px-2 py-0.5 rounded-full bg-sand-100 border border-sand-200 text-moss-600">
                            {s}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              )
            })}
        </div>
      )}

      {/* Evaluation form modal */}
      {formFor && (
        <EvaluationForm
          interview={formFor}
          onSubmit={handleSubmit}
          onClose={() => setFormFor(null)}
        />
      )}

      {/* Evaluation detail modal */}
      {detailFor && (
        <EvaluationDetailModal
          evaluation={detailFor}
          onClose={() => setDetailFor(null)}
        />
      )}

      {/* Toast notifications */}
      <ToastContainer toasts={toasts} onDismiss={dismiss} />
    </div>
  )
}
