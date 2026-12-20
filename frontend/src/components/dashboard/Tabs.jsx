export default function Tabs({ tabs = [], active, onChange }) {
  return (
    <div className="flex gap-1 border-b border-sand-200">
      {tabs.map((tab) => {
        const isActive = active === tab.value
        return (
          <button
            key={tab.value}
            onClick={() => onChange(tab.value)}
            className={`flex items-center gap-2 px-4 py-2.5 text-sm font-medium border-b-2 -mb-px transition-colors
              ${isActive
                ? 'border-sage-500 text-sage-600'
                : 'border-transparent text-moss-400 hover:text-moss-600 hover:border-sand-300'
              }`}
          >
            {tab.icon && <tab.icon size={14} />}
            {tab.label}
            {tab.count != null && (
              <span className={`px-1.5 py-0.5 rounded-full text-xs font-semibold
                ${isActive ? 'bg-sage-100 text-sage-700' : 'bg-sand-100 text-moss-400'}`}>
                {tab.count}
              </span>
            )}
          </button>
        )
      })}
    </div>
  )
}
