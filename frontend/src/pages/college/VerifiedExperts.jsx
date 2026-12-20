import { useState, useMemo } from 'react'
import {
  Search, SlidersHorizontal, ShieldCheck, Star, Github,
  CheckCircle2, Bookmark, BookmarkCheck, Send, X,
  ExternalLink, ChevronDown, ArrowUpDown, MapPin,
  Briefcase, GraduationCap, CalendarCheck, Users,
} from 'lucide-react'
import { expertDirectory, collegeProfile } from '../../data/collegeMockData.js'
import { useEvaluations }    from '../../context/EvaluationContext.jsx'
import { useNotifications }  from '../../context/NotificationContext.jsx'
import { ToastContainer }    from '../../components/dashboard/ToastNotification.jsx'
import { useToast }          from '../../hooks/useToast.js'

// ── Filter options ────────────────────────────────────────────
const DOMAINS = [
  'All Domains',
  'Artificial Intelligence', 'Cloud & DevOps', 'Data Science',
  'Cybersecurity', 'Blockchain & Web3', 'Robotics & Embedded Systems',
  'Product Management', 'Quantum Computing',
]
const EXPERIENCE = ['All Experience', '0–5 years', '6–10 years', '11+ years']
const AVAILABILITY = ['All Availability', 'available', 'limited']
const SORT_OPTIONS = [
  { value: 'verified_date', label: 'Verification Date' },
  { value: 'rating',        label: 'Rating' },
  { value: 'experience',    label: 'Experience' },
  { value: 'engagements',   label: 'Engagements' },
]

const availCfg = {
  available: { label: 'Available',         color: 'bg-sage-100 text-sage-700' },
  limited:   { label: 'Limited',           color: 'bg-sand-100 text-moss-500' },
}

const engagementStatusCfg = {
  active:    { label: 'Active',    color: 'bg-sage-100 text-sage-700' },
  completed: { label: 'Completed', color: 'bg-moss-100 text-moss-700' },
}

// ── Helpers ───────────────────────────────────────────────────
function FilterSelect({ label, value, onChange, options }) {
  return (
    <div className="flex flex-col gap-1">
      <label className="text-[10px] font-semibold text-moss-400 uppercase tracking-wide">{label}</label>
      <div className="relative">
        <select
          value={value}
          onChange={e => onChange(e.target.value)}
          className="input-base text-xs pr-7 appearance-none cursor-pointer"
        >
          {options.map(o => (
            <option key={typeof o === 'string' ? o : o.value} value={typeof o === 'string' ? o : o.value}>
              {typeof o === 'string' ? o : o.label}
            </option>
          ))}
        </select>
        <ChevronDown size={12} className="absolute right-2 top-1/2 -translate-y-1/2 text-moss-400 pointer-events-none" />
      </div>
    </div>
  )
}

function SkillPill({ skill }) {
  return (
    <span className="text-[10px] px-2 py-0.5 rounded-full bg-sand-50 border border-sand-200 text-moss-600">
      {skill}
    </span>
  )
}

