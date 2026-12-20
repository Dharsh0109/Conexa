import { forwardRef } from 'react'

const FormTextarea = forwardRef(function FormTextarea(
  { label, error, hint, required, rows = 4, className = '', ...props }, ref
) {
  return (
    <div className="flex flex-col gap-1">
      {label && (
        <label className="text-sm font-medium text-moss-700">
          {label}
          {required && <span className="text-terracotta-400 ml-0.5">*</span>}
        </label>
      )}
      <textarea
        ref={ref}
        rows={rows}
        className={`input-base resize-none ${error ? 'border-terracotta-400 focus:ring-terracotta-300' : ''} ${className}`}
        {...props}
      />
      {hint && !error && <p className="text-xs text-moss-400">{hint}</p>}
      {error && <p className="text-xs text-terracotta-500">{error}</p>}
    </div>
  )
})

export default FormTextarea
