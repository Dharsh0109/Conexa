import { AlertCircle } from 'lucide-react'

// ── Section wrapper ───────────────────────────────────────────
export function SettingsSection({ title, description, children }) {
  return (
    <div className="card p-6 space-y-5">
      <div className="border-b border-sand-100 pb-3">
        <p className="text-sm font-semibold text-moss-700">{title}</p>
        {description && <p className="text-xs text-moss-400 mt-0.5">{description}</p>}
      </div>
      {children}
    </div>
  )
}

// ── Field wrapper ─────────────────────────────────────────────
export function Field({ label, required, error, children }) {
  return (
    <div className="flex flex-col gap-1">
      <label className="text-xs font-semibold text-moss-600">
        {label}{required && <span className="text-terracotta-400 ml-0.5">*</span>}
      </label>
      {children}
      {error && (
        <p className="flex items-center gap-1 text-[10px] text-terracotta-500">
          <AlertCircle size={10} />{error}
        </p>
      )}
    </div>
  )
}

// ── Text input ────────────────────────────────────────────────
export function TextInput({ value, onChange, placeholder, type = 'text', disabled }) {
  return (
    <input
      type={type}
      value={value}
      onChange={e => onChange(e.target.value)}
      placeholder={placeholder}
      disabled={disabled}
      className="input-base text-sm disabled:opacity-50 disabled:cursor-not-allowed"
    />
  )
}

// ── Select ────────────────────────────────────────────────────
export function SelectInput({ value, onChange, options }) {
  return (
    <select value={value} onChange={e => onChange(e.target.value)} className="input-base text-sm">
      {options.map(o => (
        <option key={typeof o === 'string' ? o : o.value} value={typeof o === 'string' ? o : o.value}>
          {typeof o === 'string' ? o : o.label}
        </option>
      ))}
    </select>
  )
}

// ── Toggle ────────────────────────────────────────────────────
export function Toggle({ label, description, checked, onChange }) {
  return (
    <div className="flex items-center justify-between gap-4 py-2">
      <div>
        <p className="text-xs font-medium text-moss-700">{label}</p>
        {description && <p className="text-[10px] text-moss-400 mt-0.5">{description}</p>}
      </div>
      <button
        type="button"
        onClick={() => onChange(!checked)}
        className={`relative w-10 h-5 rounded-full transition-colors flex-shrink-0 ${
          checked ? 'bg-sage-500' : 'bg-sand-300'
        }`}
        aria-checked={checked}
        role="switch"
      >
        <span className={`absolute top-0.5 left-0.5 w-4 h-4 rounded-full bg-white shadow transition-transform ${
          checked ? 'translate-x-5' : 'translate-x-0'
        }`} />
      </button>
    </div>
  )
}

// ── Avatar initials display ───────────────────────────────────
export function AvatarBlock({ initials, color, name }) {
  return (
    <div className="flex items-center gap-4 p-4 rounded-xl bg-sand-50 border border-sand-200">
      <div className={`w-16 h-16 rounded-2xl flex items-center justify-center text-white text-xl font-bold flex-shrink-0 ${color}`}>
        {initials}
      </div>
      <div>
        <p className="text-sm font-semibold text-moss-700">{name}</p>
        <p className="text-[10px] text-moss-400 mt-1">Profile image is auto-generated from your initials.</p>
      </div>
    </div>
  )
}

// ── Unsaved changes banner ────────────────────────────────────
export function UnsavedBanner({ onSave, onCancel }) {
  return (
    <div className="sticky top-0 z-10 flex items-center justify-between gap-4 px-5 py-3 rounded-xl bg-terracotta-50 border border-terracotta-200 shadow-sm">
      <p className="text-xs font-medium text-terracotta-700 flex items-center gap-1.5">
        <AlertCircle size={13} /> You have unsaved changes.
      </p>
      <div className="flex gap-2">
        <button onClick={onCancel} className="btn-outline text-xs py-1.5 px-3">Discard</button>
        <button onClick={onSave}   className="btn-primary text-xs py-1.5 px-3">Save Changes</button>
      </div>
    </div>
  )
}
