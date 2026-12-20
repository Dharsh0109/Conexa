import { Briefcase, Users, BookOpen, TrendingUp } from 'lucide-react'
import Card from '../components/ui/Card.jsx'
import Badge from '../components/ui/Badge.jsx'

const stats = [
  { label: 'Active Projects',  value: '12',  icon: Briefcase,  delta: '+3 this month',  variant: 'sage' },
  { label: 'Connected Experts', value: '48', icon: Users,       delta: '+8 this month',  variant: 'moss' },
  { label: 'Workshops',         value: '6',  icon: BookOpen,    delta: '2 upcoming',     variant: 'terracotta' },
  { label: 'Engagements',       value: '94', icon: TrendingUp,  delta: '+12% vs last mo', variant: 'sage' },
]

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-xl font-bold text-moss-700">Good morning 👋</h2>
        <p className="text-sm text-moss-400 mt-0.5">Here's what's happening on CONEXA today.</p>
      </div>

      {/* Stats grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {stats.map(({ label, value, icon: Icon, delta, variant }) => (
          <Card key={label} className="p-5 flex flex-col gap-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-moss-400">{label}</span>
              <div className="w-8 h-8 rounded-lg bg-sand-100 flex items-center justify-center text-sage-500">
                <Icon size={16} />
              </div>
            </div>
            <div>
              <p className="text-2xl font-bold text-moss-700">{value}</p>
              <Badge variant={variant} className="mt-1">{delta}</Badge>
            </div>
          </Card>
        ))}
      </div>

      {/* Placeholder content area */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <Card className="lg:col-span-2 p-5">
          <p className="text-sm font-semibold text-moss-700 mb-3">Recent Activity</p>
          <div className="space-y-3">
            {['Dashboard charts', 'Project timeline', 'Expert recommendations'].map((item) => (
              <div key={item} className="flex items-center gap-3 p-3 rounded-lg bg-sand-50 border border-sand-100">
                <div className="w-2 h-2 rounded-full bg-sage-400 flex-shrink-0" />
                <span className="text-sm text-moss-500">{item}</span>
              </div>
            ))}
          </div>
        </Card>

        <Card className="p-5">
          <p className="text-sm font-semibold text-moss-700 mb-3">Quick Actions</p>
          <div className="space-y-2">
            {['Post a Project', 'Find an Expert', 'Schedule Workshop'].map((action) => (
              <button
                key={action}
                className="w-full text-left px-3 py-2.5 rounded-lg text-sm text-moss-600
                           border border-sand-200 hover:bg-sand-100 hover:border-sage-300
                           transition-colors duration-150"
              >
                {action}
              </button>
            ))}
          </div>
        </Card>
      </div>
    </div>
  )
}
