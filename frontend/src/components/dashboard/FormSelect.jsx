import { forwardRef } from 'react'
import { ChevronDown } from 'lucide-react'

const FormSelect = forwardRef(function FormSelect(
  { label, error, hint, required, options = [], placeholder, className = '', ...props }, ref
) {
  return (
    <div className="flex flex-col gap-1">
      {label && (
        <label className="text-sm font-medium text-moss-700">
          {label}
          {required && <span className="text-terracotta-400 ml-0.5">*</span>}
        </label>
      )}
      <div className="relative">
        <select
          ref={ref}
          className={`input-base appearance-none pr-8 ${error ? 'border-terracotta-400 focus:ring-terracotta-300' : ''} ${className}`}
          {...props}
        >
          {placeholder && <option value="">{placeholder}</option>}
          {options.map((opt) => (
            <option key={opt.value} value={opt.value}>{opt.label}</option>
          ))}
        </select>
        <ChevronDown size={14} className="absolute right-3 top-1/2 -translate-y-1/2 text-moss-400 pointer-events-none" />
      </div>
      {hint && !error && <p className="text-xs text-moss-400">{hint}</p>}
      {error && <p className="text-xs text-terracotta-500">{error}</p>}
    </div>
  )
})

export default FormSelect
