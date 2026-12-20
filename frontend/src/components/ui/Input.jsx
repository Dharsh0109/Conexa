import { forwardRef } from 'react'

const Input = forwardRef(function Input(
  { label, error, className = '', ...props },
  ref
) {
  return (
    <div className="flex flex-col gap-1">
      {label && (
        <label className="text-sm font-medium text-moss-700">{label}</label>
      )}
      <input
        ref={ref}
        className={`input-base ${error ? 'border-terracotta-400 focus:ring-terracotta-300' : ''} ${className}`}
        {...props}
      />
      {error && (
        <p className="text-xs text-terracotta-500">{error}</p>
      )}
    </div>
  )
})

export default Input