// ── Expert card ───────────────────────────────────────────────
function VerifiedExpertCard({ expert, record, saved, onSave, onViewProfile, onRequest, requested }) {
  const avail = availCfg[expert.availability] ?? availCfg.limited
  const engSt = engagementStatusCfg[record.engagementStatus] ?? engagementStatusCfg.active

  const verifiedDateStr = record.verifiedDate
    ? new Date(record.verifiedDate).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })
    : '—'

  return (
    <div className="card p-5 flex flex-col gap-4 hover:shadow-panel transition-shadow">

      {/* Header row */}
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-start gap-3">
          <div className={`w-13 h-13 w-12 h-12 rounded-xl flex items-center justify-center text-white text-sm font-bold flex-shrink-0 ${expert.avatarColor}`}>
            {expert.avatar}
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-1.5 flex-wrap">
              <p className="text-sm font-semibold text-moss-800">{expert.name}</p>
              <span className="flex items-center gap-0.5 text-[9px] px-1.5 py-0.5 rounded-full bg-sage-100 text-sage-700 font-semibold border border-sage-200">
                <ShieldCheck size={9} /> VERIFIED
              </span>
            </div>
            <p className="text-xs text-moss-500 mt-0.5 leading-snug line-clamp-2">{expert.headline}</p>
            <p className="text-[10px] text-moss-400 mt-1 flex items-center gap-1">
              <MapPin size={9} className="flex-shrink-0" />{expert.location}
            </p>
          </div>
        </div>
        <button
          onClick={() => onSave(expert.id)}
          className="p-1.5 rounded-lg hover:bg-sand-100 transition-colors flex-shrink-0"
          title={saved ? 'Remove from saved' : 'Save expert'}
        >
          {saved
            ? <BookmarkCheck size={16} className="text-sage-500" />
            : <Bookmark size={16} className="text-moss-400" />}
        </button>
      </div>

      {/* Status badges */}
      <div className="flex flex-wrap gap-1.5">
        <span className={`text-[10px] px-2 py-0.5 rounded-full font-medium ${avail.color}`}>
          {avail.label}
        </span>
        <span className={`text-[10px] px-2 py-0.5 rounded-full font-medium ${engSt.color}`}>
          {engSt.label}
        </span>
        <span className="text-[10px] px-2 py-0.5 rounded-full bg-sand-100 text-moss-500 font-medium">
          {expert.experience} yrs exp
        </span>
        <span className="text-[10px] px-2 py-0.5 rounded-full bg-moss-100 text-moss-600 font-medium">
          {expert.domain}
        </span>
      </div>

      {/* Skills */}
      <div className="flex flex-wrap gap-1.5">
        {expert.skills.slice(0, 4).map(s => <SkillPill key={s} skill={s} />)}
        {expert.skills.length > 4 && (
          <span className="text-[10px] px-2 py-0.5 rounded-full bg-sand-50 border border-sand-200 text-moss-400">
            +{expert.skills.length - 4}
          </span>
        )}
      </div>

      {/* Certifications */}
      <div className="space-y-1">
        {expert.certifications.slice(0, 2).map(c => (
          <p key={c} className="text-[10px] text-moss-400 flex items-center gap-1">
            <CheckCircle2 size={9} className="text-sage-400 flex-shrink-0" />{c}
          </p>
        ))}
        {expert.certifications.length > 2 && (
          <p className="text-[10px] text-moss-400">+{expert.certifications.length - 2} more</p>
        )}
      </div>

      {/* Verification meta */}
      <div className="grid grid-cols-2 gap-2 p-3 rounded-lg bg-sage-50 border border-sage-100">
        <div>
          <p className="text-[9px] text-moss-400 uppercase tracking-wide">Verified On</p>
          <p className="text-[11px] font-semibold text-moss-700 mt-0.5">{verifiedDateStr}</p>
        </div>
        <div>
          <p className="text-[9px] text-moss-400 uppercase tracking-wide">Sessions</p>
          <p className="text-[11px] font-semibold text-moss-700 mt-0.5">{record.sessionsCompleted} completed</p>
        </div>
        <div>
          <p className="text-[9px] text-moss-400 uppercase tracking-wide">Engagement</p>
          <p className="text-[11px] font-semibold text-moss-700 mt-0.5 truncate">{record.engagementType}</p>
        </div>
        <div>
          <p className="text-[9px] text-moss-400 uppercase tracking-wide">Department</p>
          <p className="text-[11px] font-semibold text-moss-700 mt-0.5 truncate">{record.department}</p>
        </div>
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between pt-2 border-t border-sand-100">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1">
            <Star size={12} className="text-terracotta-400 fill-terracotta-400" />
            <span className="text-xs font-semibold text-moss-700">{record.rating ?? expert.rating}</span>
          </div>
          <a
            href={expert.githubUrl}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-1 text-[10px] text-moss-400 hover:text-moss-700 transition-colors"
          >
            <Github size={12} /> GitHub
          </a>
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => onRequest(expert.id)}
            disabled={requested}
            className="flex items-center gap-1 text-[10px] px-2.5 py-1.5 rounded-lg border border-sand-200 text-moss-600 hover:bg-sand-50 transition-colors disabled:opacity-60"
          >
            {requested ? <><CheckCircle2 size={11} /> Sent</> : <><Send size={11} /> Collaborate</>}
          </button>
          <button
            onClick={() => onViewProfile(expert.id)}
            className="btn-primary text-xs py-1.5 px-3"
          >
            View Profile
          </button>
        </div>
      </div>
    </div>
  )
}

