import { useState, useRef, useEffect } from 'react'
import { ChevronDown, Check } from 'lucide-react'

export default function FilterDropdown({ label, options = [], value, onChange }) {
  const [open, setOpen] = useState(false)
  const ref = useRef(null)

  useEffect(() => {
    const handler = (e) => { if (ref.current && !ref.current.contains(e.target)) setOpen(false) }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [])

  const selected = options.find(o => o.value === value)

  return (
    <div ref={ref} className="relative">
      <button
        onClick={() => setOpen(!open)}
        className="inline-flex items-center gap-2 px-3 py-2 rounded-lg border border-sand-200
                   bg-white text-sm text-moss-600 hover:bg-sand-50 transition-colors"
      >
        <span>{selected ? selected.label : label}</span>
        <ChevronDown size={14} className={`text-moss-400 transition-transform ${open ? 'rotate-180' : ''}`} />
      </button>

      {open && (
        <div className="absolute top-full mt-1 left-0 z-30 min-w-[160px] card shadow-panel py-1">
          {options.map((opt) => (
            <button
              key={opt.value}
              onClick={() => { onChange(opt.value); setOpen(false) }}
              className="w-full flex items-center justify-between px-3 py-2 text-sm text-moss-600
                         hover:bg-sand-50 transition-colors"
            >
              {opt.label}
              {value === opt.value && <Check size={13} className="text-sage-500" />}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
