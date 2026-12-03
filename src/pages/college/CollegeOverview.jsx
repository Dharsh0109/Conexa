import { Link } from 'react-router-dom'
import {
  Search, Bookmark, FileText, CalendarClock, ShieldCheck,
  TrendingUp, ArrowRight, Star, CheckCircle2,
} from 'lucide-react'
import {
  collegeStats, expertDirectory, applications, interviews, verifiedExperts, collegeProfile,
} from '../../data/collegeMockData.js'

function StatCard({ icon: Icon, label, value, sub, iconBg, to }) {
  return (
    <Link to={to} className="card p-5 flex items-center gap-4 hover:shadow-panel transition-shadow group">
      <div className={`w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0 ${iconBg}`}>
        <Icon size={20} />
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-2xl font-bold text-moss-700">{value}</p>
        <p className="text-xs font-medium text-moss-500">{label}</p>
        {sub && <p className="text-[10px] text-moss-300 mt-0.5">{sub}</p>}
      </div>
      <ArrowRight size={14} className="text-moss-300 group-hover:text-moss-500 transition-colors flex-shrink-0" />
    </Link>
  )
}

const statusConfig = {
  pending:             { label: 'Pending',             color: 'bg-sand-100 text-moss-500' },
  shortlisted:         { label: 'Shortlisted',         color: 'bg-terracotta-100 text-terracotta-600' },
  interview_scheduled: { label: 'Interview Scheduled', color: 'bg-sage-100 text-sage-700' },
  confirmed:           { label: 'Confirmed',           color: 'bg-moss-100 text-moss-700' },
}

