import { useState, useMemo } from 'react'
import {
  Search, SlidersHorizontal, Star, Github, CheckCircle2, Clock,
  X, ExternalLink, Bookmark, BookmarkCheck, Send, ChevronDown, UserPlus,
} from 'lucide-react'
import { expertDirectory as mockExperts } from '../../data/collegeMockData.js'
import { useAuth } from '../../context/AuthContext.jsx'

const DOMAINS = ['All', 'Artificial Intelligence', 'Cloud & DevOps', 'Data Science', 'Cybersecurity', 'Blockchain & Web3', 'Robotics & Embedded Systems', 'Product Management', 'Quantum Computing']
const EXPERIENCE = ['All', '0–5 years', '6–10 years', '11+ years']
const AVAILABILITY = ['All', 'available', 'limited']
const VERIFICATION = ['All', 'verified', 'pending']

const verBadge = {
  verified: { label: 'Verified', color: 'bg-sage-100 text-sage-700', icon: CheckCircle2 },
  pending:  { label: 'Pending',  color: 'bg-terracotta-100 text-terracotta-600', icon: Clock },
}
const availBadge = {
  available: 'bg-sage-100 text-sage-700',
  limited:   'bg-sand-100 text-moss-500',
}

function FilterSelect({ label, value, onChange, options }) {
  return (
    <div className="flex flex-col gap-1">
      <label className="text-[10px] font-semibold text-moss-400 uppercase tracking-wide">{label}</label>
      <div className="relative">
        <select value={value} onChange={e => onChange(e.target.value)}
          className="input-base text-xs pr-7 appearance-none cursor-pointer">
          {options.map(o => <option key={o} value={o}>{o === 'All' ? `All ${label}` : o}</option>)}
        </select>
        <ChevronDown size={12} className="absolute right-2 top-1/2 -translate-y-1/2 text-moss-400 pointer-events-none" />
      </div>
    </div>
  )
}

