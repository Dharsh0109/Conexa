export default function Logo({ collapsed = false, light = false }) {
  return (
    <div className="flex items-center gap-2 select-none">
      {/* Icon mark */}
      <div className="w-8 h-8 rounded-lg bg-sage-500 flex items-center justify-center flex-shrink-0">
        <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
          <path
            d="M9 2C5.134 2 2 5.134 2 9s3.134 7 7 7 7-3.134 7-7-3.134-7-7-7z"
            stroke="#faf7f0"
            strokeWidth="1.5"
            fill="none"
          />
          <path
            d="M6 9h6M9 6v6"
            stroke="#faf7f0"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>
      </div>

      {!collapsed && (
        <span
          className={`text-base font-bold tracking-tight ${
            light ? 'text-cream-100' : 'text-moss-700'
          }`}
        >
          CONE<span className="text-sage-500">XA</span>
        </span>
      )}
    </div>
  )
}