export default function CollegeOverview() {
  const saved    = expertDirectory.filter(e => e.saved)
  const upcoming = interviews.filter(i => i.status === 'scheduled')

  return (
    <div className="space-y-6 max-w-6xl">
      <div>
        <h2 className="text-xl font-bold text-moss-700">Welcome back, {collegeProfile.contactPerson.name.split(' ')[1]} 👋</h2>
        <p className="text-sm text-moss-400 mt-0.5">Here's your CONEXA college dashboard at a glance.</p>
      </div>

      {/* Profile completion */}
      <div className="card p-5 bg-gradient-to-r from-sage-50 to-cream-100 border-sage-200">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex-1">
            <p className="text-sm font-semibold text-moss-700 mb-1">Profile Completion</p>
            <div className="w-full bg-sand-200 rounded-full h-2.5">
              <div className="bg-sage-500 h-2.5 rounded-full transition-all duration-700" style={{ width: `${collegeProfile.completionPercent}%` }} />
            </div>
            <p className="text-xs text-moss-400 mt-1">{collegeProfile.completionPercent}% complete — add department details to reach 90%</p>
          </div>
          <Link to="/college/profile" className="btn-outline text-xs flex-shrink-0">Complete Profile</Link>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
        <StatCard icon={Search}        label="Experts Discovered"    value={collegeStats.expertsDiscovered}    sub="in directory"       iconBg="bg-sage-100 text-sage-600"             to="/college/discover" />
        <StatCard icon={Bookmark}      label="Saved Experts"         value={collegeStats.savedExperts}         sub="shortlisted"        iconBg="bg-terracotta-100 text-terracotta-500"  to="/college/saved" />
        <StatCard icon={FileText}      label="Active Requests"       value={collegeStats.activeRequests}       sub="in progress"        iconBg="bg-moss-100 text-moss-600"             to="/college/applications" />
        <StatCard icon={CalendarClock} label="Upcoming Interviews"   value={collegeStats.upcomingInterviews}   sub="scheduled"          iconBg="bg-sand-200 text-moss-500"             to="/college/interviews" />
        <StatCard icon={ShieldCheck}   label="Verified Experts"      value={collegeStats.verifiedExperts}      sub="active engagements" iconBg="bg-sage-100 text-sage-600"             to="/college/verified" />
        <StatCard icon={TrendingUp}    label="Completed Engagements" value={collegeStats.completedEngagements} sub="all time"           iconBg="bg-moss-100 text-moss-600"             to="/college/verified" />
      </div>

      {/* Bottom grid */}
      <div className="grid lg:grid-cols-2 gap-5">
        {/* Shortlisted experts */}
        <div className="card p-5">
          <div className="flex items-center justify-between mb-4">
            <p className="text-sm font-semibold text-moss-700">Shortlisted Experts</p>
            <Link to="/college/saved" className="text-xs text-sage-600 hover:underline">View all</Link>
          </div>
          <div className="space-y-3">
            {saved.map(expert => (
              <div key={expert.id} className="flex items-center gap-3 p-3 rounded-lg bg-sand-50 border border-sand-100">
                <div className={`w-9 h-9 rounded-full flex items-center justify-center text-white text-xs font-bold flex-shrink-0 ${expert.avatarColor}`}>
                  {expert.avatar}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-semibold text-moss-700 truncate">{expert.name}</p>
                  <p className="text-[10px] text-moss-400 truncate">{expert.domain}</p>
                </div>
                <div className="flex items-center gap-1 flex-shrink-0">
                  <Star size={11} className="text-terracotta-400 fill-terracotta-400" />
                  <span className="text-xs font-medium text-moss-600">{expert.rating}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Active requests */}
        <div className="card p-5">
          <div className="flex items-center justify-between mb-4">
            <p className="text-sm font-semibold text-moss-700">Active Requests</p>
            <Link to="/college/applications" className="text-xs text-sage-600 hover:underline">View all</Link>
          </div>
          <div className="space-y-3">
            {applications.map(app => {
              const cfg = statusConfig[app.status] ?? statusConfig.pending
              return (
                <div key={app.id} className="flex items-start gap-3 p-3 rounded-lg bg-sand-50 border border-sand-100">
                  <div className={`w-9 h-9 rounded-full flex items-center justify-center text-white text-xs font-bold flex-shrink-0 ${app.expertAvatarColor}`}>
                    {app.expertAvatar}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-semibold text-moss-700 truncate">{app.expertName}</p>
                    <p className="text-[10px] text-moss-400 truncate">{app.type}</p>
                  </div>
                  <span className={`text-[10px] px-2 py-0.5 rounded-full font-medium flex-shrink-0 ${cfg.color}`}>{cfg.label}</span>
                </div>
              )
            })}
          </div>
        </div>

        {/* Upcoming interviews */}
        <div className="card p-5">
          <div className="flex items-center justify-between mb-4">
            <p className="text-sm font-semibold text-moss-700">Upcoming Interviews</p>
            <Link to="/college/interviews" className="text-xs text-sage-600 hover:underline">View all</Link>
          </div>
          {upcoming.length === 0 ? (
            <p className="text-xs text-moss-400">No upcoming interviews.</p>
          ) : (
            <div className="space-y-3">
              {upcoming.map(iv => (
                <div key={iv.id} className="flex items-start gap-3 p-3 rounded-lg bg-sand-50 border border-sand-100">
                  <div className={`w-9 h-9 rounded-full flex items-center justify-center text-white text-xs font-bold flex-shrink-0 ${iv.expertAvatarColor}`}>
                    {iv.expertAvatar}
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-moss-700">{iv.expertName}</p>
                    <p className="text-[10px] text-moss-400">{iv.date} · {iv.time}</p>
                    <p className="text-[10px] text-moss-400 truncate">{iv.department}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Verified experts */}
        <div className="card p-5">
          <div className="flex items-center justify-between mb-4">
            <p className="text-sm font-semibold text-moss-700">Verified Experts</p>
            <Link to="/college/verified" className="text-xs text-sage-600 hover:underline">View all</Link>
          </div>
          <div className="space-y-3">
            {verifiedExperts.map(ve => (
              <div key={ve.id} className="flex items-center gap-3 p-3 rounded-lg bg-sand-50 border border-sand-100">
                <div className={`w-9 h-9 rounded-full flex items-center justify-center text-white text-xs font-bold flex-shrink-0 ${ve.expertAvatarColor}`}>
                  {ve.expertAvatar}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-semibold text-moss-700 truncate">{ve.expertName}</p>
                  <p className="text-[10px] text-moss-400 truncate">{ve.engagementType} · {ve.department}</p>
                </div>
                <div className="flex items-center gap-1 flex-shrink-0">
                  <CheckCircle2 size={13} className="text-sage-500" />
                  <span className="text-[10px] text-sage-600 font-medium">Verified</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