function ExpertCard({ expert, onSave, onViewDetail }) {
  const vb = verBadge[expert.verificationStatus]
  const VIcon = vb.icon
  return (
    <div className="card p-5 hover:shadow-panel transition-shadow flex flex-col gap-4">
      {/* Header */}
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-start gap-3">
          <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-white text-sm font-bold flex-shrink-0 ${expert.avatarColor}`}>
            {expert.avatar}
          </div>
          <div className="min-w-0">
            <p className="text-sm font-semibold text-moss-800">{expert.name}</p>
            <p className="text-xs text-moss-500 mt-0.5 leading-snug line-clamp-2">{expert.headline}</p>
            <p className="text-[10px] text-moss-400 mt-1">{expert.location}</p>
          </div>
        </div>
        <button onClick={() => onSave(expert.id)}
          className="p-1.5 rounded-lg hover:bg-sand-100 transition-colors flex-shrink-0"
          title={expert.saved ? 'Remove from saved' : 'Save expert'}>
          {expert.saved
            ? <BookmarkCheck size={16} className="text-sage-500" />
            : <Bookmark size={16} className="text-moss-400" />}
        </button>
      </div>

      {/* Badges */}
      <div className="flex flex-wrap gap-1.5">
        <span className={`flex items-center gap-1 text-[10px] px-2 py-0.5 rounded-full font-medium ${vb.color}`}>
          <VIcon size={10} />{vb.label}
        </span>
        <span className={`text-[10px] px-2 py-0.5 rounded-full font-medium ${availBadge[expert.availability]}`}>
          {expert.availability === 'available' ? 'Available' : 'Limited'}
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
        {expert.skills.slice(0, 4).map(s => (
          <span key={s} className="text-[10px] px-2 py-0.5 rounded-full bg-sand-50 border border-sand-200 text-moss-600">{s}</span>
        ))}
        {expert.skills.length > 4 && (
          <span className="text-[10px] px-2 py-0.5 rounded-full bg-sand-50 border border-sand-200 text-moss-400">+{expert.skills.length - 4}</span>
        )}
      </div>

      {/* Certs */}
      <div className="space-y-1">
        {expert.certifications.slice(0, 2).map(c => (
          <p key={c} className="text-[10px] text-moss-400 flex items-center gap-1">
            <CheckCircle2 size={9} className="text-sage-400 flex-shrink-0" />{c}
          </p>
        ))}
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between pt-2 border-t border-sand-100">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1">
            <Star size={12} className="text-terracotta-400 fill-terracotta-400" />
            <span className="text-xs font-semibold text-moss-700">{expert.rating}</span>
          </div>
          <a href={expert.githubUrl} target="_blank" rel="noreferrer"
            className="flex items-center gap-1 text-[10px] text-moss-400 hover:text-moss-700 transition-colors">
            <Github size={12} /> GitHub
          </a>
        </div>
        <button onClick={() => onViewDetail(expert)} className="btn-primary text-xs py-1.5 px-3">
          View Profile
        </button>
      </div>
    </div>
  )
}

function ExpertDetailModal({ expert, onClose, onSave, onRequest }) {
  const vb = verBadge[expert.verificationStatus]
  const VIcon = vb.icon
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-moss-900/40 backdrop-blur-sm">
      <div className="bg-white rounded-2xl shadow-modal w-full max-w-2xl max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="sticky top-0 bg-white border-b border-sand-200 px-6 py-4 flex items-center justify-between rounded-t-2xl">
          <p className="text-sm font-semibold text-moss-700">Expert Profile</p>
          <button onClick={onClose} className="p-1.5 rounded-lg hover:bg-sand-100 transition-colors">
            <X size={16} className="text-moss-500" />
          </button>
        </div>

        <div className="p-6 space-y-5">
          {/* Identity */}
          <div className="flex items-start gap-4">
            <div className={`w-16 h-16 rounded-2xl flex items-center justify-center text-white text-xl font-bold flex-shrink-0 ${expert.avatarColor}`}>
              {expert.avatar}
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-start justify-between gap-3 flex-wrap">
                <div>
                  <p className="text-base font-bold text-moss-800">{expert.name}</p>
                  <p className="text-xs text-moss-500 mt-0.5">{expert.headline}</p>
                  <p className="text-[10px] text-moss-400 mt-1">{expert.location} · {expert.currentRole}</p>
                </div>
                <div className="flex gap-2">
                  <button onClick={() => onSave(expert.id)}
                    className="p-2 rounded-lg border border-sand-200 hover:bg-sand-50 transition-colors">
                    {expert.saved ? <BookmarkCheck size={15} className="text-sage-500" /> : <Bookmark size={15} className="text-moss-400" />}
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
                <span className={`flex items-center gap-1 text-[10px] px-2 py-0.5 rounded-full font-medium ${vb.color}`}>
                  <VIcon size={10} />{vb.label}
                </span>
                <span className={`text-[10px] px-2 py-0.5 rounded-full font-medium ${availBadge[expert.availability]}`}>
                  {expert.availability === 'available' ? 'Available' : 'Limited Availability'}
                </span>
                <span className="text-[10px] px-2 py-0.5 rounded-full bg-sand-100 text-moss-500 font-medium">
                  {expert.experience} yrs experience
                </span>
              </div>
            </div>
          </div>

          {/* Bio */}
          <div>
            <p className="text-xs font-semibold text-moss-600 mb-1">About</p>
            <p className="text-xs text-moss-500 leading-relaxed">{expert.bio}</p>
          </div>

          {/* Details grid */}
          <div className="grid sm:grid-cols-2 gap-4 text-xs">
            <div className="p-3 rounded-lg bg-sand-50 border border-sand-100">
              <p className="text-[10px] text-moss-400 uppercase tracking-wide mb-1">Education</p>
              <p className="text-moss-700 font-medium">{expert.education}</p>
            </div>
            <div className="p-3 rounded-lg bg-sand-50 border border-sand-100">
              <p className="text-[10px] text-moss-400 uppercase tracking-wide mb-1">Domain</p>
              <p className="text-moss-700 font-medium">{expert.domain}</p>
            </div>
            <div className="p-3 rounded-lg bg-sand-50 border border-sand-100">
              <p className="text-[10px] text-moss-400 uppercase tracking-wide mb-1">Hourly Rate</p>
              <p className="text-moss-700 font-medium">{expert.hourlyRate}/hr</p>
            </div>
            <div className="p-3 rounded-lg bg-sand-50 border border-sand-100">
              <p className="text-[10px] text-moss-400 uppercase tracking-wide mb-1">Engagements</p>
              <p className="text-moss-700 font-medium">{expert.totalEngagements} completed</p>
            </div>
          </div>

          {/* Skills */}
          <div>
            <p className="text-xs font-semibold text-moss-600 mb-2">Skills</p>
            <div className="flex flex-wrap gap-1.5">
              {expert.skills.map(s => (
                <span key={s} className="text-[10px] px-2.5 py-1 rounded-full bg-sand-100 border border-sand-200 text-moss-600">{s}</span>
              ))}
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
                <span key={t} className="text-[10px] px-2.5 py-1 rounded-full bg-sage-50 border border-sage-200 text-sage-700">{t}</span>
              ))}
            </div>
          </div>

          {/* Actions */}
          <div className="flex gap-3 pt-2 border-t border-sand-200">
            <button onClick={() => onRequest(expert)} className="btn-primary flex items-center gap-2 flex-1 justify-center">
              <Send size={14} /> Send Request
            </button>
            <button onClick={() => onSave(expert.id)} className="btn-outline flex items-center gap-2">
              {expert.saved ? <><BookmarkCheck size={14} /> Saved</> : <><Bookmark size={14} /> Save</>}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default function DiscoverExperts() {
  const { expertRegistry } = useAuth()

  // Merge mock experts + registered experts (registered ones appear first)
  const baseExperts = useMemo(() => {
    const registeredIds = new Set(expertRegistry.map(e => e.id))
    const filteredMock  = mockExperts.filter(e => !registeredIds.has(e.id))
    return [...expertRegistry, ...filteredMock]
  }, [expertRegistry])

  const [experts, setExperts] = useState(baseExperts)

  // Keep experts in sync when registry changes (e.g. new expert saves profile)
  useMemo(() => {
    setExperts(prev => {
      const registeredIds = new Set(expertRegistry.map(e => e.id))
      const filteredMock  = mockExperts.filter(e => !registeredIds.has(e.id))
      const merged = [...expertRegistry, ...filteredMock]
      // Preserve saved state from current list
      return merged.map(e => {
        const existing = prev.find(p => p.id === e.id)
        return existing ? { ...e, saved: existing.saved } : e
      })
    })
  }, [expertRegistry])
  const [query, setQuery]     = useState('')
  const [domain, setDomain]   = useState('All')
  const [expRange, setExpRange] = useState('All')
  const [avail, setAvail]     = useState('All')
  const [verif, setVerif]     = useState('All')
  const [showFilters, setShowFilters] = useState(false)
  const [detail, setDetail]   = useState(null)
  const [requested, setRequested] = useState(null)

  const toggleSave = id => setExperts(experts.map(e => e.id === id ? { ...e, saved: !e.saved } : e))

  const handleRequest = expert => {
    setDetail(null)
    setRequested(expert.id)
    setTimeout(() => setRequested(null), 2000)
  }

  const filtered = experts.filter(e => {
    const q = query.toLowerCase()
    const matchQ = !q || e.name.toLowerCase().includes(q) || e.skills.some(s => s.toLowerCase().includes(q)) || e.domain.toLowerCase().includes(q)
    const matchD = domain === 'All' || e.domain === domain
    const matchA = avail === 'All' || e.availability === avail
    const matchV = verif === 'All' || e.verificationStatus === verif
    const matchE = expRange === 'All' ||
      (expRange === '0–5 years' && e.experience <= 5) ||
      (expRange === '6–10 years' && e.experience >= 6 && e.experience <= 10) ||
      (expRange === '11+ years' && e.experience >= 11)
    return matchQ && matchD && matchA && matchV && matchE
  })

  const detailExpert = detail ? experts.find(e => e.id === detail) : null

  return (
    <div className="space-y-5 max-w-6xl">
      <div>
        <h2 className="text-xl font-bold text-moss-700">Discover Experts</h2>
        <p className="text-sm text-moss-400 mt-0.5">{filtered.length} experts found matching your criteria.</p>
      </div>

      {/* Search + filter toggle */}
      <div className="flex gap-3">
        <div className="relative flex-1">
          <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-moss-400" />
          <input
            value={query}
            onChange={e => setQuery(e.target.value)}
            placeholder="Search by name, skill, or domain…"
            className="input-base pl-9 text-sm"
          />
        </div>
        <button
          onClick={() => setShowFilters(!showFilters)}
          className={`btn-outline flex items-center gap-2 flex-shrink-0 ${showFilters ? 'bg-sand-100' : ''}`}
        >
          <SlidersHorizontal size={14} /> Filters
        </button>
      </div>

      {/* Filters */}
      {showFilters && (
        <div className="card p-4 grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <FilterSelect label="Domain"        value={domain}   onChange={setDomain}   options={DOMAINS} />
          <FilterSelect label="Experience"    value={expRange} onChange={setExpRange} options={EXPERIENCE} />
          <FilterSelect label="Availability"  value={avail}    onChange={setAvail}    options={AVAILABILITY} />
          <FilterSelect label="Verification"  value={verif}    onChange={setVerif}    options={VERIFICATION} />
        </div>
      )}

      {/* Grid */}
      {filtered.length === 0 ? (
        <div className="card p-16 text-center">
          <Search size={32} className="text-moss-300 mx-auto mb-3" />
          <p className="text-sm text-moss-500">No experts match your filters.</p>
          <p className="text-xs text-moss-400 mt-1">Try adjusting your search or filters.</p>
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-4">
          {filtered.map(expert => (
            <div key={expert.id} className="relative">
              {requested === expert.id && (
                <div className="absolute inset-0 z-10 flex items-center justify-center bg-white/80 rounded-xl">
                  <span className="text-sm font-semibold text-sage-600">Request Sent ✓</span>
                </div>
              )}
              <ExpertCard
                expert={expert}
                onSave={toggleSave}
                onViewDetail={e => setDetail(e.id)}
              />
            </div>
          ))}
        </div>
      )}

      {/* Detail modal */}
      {detailExpert && (
        <ExpertDetailModal
          expert={detailExpert}
          onClose={() => setDetail(null)}
          onSave={id => { toggleSave(id) }}
          onRequest={handleRequest}
        />
      )}
    </div>
  )
}
