import { Inbox } from 'lucide-react'

export default function EmptyState({ title = 'Nothing here yet', description, action }) {
  return (
    <div className="flex flex-col items-center justify-center py-14 px-6 text-center gap-3">
      <div className="w-14 h-14 rounded-2xl bg-sand-100 flex items-center justify-center">
        <Inbox size={24} className="text-moss-300" />
      </div>
      <div>
        <p className="text-sm font-semibold text-moss-600">{title}</p>
        {description && <p className="text-xs text-moss-400 mt-1 max-w-xs">{description}</p>}
      </div>
      {action && <div className="mt-1">{action}</div>}
    </div>
  )
}
