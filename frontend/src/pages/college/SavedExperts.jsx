import { useState } from 'react'
import { BookmarkX, Star, Github, CheckCircle2, Clock, Send, ExternalLink } from 'lucide-react'
import { expertDirectory as initialExperts } from '../../data/collegeMockData.js'
import { Link } from 'react-router-dom'

const verBadge = {
  verified: { label: 'Verified', color: 'bg-sage-100 text-sage-700', icon: CheckCircle2 },
  pending:  { label: 'Pending',  color: 'bg-terracotta-100 text-terracotta-600', icon: Clock },
}

export default function SavedExperts() {
  const [experts, setExperts] = useState(initialExperts.filter(e => e.saved))
  const [requested, setRequested] = useState(null)

  const remove = id => setExperts(experts.filter(e => e.id !== id))

  const handleRequest = id => {
    setRequested(id)
    setTimeout(() => setRequested(null), 2000)
  }

  if (experts.length === 0) {
    return (
      <div className="space-y-4 max-w-4xl">
        <div>
          <h2 className="text-xl font-bold text-moss-700">Saved Experts</h2>
          <p className="text-sm text-moss-400 mt-0.5">Your shortlisted experts will appear here.</p>
        </div>
        <div className="card p-16 text-center">
          <BookmarkX size={36} className="text-moss-300 mx-auto mb-3" />
          <p className="text-sm text-moss-500">No saved experts yet.</p>
          <p className="text-xs text-moss-400 mt-1 mb-4">Browse the expert directory and save profiles you're interested in.</p>
          <Link to="/college/discover" className="btn-primary">Discover Experts</Link>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-5 max-w-4xl">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold text-moss-700">Saved Experts</h2>
          <p className="text-sm text-moss-400 mt-0.5">{experts.length} expert{experts.length !== 1 ? 's' : ''} shortlisted.</p>
        </div>
        <Link to="/college/discover" className="btn-outline text-xs">+ Discover More</Link>
      </div>

      <div className="space-y-4">
        {experts.map(expert => {
          const vb = verBadge[expert.verificationStatus]
          const VIcon = vb.icon
          return (
            <div key={expert.id} className="card p-5 hover:shadow-panel transition-shadow">
              <div className="flex items-start gap-4">
                <div className={`w-14 h-14 rounded-xl flex items-center justify-center text-white text-base font-bold flex-shrink-0 ${expert.avatarColor}`}>
                  {expert.avatar}
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-3 flex-wrap">
                    <div>
                      <p className="text-sm font-semibold text-moss-800">{expert.name}</p>
                      <p className="text-xs text-moss-500 mt-0.5 leading-snug">{expert.headline}</p>
                      <p className="text-[10px] text-moss-400 mt-1">{expert.location} · {expert.experience} yrs exp · {expert.hourlyRate}/hr</p>
                    </div>
                    <button
                      onClick={() => remove(expert.id)}
                      className="flex items-center gap-1.5 text-xs text-terracotta-500 hover:text-terracotta-600 transition-colors flex-shrink-0 px-2 py-1 rounded-lg hover:bg-terracotta-50"
                    >
                      <BookmarkX size={14} /> Remove
                    </button>
                  </div>

                  {/* Badges */}
                  <div className="flex flex-wrap gap-1.5 mt-3">
                    <span className={`flex items-center gap-1 text-[10px] px-2 py-0.5 rounded-full font-medium ${vb.color}`}>
                      <VIcon size={10} />{vb.label}
                    </span>
                    <span className="text-[10px] px-2 py-0.5 rounded-full bg-moss-100 text-moss-600 font-medium">{expert.domain}</span>
                    <span className={`text-[10px] px-2 py-0.5 rounded-full font-medium ${expert.availability === 'available' ? 'bg-sage-100 text-sage-700' : 'bg-sand-100 text-moss-500'}`}>
                      {expert.availability === 'available' ? 'Available' : 'Limited'}
                    </span>
                  </div>

                  {/* Skills */}
                  <div className="flex flex-wrap gap-1.5 mt-2">
                    {expert.skills.slice(0, 5).map(s => (
                      <span key={s} className="text-[10px] px-2 py-0.5 rounded-full bg-sand-50 border border-sand-200 text-moss-600">{s}</span>
                    ))}
                    {expert.skills.length > 5 && (
                      <span className="text-[10px] px-2 py-0.5 rounded-full bg-sand-50 border border-sand-200 text-moss-400">+{expert.skills.length - 5}</span>
                    )}
                  </div>

                  {/* Certs */}
                  <div className="flex flex-wrap gap-3 mt-2">
                    {expert.certifications.map(c => (
                      <span key={c} className="flex items-center gap-1 text-[10px] text-moss-400">
                        <CheckCircle2 size={9} className="text-sage-400" />{c}
                      </span>
                    ))}
                  </div>

                  {/* Footer */}
                  <div className="flex items-center justify-between mt-4 pt-3 border-t border-sand-100">
                    <div className="flex items-center gap-4">
                      <div className="flex items-center gap-1">
                        <Star size={12} className="text-terracotta-400 fill-terracotta-400" />
                        <span className="text-xs font-semibold text-moss-700">{expert.rating}</span>
                        <span className="text-[10px] text-moss-400">({expert.totalEngagements} engagements)</span>
                      </div>
                      <a href={expert.githubUrl} target="_blank" rel="noreferrer"
                        className="flex items-center gap-1 text-[10px] text-moss-400 hover:text-moss-700 transition-colors">
                        <Github size={12} /> GitHub
                      </a>
                      <a href={expert.linkedinUrl} target="_blank" rel="noreferrer"
                        className="flex items-center gap-1 text-[10px] text-moss-400 hover:text-moss-700 transition-colors">
                        <ExternalLink size={12} /> LinkedIn
                      </a>
                    </div>
                    <button
                      onClick={() => handleRequest(expert.id)}
                      disabled={requested === expert.id}
                      className="btn-primary text-xs py-1.5 px-3 flex items-center gap-1.5 disabled:opacity-70"
                    >
                      {requested === expert.id
                        ? <><CheckCircle2 size={13} /> Sent!</>
                        : <><Send size={13} /> Send Request</>}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
