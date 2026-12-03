const variants = {
  active:   'bg-sage-100 text-sage-700',
  inactive: 'bg-sand-100 text-moss-500',
  pending:  'bg-terracotta-100 text-terracotta-600',
  verified: 'bg-moss-100 text-moss-700',
  rejected: 'bg-red-100 text-red-600',
  draft:    'bg-sand-100 text-moss-400',
}

const dots = {
  active:   'bg-sage-500',
  inactive: 'bg-moss-300',
  pending:  'bg-terracotta-400',
  verified: 'bg-moss-600',
  rejected: 'bg-red-500',
  draft:    'bg-moss-300',
}

export default function StatusBadge({ status, label }) {
  const key = status?.toLowerCase() ?? 'inactive'
  const colorClass = variants[key] ?? variants.inactive
  const dotClass = dots[key] ?? dots.inactive
  const text = label ?? (status ? status.charAt(0).toUpperCase() + status.slice(1) : 'Unknown')

  return (
    <span className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium ${colorClass}`}>
      <span className={`w-1.5 h-1.5 rounded-full flex-shrink-0 ${dotClass}`} />
      {text}
    </span>
  )
}