// ── Profile detail modal ──────────────────────────────────────
function ProfileModal({ expert, record, saved, onSave, onRequest, requested, onClose }) {
  const avail = availCfg[expert.availability] ?? availCfg.limited
  const engSt = engagementStatusCfg[record.engagementStatus] ?? engagementStatusCfg.active

  const verifiedDateStr = record.verifiedDate
    ? new Date(record.verifiedDate).toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })
    : '—'

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-moss-900/40 backdrop-blur-sm">
      <div className="bg-white rounded-2xl shadow-modal w-full max-w-2xl max-h-[92vh] flex flex-col">

        {/* Header */}
        <div className="sticky top-0 bg-white border-b border-sand-200 px-6 py-4 flex items-center justify-between rounded-t-2xl flex-shrink-0">
          <div className="flex items-center gap-2">
            <ShieldCheck size={15} className="text-sage-500" />
            <p className="text-sm font-semibold text-moss-700">Verified Expert Profile</p>
          </div>
          <button onClick={onClose} className="p-1.5 rounded-lg hover:bg-sand-100 transition-colors">
            <X size={16} className="text-moss-500" />
          </button>
        </div>

        <div className="overflow-y-auto flex-1 p-6 space-y-5">

          {/* Identity */}
          <div className="flex items-start gap-4">
            <div className={`w-16 h-16 rounded-2xl flex items-center justify-center text-white text-xl font-bold flex-shrink-0 ${expert.avatarColor}`}>
              {expert.avatar}
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-start justify-between gap-3 flex-wrap">
                <div>
                  <div className="flex items-center gap-2 flex-wrap">
                    <p className="text-base font-bold text-moss-800">{expert.name}</p>
                    <span className="flex items-center gap-1 text-[10px] px-2 py-0.5 rounded-full bg-sage-100 text-sage-700 font-semibold border border-sage-200">
                      <ShieldCheck size={10} /> CONEXA VERIFIED
                    </span>
                  </div>
                  <p className="text-xs text-moss-500 mt-0.5">{expert.headline}</p>
                  <p className="text-[10px] text-moss-400 mt-1 flex items-center gap-1">
                    <MapPin size={9} />{expert.location} · {expert.currentRole}
                  </p>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => onSave(expert.id)}
                    className="p-2 rounded-lg border border-sand-200 hover:bg-sand-50 transition-colors"
                    title={saved ? 'Remove from saved' : 'Save expert'}
                  >
                    {saved
                      ? <BookmarkCheck size={15} className="text-sage-500" />
                      : <Bookmark size={15} className="text-moss-400" />}
                  </button>
                  <a href={expert.githubUrl} target="_blank" rel="noreferrer"
                    className="p-2 rounded-lg border border-sand-200 hover:bg-sand-50 transition-colors">
                    <Github size={15} className="text-moss-500" />
                  </a>
                  <a href={expert.linkedinUrl} target="_blank" rel="noreferrer"
                    className="p-2 rounded-lg border border-sand-200 hover:bg-sand-50 transition-colors">
                    <ExternalLink size={15} className="text-moss-500" />
                  </a>
                </div>
              </div>
              <div className="flex flex-wrap gap-1.5 mt-3">
                <span className={`text-[10px] px-2 py-0.5 rounded-full font-medium ${avail.color}`}>
                  {avail.label}
                </span>
                <span className={`text-[10px] px-2 py-0.5 rounded-full font-medium ${engSt.color}`}>
                  Engagement: {engSt.label}
                </span>
                <span className="text-[10px] px-2 py-0.5 rounded-full bg-sand-100 text-moss-500 font-medium">
                  {expert.experience} yrs experience
                </span>
                <span className="text-[10px] px-2 py-0.5 rounded-full bg-moss-100 text-moss-600 font-medium">
                  {expert.domain}
                </span>
              </div>
            </div>
          </div>

          {/* Bio */}
          <div>
            <p className="text-xs font-semibold text-moss-600 mb-1">About</p>
            <p className="text-xs text-moss-500 leading-relaxed">{expert.bio}</p>
          </div>

          {/* Verification record */}
          <div className="p-4 rounded-xl bg-sage-50 border border-sage-200">
            <p className="text-xs font-semibold text-sage-700 mb-3 flex items-center gap-1.5">
              <ShieldCheck size={13} /> Verification Record
            </p>
            <div className="grid sm:grid-cols-2 gap-3 text-xs">
              <div className="flex items-start gap-2">
                <CalendarCheck size={13} className="text-sage-500 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-[10px] text-moss-400 uppercase tracking-wide">Verified On</p>
                  <p className="font-medium text-moss-700 mt-0.5">{verifiedDateStr}</p>
                </div>
              </div>
              <div className="flex items-start gap-2">
                <Briefcase size={13} className="text-sage-500 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-[10px] text-moss-400 uppercase tracking-wide">Engagement Type</p>
                  <p className="font-medium text-moss-700 mt-0.5">{record.engagementType}</p>
                </div>
              </div>
              <div className="flex items-start gap-2">
                <Users size={13} className="text-sage-500 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-[10px] text-moss-400 uppercase tracking-wide">Department</p>
                  <p className="font-medium text-moss-700 mt-0.5">{record.department}</p>
                </div>
              </div>
              <div className="flex items-start gap-2">
                <Star size={13} className="text-terracotta-400 fill-terracotta-400 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-[10px] text-moss-400 uppercase tracking-wide">Rating · Sessions</p>
                  <p className="font-medium text-moss-700 mt-0.5">{record.rating ?? expert.rating} · {record.sessionsCompleted} completed</p>
                </div>
              </div>
            </div>
          </div>

          {/* Details grid */}
          <div className="grid sm:grid-cols-2 gap-3 text-xs">
            <div className="p-3 rounded-lg bg-sand-50 border border-sand-100">
              <p className="text-[10px] text-moss-400 uppercase tracking-wide mb-1 flex items-center gap-1">
                <GraduationCap size={10} /> Education
              </p>
              <p className="text-moss-700 font-medium">{expert.education}</p>
            </div>
            <div className="p-3 rounded-lg bg-sand-50 border border-sand-100">
              <p className="text-[10px] text-moss-400 uppercase tracking-wide mb-1">Hourly Rate</p>
              <p className="text-moss-700 font-medium">{expert.hourlyRate}/hr</p>
            </div>
            <div className="p-3 rounded-lg bg-sand-50 border border-sand-100">
              <p className="text-[10px] text-moss-400 uppercase tracking-wide mb-1">Total Engagements</p>
              <p className="text-moss-700 font-medium">{expert.totalEngagements} completed</p>
            </div>
            <div className="p-3 rounded-lg bg-sand-50 border border-sand-100">
              <p className="text-[10px] text-moss-400 uppercase tracking-wide mb-1">Current Role</p>
              <p className="text-moss-700 font-medium">{expert.currentRole}</p>
            </div>
          </div>

          {/* Skills */}
          <div>
            <p className="text-xs font-semibold text-moss-600 mb-2">Skills</p>
            <div className="flex flex-wrap gap-1.5">
              {expert.skills.map(s => <SkillPill key={s} skill={s} />)}
            </div>
          </div>

          {/* Certifications */}
          <div>
            <p className="text-xs font-semibold text-moss-600 mb-2">Certifications</p>
            <div className="space-y-1.5">
              {expert.certifications.map(c => (
                <div key={c} className="flex items-center gap-2">
                  <CheckCircle2 size={12} className="text-sage-500 flex-shrink-0" />
                  <span className="text-xs text-moss-600">{c}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Engagement types */}
          <div>
            <p className="text-xs font-semibold text-moss-600 mb-2">Available For</p>
            <div className="flex flex-wrap gap-1.5">
              {expert.engagementTypes.map(t => (
                <span key={t} className="text-[10px] px-2.5 py-1 rounded-full bg-sage-50 border border-sage-200 text-sage-700">
                  {t}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Footer actions */}
        <div className="flex gap-3 px-6 py-4 border-t border-sand-200 flex-shrink-0">
          <button
            onClick={() => onRequest(expert.id)}
            disabled={requested}
            className="btn-primary flex items-center gap-2 flex-1 justify-center disabled:opacity-60"
          >
            {requested
              ? <><CheckCircle2 size={14} /> Request Sent</>
              : <><Send size={14} /> Send Collaboration Request</>}
          </button>
          <button
            onClick={() => onSave(expert.id)}
            className="btn-outline flex items-center gap-2"
          >
            {saved ? <><BookmarkCheck size={14} /> Saved</> : <><Bookmark size={14} /> Save</>}
          </button>
        </div>
      </div>
    </div>
  )
}

// ── Main page ─────────────────────────────────────────────────
export default function VerifiedExperts() {
  const { verifiedExperts } = useEvaluations()
  const { pushNotification } = useNotifications()
  const { toasts, toast, dismiss } = useToast()

  // Build enriched list: join verifiedExperts records (engagementStatus !== 'pending_admin')
  // with full expert profiles from expertDirectory.
  // Only records WITHOUT verificationStatus (legacy seed) or with verificationStatus === 'verified'
  // are shown — pending_admin records are excluded entirely.
  const enriched = useMemo(() => {
    return verifiedExperts
      .filter(r => r.verificationStatus == null || r.verificationStatus === 'verified')
      .map(record => {
        const profile = expertDirectory.find(e => e.id === record.expertId)
        if (!profile || profile.verificationStatus !== 'verified') return null
        return { record, profile }
      })
      .filter(Boolean)
  }, [verifiedExperts])

  // Local saved state — keyed by expertId
  const [savedIds, setSavedIds] = useState(() => {
    const initial = new Set()
    expertDirectory.forEach(e => { if (e.saved) initial.add(e.id) })
    return initial
  })

  // Requested state — expertId → boolean
  const [requestedIds, setRequestedIds] = useState(new Set())

  // Filters
  const [query,       setQuery]       = useState('')
  const [domain,      setDomain]      = useState('All Domains')
  const [expRange,    setExpRange]    = useState('All Experience')
  const [avail,       setAvail]       = useState('All Availability')
  const [skillFilter, setSkillFilter] = useState('')
  const [sortBy,      setSortBy]      = useState('verified_date')
  const [showFilters, setShowFilters] = useState(false)
  const [profileId,   setProfileId]   = useState(null)  // expertId for modal

  // All unique skills across verified experts for the skill filter chips
  const allSkills = useMemo(() => {
    const set = new Set()
    enriched.forEach(({ profile }) => profile.skills.forEach(s => set.add(s)))
    return [...set].sort()
  }, [enriched])

  const toggleSave = (expertId) => {
    setSavedIds(prev => {
      const next = new Set(prev)
      if (next.has(expertId)) {
        next.delete(expertId)
        toast({ type: 'info', title: 'Removed from saved', message: 'Expert removed from your saved list.' })
      } else {
        next.add(expertId)
        toast({ type: 'success', title: 'Expert saved', message: 'Expert added to your saved list.' })
      }
      return next
    })
  }

  const handleRequest = (expertId) => {
    if (requestedIds.has(expertId)) return
    setRequestedIds(prev => new Set([...prev, expertId]))
    const expert = expertDirectory.find(e => e.id === expertId)
    // Notify the expert that a collaboration request was received
    pushNotification('expert', {
      notifType: 'collab_received',
      title:     'Collaboration Request Received',
      body:      `${collegeProfile.shortName} has sent you a collaboration request. Check your dashboard for details.`,
    })
    // Notify the college that the request was sent
    pushNotification('college', {
      notifType: 'collab_accepted',
      title:     'Collaboration Request Sent',
      body:      `Your collaboration request has been sent to ${expert?.name ?? 'the expert'}.`,
    })
    toast({
      type: 'success',
      title: 'Collaboration request sent',
      message: `Your request has been sent to ${expert?.name ?? 'the expert'}.`,
    })
  }

  // Filter + sort
  const filtered = useMemo(() => {
    let list = enriched.filter(({ profile, record }) => {
      const q = query.toLowerCase()
      const matchQ = !q ||
        profile.name.toLowerCase().includes(q) ||
        profile.headline.toLowerCase().includes(q) ||
        profile.domain.toLowerCase().includes(q) ||
        profile.skills.some(s => s.toLowerCase().includes(q))
      const matchD = domain === 'All Domains' || profile.domain === domain
      const matchA = avail === 'All Availability' || profile.availability === avail
      const matchE =
        expRange === 'All Experience' ||
        (expRange === '0–5 years'   && profile.experience <= 5) ||
        (expRange === '6–10 years'  && profile.experience >= 6 && profile.experience <= 10) ||
        (expRange === '11+ years'   && profile.experience >= 11)
      const matchS = !skillFilter ||
        profile.skills.some(s => s.toLowerCase().includes(skillFilter.toLowerCase()))
      return matchQ && matchD && matchA && matchE && matchS
    })

    list = [...list].sort((a, b) => {
      if (sortBy === 'rating')      return (b.record.rating ?? 0) - (a.record.rating ?? 0)
      if (sortBy === 'experience')  return b.profile.experience - a.profile.experience
      if (sortBy === 'engagements') return b.profile.totalEngagements - a.profile.totalEngagements
      // verified_date — most recent first
      return new Date(b.record.verifiedDate ?? 0) - new Date(a.record.verifiedDate ?? 0)
    })

    return list
  }, [enriched, query, domain, avail, expRange, skillFilter, sortBy])

  const profileEntry = profileId
    ? enriched.find(({ profile }) => profile.id === profileId)
    : null

  const activeFilterCount = [
    domain !== 'All Domains',
    expRange !== 'All Experience',
    avail !== 'All Availability',
    !!skillFilter,
  ].filter(Boolean).length

  return (
    <div className="space-y-6">

      {/* Page header */}
      <div className="flex items-start justify-between gap-4 flex-wrap">
        <div>
          <h1 className="text-xl font-bold text-moss-700">Verified Experts</h1>
          <p className="text-sm text-moss-400 mt-0.5">
            Experts who have completed the full CONEXA verification process and received Super Admin approval.
          </p>
        </div>
        <span className="flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-full bg-sage-100 border border-sage-200 text-sage-700 font-semibold">
          <ShieldCheck size={13} /> {enriched.length} Verified
        </span>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {[
          ['Total Verified',  enriched.length,                                                    'bg-sage-50 border-sage-200 text-sage-700'],
          ['Available',       enriched.filter(({ profile }) => profile.availability === 'available').length, 'bg-moss-50 border-moss-200 text-moss-700'],
          ['Active Engagements', enriched.filter(({ record }) => record.engagementStatus === 'active').length, 'bg-sand-50 border-sand-200 text-moss-600'],
          ['Saved',           savedIds.size,                                                       'bg-terracotta-50 border-terracotta-200 text-terracotta-700'],
        ].map(([label, val, cls]) => (
          <div key={label} className={`rounded-xl border px-4 py-3 ${cls}`}>
            <p className="text-2xl font-bold">{val}</p>
            <p className="text-xs mt-0.5 opacity-70">{label}</p>
          </div>
        ))}
      </div>

      {/* Search + filter toolbar */}
      <div className="flex flex-wrap gap-3">
        <div className="relative flex-1 min-w-[200px]">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-moss-400" />
          <input
            value={query}
            onChange={e => setQuery(e.target.value)}
            placeholder="Search by name, skill, or domain…"
            className="input-base pl-9 text-sm w-full"
          />
        </div>

        <button
          onClick={() => setShowFilters(f => !f)}
          className={`btn-outline flex items-center gap-2 flex-shrink-0 ${showFilters ? 'bg-sand-100' : ''}`}
        >
          <SlidersHorizontal size={14} />
          Filters
          {activeFilterCount > 0 && (
            <span className="w-4 h-4 rounded-full bg-sage-500 text-white text-[9px] font-bold flex items-center justify-center">
              {activeFilterCount}
            </span>
          )}
        </button>

        <div className="flex items-center gap-2 flex-shrink-0">
          <ArrowUpDown size={13} className="text-moss-400" />
          <div className="relative">
            <select
              value={sortBy}
              onChange={e => setSortBy(e.target.value)}
              className="input-base text-xs pr-7 appearance-none cursor-pointer"
            >
              {SORT_OPTIONS.map(o => (
                <option key={o.value} value={o.value}>{o.label}</option>
              ))}
            </select>
            <ChevronDown size={12} className="absolute right-2 top-1/2 -translate-y-1/2 text-moss-400 pointer-events-none" />
          </div>
        </div>
      </div>

      {/* Filter panel */}
      {showFilters && (
        <div className="card p-4 space-y-4">
          <div className="grid sm:grid-cols-3 gap-4">
            <FilterSelect label="Domain"       value={domain}   onChange={setDomain}   options={DOMAINS} />
            <FilterSelect label="Experience"   value={expRange} onChange={setExpRange} options={EXPERIENCE} />
            <FilterSelect label="Availability" value={avail}    onChange={setAvail}    options={AVAILABILITY} />
          </div>

          {/* Skill filter chips */}
          <div>
            <p className="text-[10px] font-semibold text-moss-400 uppercase tracking-wide mb-2">Filter by Skill</p>
            <div className="flex flex-wrap gap-1.5">
              <button
                onClick={() => setSkillFilter('')}
                className={`text-[10px] px-2.5 py-1 rounded-full border font-medium transition-colors
                  ${!skillFilter ? 'bg-sage-500 text-white border-sage-500' : 'bg-white text-moss-500 border-sand-200 hover:border-sage-300'}`}
              >
                All Skills
              </button>
              {allSkills.map(s => (
                <button
                  key={s}
                  onClick={() => setSkillFilter(skillFilter === s ? '' : s)}
                  className={`text-[10px] px-2.5 py-1 rounded-full border font-medium transition-colors
                    ${skillFilter === s ? 'bg-sage-500 text-white border-sage-500' : 'bg-white text-moss-500 border-sand-200 hover:border-sage-300'}`}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          {activeFilterCount > 0 && (
            <button
              onClick={() => { setDomain('All Domains'); setExpRange('All Experience'); setAvail('All Availability'); setSkillFilter('') }}
              className="text-xs text-terracotta-500 hover:text-terracotta-600 flex items-center gap-1"
            >
              <X size={12} /> Clear all filters
            </button>
          )}
        </div>
      )}

      {/* Results count */}
      <p className="text-xs text-moss-400">
        Showing <span className="font-semibold text-moss-600">{filtered.length}</span> of {enriched.length} verified experts
      </p>

      {/* Grid */}
      {filtered.length === 0 ? (
        <div className="card p-16 text-center">
          <ShieldCheck size={32} className="text-moss-300 mx-auto mb-3" />
          <p className="text-sm text-moss-500">No verified experts match your filters.</p>
          <p className="text-xs text-moss-400 mt-1">Try adjusting your search or clearing filters.</p>
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-4">
          {filtered.map(({ profile, record }) => (
            <VerifiedExpertCard
              key={profile.id}
              expert={profile}
              record={record}
              saved={savedIds.has(profile.id)}
              requested={requestedIds.has(profile.id)}
              onSave={toggleSave}
              onViewProfile={setProfileId}
              onRequest={handleRequest}
            />
          ))}
        </div>
      )}

      {/* Profile modal */}
      {profileEntry && (
        <ProfileModal
          expert={profileEntry.profile}
          record={profileEntry.record}
          saved={savedIds.has(profileEntry.profile.id)}
          requested={requestedIds.has(profileEntry.profile.id)}
          onSave={toggleSave}
          onRequest={handleRequest}
          onClose={() => setProfileId(null)}
        />
      )}

      <ToastContainer toasts={toasts} onDismiss={dismiss} />
    </div>
  )
}
