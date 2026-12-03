import { Award, FolderGit2, ShieldCheck, CalendarClock, CheckCircle2, Upload, Zap, Star } from 'lucide-react'
import { certifications, projects, verificationSteps, interviews, recentActivity, notifications } from '../../data/expertMockData.js'
import { useAuth } from '../../context/AuthContext.jsx'

const activityIcons = {
  apply:   { icon: Star,          color: 'bg-terracotta-100 text-terracotta-500' },
  upload:  { icon: Upload,        color: 'bg-sage-100 text-sage-600' },
  skill:   { icon: Zap,           color: 'bg-moss-100 text-moss-600' },
  verify:  { icon: CheckCircle2,  color: 'bg-sage-100 text-sage-600' },
  project: { icon: FolderGit2,    color: 'bg-terracotta-100 text-terracotta-500' },
}

function StatCard({ icon: Icon, label, value, sub, iconBg }) {
  return (
    <div className="card p-5 flex items-center gap-4">
      <div className={`w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0 ${iconBg}`}>
        <Icon size={20} />
      </div>
      <div>
        <p className="text-2xl font-bold text-moss-700">{value}</p>
        <p className="text-xs font-medium text-moss-500">{label}</p>
        {sub && <p className="text-[10px] text-moss-300 mt-0.5">{sub}</p>}
      </div>
    </div>
  )
}

export default function ExpertOverview() {
  const { user } = useAuth()
  const firstName = user?.name?.split(' ')[0] ?? 'there'
  const currentStep = verificationSteps.find(s => s.status === 'current')
  const completedSteps = verificationSteps.filter(s => s.status === 'completed').length
  const unread = notifications.filter(n => !n.read).length

  return (
    <div className="space-y-6 max-w-6xl">
      {/* Welcome */}
      <div>
        <h2 className="text-xl font-bold text-moss-700">Welcome, {firstName} 👋</h2>
        <p className="text-sm text-moss-400 mt-0.5">Here's a snapshot of your CONEXA expert profile.</p>
      </div>

      {/* Profile completion banner */}
      <div className="card p-5 bg-gradient-to-r from-sage-50 to-cream-100 border-sage-200">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex-1">
            <p className="text-sm font-semibold text-moss-700 mb-1">Profile Completion</p>
            <div className="w-full bg-sand-200 rounded-full h-2.5">
              <div
                className="bg-sage-500 h-2.5 rounded-full transition-all duration-700"
                style={{ width: '10%' }}
              />
            </div>
            <p className="text-xs text-moss-400 mt-1">10% complete — fill in your profile details to get started</p>
          </div>
          <span className="text-3xl font-bold text-sage-500 flex-shrink-0">10%</span>
        </div>
      </div>

      {/* Stat cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard icon={Award}         label="Certifications"     value={certifications.length}  sub={`${certifications.filter(c=>c.status==='active').length} active`} iconBg="bg-terracotta-100 text-terracotta-500" />
        <StatCard icon={FolderGit2}    label="Projects"           value={projects.length}        sub="in portfolio"   iconBg="bg-sage-100 text-sage-600" />
        <StatCard icon={ShieldCheck}   label="Verification"       value={`${completedSteps}/7`}  sub={currentStep?.label ?? 'Complete'} iconBg="bg-moss-100 text-moss-600" />
        <StatCard icon={CalendarClock} label="Upcoming Interviews" value={interviews.filter(i=>i.status==='confirmed').length} sub="confirmed" iconBg="bg-sand-200 text-moss-500" />
      </div>

      {/* Verification progress strip */}
      <div className="card p-5">
        <p className="text-sm font-semibold text-moss-700 mb-4">Verification Progress</p>
        <div className="flex items-center gap-0">
          {verificationSteps.map((step, i) => (
            <div key={step.id} className="flex items-center flex-1 min-w-0">
              <div className="flex flex-col items-center gap-1 flex-shrink-0">
                <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold border-2
                  ${step.status === 'completed' ? 'bg-sage-500 border-sage-500 text-white'
                  : step.status === 'current'   ? 'bg-terracotta-400 border-terracotta-400 text-white animate-pulse'
                  : 'bg-white border-sand-300 text-moss-300'}`}>
                  {step.status === 'completed' ? '✓' : step.id}
                </div>
                <p className={`text-[9px] text-center leading-tight max-w-[60px] hidden sm:block
                  ${step.status === 'current' ? 'text-terracotta-500 font-semibold' : 'text-moss-400'}`}>
                  {step.label}
                </p>
              </div>
              {i < verificationSteps.length - 1 && (
                <div className={`flex-1 h-0.5 mx-1 ${step.status === 'completed' ? 'bg-sage-400' : 'bg-sand-200'}`} />
              )}
            </div>
          ))}
        </div>
        <p className="text-xs text-moss-500 mt-4 bg-terracotta-50 border border-terracotta-200 rounded-lg px-3 py-2">
          <span className="font-semibold text-terracotta-600">Current stage:</span> {currentStep?.label} — {currentStep?.description}
        </p>
      </div>

      {/* Bottom grid */}
      <div className="grid lg:grid-cols-2 gap-5">
        {/* Upcoming interviews */}
        <div className="card p-5">
          <p className="text-sm font-semibold text-moss-700 mb-4">Upcoming Interviews</p>
          {interviews.length === 0 ? (
            <p className="text-xs text-moss-400">No interviews scheduled.</p>
          ) : (
            <div className="space-y-3">
              {interviews.map(iv => (
                <div key={iv.id} className="flex items-start gap-3 p-3 rounded-lg bg-sand-50 border border-sand-100">
                  <div className="w-9 h-9 rounded-lg bg-sage-100 flex items-center justify-center flex-shrink-0">
                    <CalendarClock size={16} className="text-sage-600" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-moss-700">{iv.college}</p>
                    <p className="text-xs text-moss-400">{iv.date} · {iv.time} · {iv.mode}</p>
                    <span className={`inline-block mt-1 px-2 py-0.5 rounded-full text-[10px] font-medium
                      ${iv.status === 'confirmed' ? 'bg-sage-100 text-sage-700' : 'bg-terracotta-100 text-terracotta-600'}`}>
                      {iv.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Recent activity */}
        <div className="card p-5">
          <p className="text-sm font-semibold text-moss-700 mb-4">Recent Activity</p>
          <div className="space-y-3">
            {recentActivity.map(item => {
              const { icon: Icon, color } = activityIcons[item.icon] ?? activityIcons.skill
              return (
                <div key={item.id} className="flex items-start gap-3">
                  <div className={`w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0 ${color}`}>
                    <Icon size={13} />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs text-moss-600 leading-snug">{item.action}</p>
                    <p className="text-[10px] text-moss-300 mt-0.5">{item.time}</p>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </div>
  )
}
