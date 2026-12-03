import { MapPin, Briefcase, Star, ExternalLink } from 'lucide-react'
import StatusBadge from './StatusBadge.jsx'

export default function ProfileCard({ name, role, org, location, rating, status, initials, avatarColor = 'bg-sage-500', onView }) {
  return (
    <div className="card p-5 flex flex-col gap-4 hover:shadow-panel transition-shadow duration-200">
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className={`w-11 h-11 rounded-xl ${avatarColor} flex items-center justify-center
                          text-white text-sm font-bold flex-shrink-0`}>
            {initials}
          </div>
          <div>
            <p className="text-sm font-semibold text-moss-800">{name}</p>
            <p className="text-xs text-moss-400">{role}</p>
          </div>
        </div>
        {status && <StatusBadge status={status} />}
      </div>

      <div className="space-y-1.5">
        {org && (
          <div className="flex items-center gap-2 text-xs text-moss-500">
            <Briefcase size={12} className="text-moss-300 flex-shrink-0" />
            {org}
          </div>
        )}
        {location && (
          <div className="flex items-center gap-2 text-xs text-moss-500">
            <MapPin size={12} className="text-moss-300 flex-shrink-0" />
            {location}
          </div>
        )}
        {rating != null && (
          <div className="flex items-center gap-2 text-xs text-moss-500">
            <Star size={12} className="text-terracotta-400 fill-terracotta-400 flex-shrink-0" />
            {rating} rating
          </div>
        )}
      </div>

      {onView && (
        <button
          onClick={onView}
          className="btn-outline w-full justify-center text-xs py-1.5 mt-auto"
        >
          <ExternalLink size={13} />
          View Profile
        </button>
      )}
    </div>
  )
}
