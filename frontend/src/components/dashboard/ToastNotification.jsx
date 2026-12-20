import { useEffect, useState, useCallback } from 'react'
import { CheckCircle2, XCircle, AlertTriangle, Info, X } from 'lucide-react'

const icons = {
  success: CheckCircle2,
  error:   XCircle,
  warning: AlertTriangle,
  info:    Info,
}

const styles = {
  success: 'bg-sage-50 border-sage-300 text-sage-700',
  error:   'bg-red-50 border-red-300 text-red-700',
  warning: 'bg-terracotta-50 border-terracotta-300 text-terracotta-700',
  info:    'bg-moss-50 border-moss-300 text-moss-700',
}

function Toast({ id, type = 'info', title, message, onDismiss, duration = 4000 }) {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    requestAnimationFrame(() => setVisible(true))
    const t = setTimeout(() => { setVisible(false); setTimeout(() => onDismiss(id), 300) }, duration)
    return () => clearTimeout(t)
  }, [id, duration, onDismiss])

  const Icon = icons[type]

  return (
    <div
      className={`flex items-start gap-3 px-4 py-3 rounded-xl border shadow-panel max-w-sm w-full
        transition-all duration-300 ${styles[type]}
        ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2'}`}
      role="alert"
    >
      <Icon size={16} className="flex-shrink-0 mt-0.5" />
      <div className="flex-1 min-w-0">
        {title && <p className="text-sm font-semibold">{title}</p>}
        {message && <p className="text-xs mt-0.5 opacity-80">{message}</p>}
      </div>
      <button onClick={() => { setVisible(false); setTimeout(() => onDismiss(id), 300) }} aria-label="Dismiss">
        <X size={14} className="opacity-60 hover:opacity-100 transition-opacity" />
      </button>
    </div>
  )
}

// Standalone container — place once at app root or demo page
export function ToastContainer({ toasts, onDismiss }) {
  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col gap-2 items-end">
      {toasts.map((t) => (
        <Toast key={t.id} {...t} onDismiss={onDismiss} />
      ))}
    </div>
  )
}

// Hook for managing toasts
export function useToast() {
  const [toasts, setToasts] = useState([])

  const add = useCallback((toast) => {
    setToasts(prev => [...prev, { id: Date.now(), ...toast }])
  }, [])

  const dismiss = useCallback((id) => {
    setToasts(prev => prev.filter(t => t.id !== id))
  }, [])

  return { toasts, add, dismiss }
}

export default Toast
