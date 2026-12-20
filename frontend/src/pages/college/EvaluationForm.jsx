import { useState } from 'react'
import { X, Star, AlertCircle, CalendarClock, MapPin, Users, Tag, User } from 'lucide-react'
import { collegeProfile } from '../../data/collegeMockData.js'

// ── Constants ─────────────────────────────────────────────────
const CRITERIA = [
  {
    key:         'technicalKnowledge',
    label:       'Technical Knowledge',
    description: 'Depth and accuracy of domain-specific technical knowledge',
  },
  {
    key:         'practicalImplementation',
    label:       'Practical Implementation',
    description: 'Ability to translate theory into real-world, hands-on solutions',
  },
  {
    key:         'problemSolving',
    label:       'Problem Solving',
    description: 'Approach to identifying, analysing, and resolving complex problems',
  },
  {
    key:         'communication',
    label:       'Communication',
    description: 'Clarity, structure, and effectiveness of verbal communication',
  },
  {
    key:         'projectUnderstanding',
    label:       'Project Understanding',
    description: "Comprehension of the college's engagement goals and requirements",
  },
  {
    key:         'subjectExpertise',
    label:       'Subject Expertise',
    description: 'Breadth and currency of expertise within the subject domain',
  },
]

const RECOMMENDATIONS = [
  { value: 'pass',               label: 'Pass',                      color: 'border-sage-400 bg-sage-50 text-sage-700' },
  { value: 'fail',               label: 'Fail',                      color: 'border-terracotta-400 bg-terracotta-50 text-terracotta-700' },
  { value: 'further_evaluation', label: 'Further Evaluation Required', color: 'border-sand-400 bg-sand-50 text-moss-600' },
]

const SCORE_LABELS = { 1: 'Poor', 2: 'Below Average', 3: 'Average', 4: 'Good', 5: 'Excellent' }

// ── Sub-components ────────────────────────────────────────────
function FieldError({ msg }) {
  if (!msg) return null
  return (
    <p className="flex items-center gap-1 text-[10px] text-terracotta-500 mt-1">
      <AlertCircle size={10} />{msg}
    </p>
  )
}

function StarRating({ value, onChange, error }) {
  const [hovered, setHovered] = useState(0)
  const display = hovered || value
  return (
    <div className="flex flex-col gap-1">
      <div className="flex items-center gap-1">
        {[1, 2, 3, 4, 5].map(n => (
          <button
            key={n}
            type="button"
            onClick={() => onChange(n)}
            onMouseEnter={() => setHovered(n)}
            onMouseLeave={() => setHovered(0)}
            className="p-0.5 transition-transform hover:scale-110 focus:outline-none"
            aria-label={`Rate ${n}`}
          >
            <Star
              size={22}
              className={`transition-colors ${
                n <= display
                  ? 'fill-terracotta-400 text-terracotta-400'
                  : 'fill-sand-200 text-sand-300'
              }`}
            />
          </button>
        ))}
        {display > 0 && (
          <span className="ml-2 text-xs font-medium text-moss-500">{SCORE_LABELS[display]}</span>
        )}
      </div>
      {error && <FieldError msg={error} />}
    </div>
  )
}

function InfoRow({ icon: Icon, label, value }) {
  return (
    <div className="flex items-start gap-2.5">
      <Icon size={13} className="text-moss-400 flex-shrink-0 mt-0.5" />
      <div>
        <p className="text-[10px] text-moss-400 uppercase tracking-wide">{label}</p>
        <p className="text-xs font-medium text-moss-700 mt-0.5">{value}</p>
      </div>
    </div>
  )
}

