import { TrendingUp, TrendingDown, Minus } from 'lucide-react'

const trendColors = {
  up:   'text-sage-600 bg-sage-50',
  down: 'text-terracotta-500 bg-terracotta-50',
  flat: 'text-moss-400 bg-sand-100',
}

const TrendIcon = ({ trend }) => {
  if (trend === 'up')   return <TrendingUp size={12} />
  if (trend === 'down') return <TrendingDown size={12} />
  return <Minus size={12} />
}

export default function StatCard({ label, value, delta, trend = 'flat', icon: Icon, iconColor = 'text-sage-500' }) {
  return (
    <div className="card p-5 flex flex-col gap-3">
      <div className="flex items-center justify-between">
        <span className="text-xs font-medium text-moss-400">{label}</span>
        {Icon && (
          <div className="w-8 h-8 rounded-lg bg-sand-100 flex items-center justify-center">
            <Icon size={16} className={iconColor} />
          </div>
        )}
      </div>
      <div>
        <p className="text-2xl font-bold text-moss-700">{value}</p>
        {delta && (
          <span className={`inline-flex items-center gap-1 mt-1 px-2 py-0.5 rounded-full text-xs font-medium ${trendColors[trend]}`}>
            <TrendIcon trend={trend} />
            {delta}
          </span>
        )}
      </div>
    </div>
  )
}