// ── Average score pill ────────────────────────────────────────
function ScorePill({ avg }) {
  const color =
    avg >= 4   ? 'bg-sage-100 text-sage-700 border-sage-300' :
    avg >= 3   ? 'bg-moss-100 text-moss-700 border-moss-300' :
    avg > 0    ? 'bg-terracotta-100 text-terracotta-700 border-terracotta-300' :
                 'bg-sand-100 text-moss-400 border-sand-300'
  return (
    <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full border text-sm font-bold ${color}`}>
      <Star size={13} className="fill-current" />
      {avg > 0 ? avg.toFixed(2) : '—'} / 5.00
    </span>
  )
}

// ── Main component ────────────────────────────────────────────
const emptyScores    = () => Object.fromEntries(CRITERIA.map(c => [c.key, 0]))
const emptyFeedbacks = () => Object.fromEntries(CRITERIA.map(c => [c.key, '']))

export default function EvaluationForm({ interview, onSubmit, onClose }) {
  const iv = interview

  const [scores,          setScores]          = useState(emptyScores())
  const [feedbacks,       setFeedbacks]       = useState(emptyFeedbacks())
  const [evaluatorName,   setEvaluatorName]   = useState(iv.panel?.[0] ?? collegeProfile.contactPerson.name)
  const [strengths,       setStrengths]       = useState('')
  const [improvements,    setImprovements]    = useState('')
  const [overallFeedback, setOverallFeedback] = useState('')
  const [recommendation,  setRecommendation]  = useState('')
  const [errors,          setErrors]          = useState({})

  const avg = (() => {
    const vals = Object.values(scores).filter(v => v > 0)
    if (vals.length === 0) return 0
    return +(vals.reduce((s, v) => s + v, 0) / CRITERIA.length).toFixed(2)
  })()

  const setScore    = (key, val) => setScores(s => ({ ...s, [key]: val }))
  const setFeedback = (key, val) => setFeedbacks(f => ({ ...f, [key]: val }))

  const validate = () => {
    const e = {}
    CRITERIA.forEach(c => {
      if (!scores[c.key])           e[`score_${c.key}`]    = 'Rating required'
      if (!feedbacks[c.key].trim()) e[`feedback_${c.key}`] = 'Feedback required'
    })
    if (!evaluatorName.trim())   e.evaluatorName   = 'Evaluator name is required'
    if (!strengths.trim())       e.strengths       = 'Please list key strengths'
    if (!improvements.trim())    e.improvements    = 'Please list areas for improvement'
    if (!overallFeedback.trim()) e.overallFeedback = 'Overall feedback is required'
    if (!recommendation)         e.recommendation  = 'Select a recommendation'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const handleSubmit = () => {
    if (!validate()) return
    const dateStr = iv.date
      ? new Date(iv.date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })
      : '—'
    onSubmit({
      interviewId:        iv.id,
      expertId:           iv.expertId,
      expertName:         iv.expertName,
      expertAvatar:       iv.expertAvatar,
      expertAvatarColor:  iv.expertAvatarColor,
      expertHeadline:     iv.expertHeadline,
      engagementTitle:    iv.engagementTitle ?? iv.evaluationCategory,
      evaluationCategory: iv.evaluationCategory,
      department:         iv.department,
      interviewDate:      dateStr,
      evaluatedBy:        evaluatorName.trim(),
      scores,
      feedback:           feedbacks,
      strengths:          strengths.trim(),
      improvements:       improvements.trim(),
      overallFeedback:    overallFeedback.trim(),
      recommendation,
    })
  }

  const dateStr = iv.date
    ? new Date(iv.date).toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' })
    : '—'

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-moss-900/40 backdrop-blur-sm">
      <div className="bg-white rounded-2xl shadow-modal w-full max-w-3xl max-h-[94vh] flex flex-col">

        {/* ── Header ── */}
        <div className="flex items-start justify-between px-6 py-4 border-b border-sand-200 flex-shrink-0">
          <div className="flex items-start gap-3">
            <div className={`w-11 h-11 rounded-xl flex items-center justify-center text-white text-sm font-bold flex-shrink-0 ${iv.expertAvatarColor}`}>
              {iv.expertAvatar}
            </div>
            <div>
              <p className="text-sm font-semibold text-moss-800">{iv.expertName}</p>
              <p className="text-xs text-moss-500 mt-0.5">{iv.expertHeadline}</p>
              <p className="text-[10px] text-moss-400 mt-1">{iv.evaluationCategory} · {iv.department}</p>
            </div>
          </div>
          <div className="flex items-center gap-3 flex-shrink-0">
            <ScorePill avg={avg} />
            <button onClick={onClose} className="p-1.5 rounded-lg hover:bg-sand-100 transition-colors">
              <X size={16} className="text-moss-500" />
            </button>
          </div>
        </div>

        {/* ── Body ── */}
        <div className="overflow-y-auto flex-1 px-6 py-5 space-y-7">

          {/* Interview summary */}
          <div className="grid sm:grid-cols-3 gap-3 p-4 rounded-xl bg-sand-50 border border-sand-200">
            <InfoRow icon={CalendarClock} label="Interview Date" value={`${dateStr} · ${iv.time}`} />
            <InfoRow icon={MapPin}        label="Location"       value={iv.location} />
            <InfoRow icon={Users}         label="Panel"          value={iv.panel?.join(', ') ?? '—'} />
          </div>

          {/* Evaluator */}
          <div className="flex flex-col gap-1">
            <label className="text-xs font-semibold text-moss-600 flex items-center gap-1.5">
              <User size={13} className="text-moss-400" /> Evaluator Name <span className="text-terracotta-400">*</span>
            </label>
            <select
              value={evaluatorName}
              onChange={e => setEvaluatorName(e.target.value)}
              className="input-base text-sm"
            >
              {iv.panel?.map(p => <option key={p} value={p}>{p}</option>)}
              <option value={collegeProfile.contactPerson.name}>{collegeProfile.contactPerson.name}</option>
            </select>
            <FieldError msg={errors.evaluatorName} />
          </div>

          {/* ── Criteria ── */}
          <div className="space-y-6">
            <p className="text-xs font-semibold text-moss-600 uppercase tracking-wide">Evaluation Criteria</p>
            {CRITERIA.map((c, idx) => (
              <div key={c.key} className="space-y-2">
                <div className="flex items-start justify-between gap-2 flex-wrap">
                  <div>
                    <p className="text-sm font-semibold text-moss-700">
                      {idx + 1}. {c.label}
                    </p>
                    <p className="text-[11px] text-moss-400 mt-0.5">{c.description}</p>
                  </div>
                  <StarRating
                    value={scores[c.key]}
                    onChange={val => setScore(c.key, val)}
                    error={errors[`score_${c.key}`]}
                  />
                </div>
                <textarea
                  rows={2}
                  value={feedbacks[c.key]}
                  onChange={e => setFeedback(c.key, e.target.value)}
                  placeholder={`Written feedback for ${c.label.toLowerCase()}…`}
                  className="input-base text-sm resize-none"
                />
                <FieldError msg={errors[`feedback_${c.key}`]} />
                {idx < CRITERIA.length - 1 && <hr className="border-sand-100 mt-3" />}
              </div>
            ))}
          </div>

          {/* ── Strengths & Improvements ── */}
          <div className="grid sm:grid-cols-2 gap-4">
            <div className="flex flex-col gap-1">
              <label className="text-xs font-semibold text-moss-600">
                Key Strengths <span className="text-terracotta-400">*</span>
              </label>
              <textarea
                rows={3}
                value={strengths}
                onChange={e => setStrengths(e.target.value)}
                placeholder="List the expert's notable strengths observed during the interview…"
                className="input-base text-sm resize-none"
              />
              <FieldError msg={errors.strengths} />
            </div>
            <div className="flex flex-col gap-1">
              <label className="text-xs font-semibold text-moss-600">
                Areas for Improvement <span className="text-terracotta-400">*</span>
              </label>
              <textarea
                rows={3}
                value={improvements}
                onChange={e => setImprovements(e.target.value)}
                placeholder="List areas where the expert could improve or develop further…"
                className="input-base text-sm resize-none"
              />
              <FieldError msg={errors.improvements} />
            </div>
          </div>

          {/* ── Overall feedback ── */}
          <div className="flex flex-col gap-1">
            <label className="text-xs font-semibold text-moss-600">
              Overall Feedback <span className="text-terracotta-400">*</span>
            </label>
            <textarea
              rows={4}
              value={overallFeedback}
              onChange={e => setOverallFeedback(e.target.value)}
              placeholder="Provide a comprehensive summary of the expert's performance and suitability for the engagement…"
              className="input-base text-sm resize-none"
            />
            <FieldError msg={errors.overallFeedback} />
          </div>

          {/* ── Recommendation ── */}
          <div className="flex flex-col gap-2">
            <label className="text-xs font-semibold text-moss-600">
              Final Recommendation <span className="text-terracotta-400">*</span>
            </label>
            <div className="flex flex-wrap gap-3">
              {RECOMMENDATIONS.map(r => (
                <button
                  key={r.value}
                  type="button"
                  onClick={() => setRecommendation(r.value)}
                  className={`flex-1 min-w-[140px] px-4 py-3 rounded-xl border-2 text-sm font-semibold transition-all
                    ${recommendation === r.value
                      ? r.color + ' ring-2 ring-offset-1 ring-current'
                      : 'border-sand-200 bg-white text-moss-500 hover:border-sand-300'
                    }`}
                >
                  {r.label}
                </button>
              ))}
            </div>
            <FieldError msg={errors.recommendation} />
            <p className="text-[10px] text-moss-400 mt-1 flex items-center gap-1.5">
              <AlertCircle size={10} className="text-terracotta-400 flex-shrink-0" />
              Final verification requires Super Admin approval regardless of recommendation.
            </p>
          </div>

          {/* ── Live score summary ── */}
          <div className="p-4 rounded-xl bg-sage-50 border border-sage-200">
            <div className="flex items-center justify-between mb-3">
              <p className="text-xs font-semibold text-sage-700">Score Summary</p>
              <ScorePill avg={avg} />
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {CRITERIA.map(c => (
                <div key={c.key} className="flex items-center justify-between gap-2 text-[11px]">
                  <span className="text-moss-500 truncate">{c.label}</span>
                  <span className="font-semibold text-moss-700 flex-shrink-0">
                    {scores[c.key] > 0 ? `${scores[c.key]}/5` : '—'}
                  </span>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* ── Footer ── */}
        <div className="flex items-center justify-between gap-3 px-6 py-4 border-t border-sand-200 flex-shrink-0">
          <p className="text-[11px] text-moss-400">
            All fields marked <span className="text-terracotta-400 font-semibold">*</span> are required before submission.
          </p>
          <div className="flex gap-3">
            <button onClick={onClose} className="btn-outline text-sm">Cancel</button>
            <button onClick={handleSubmit} className="btn-primary text-sm">Submit Evaluation</button>
          </div>
        </div>

      </div>
    </div>
  )
}
