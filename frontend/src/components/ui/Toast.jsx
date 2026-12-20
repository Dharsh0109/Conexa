import { useEffect } from 'react'
import { CheckCircle2, XCircle, AlertCircle, Info, X } from 'lucide-react'

const configs = {
  success: { icon: CheckCircle2, bg: 'bg-sage-50 border-sage-300',   text: 'text-sage-700',       icon_c: 'text-sage-500' },
  error:   { icon: XCircle,      bg: 'bg-terracotta-50 border-terracotta-300', text: 'text-terracotta-700', icon_c: 'text-terracotta-500' },
  warning: { icon: AlertCircle,  bg: 'bg-sand-100 border-sand-300',  text: 'text-moss-700',       icon_c: 'text-terracotta-400' },
  info:    { icon: Info,         bg: 'bg-moss-50 border-moss-200',   text: 'text-moss-700',       icon_c: 'text-moss-500' },
}

export default function Toast({ toasts, onDismiss }) {
  return (
    <div className="fixed bottom-5 right-5 z-[100] flex flex-col gap-2 w-80">
      {toasts.map(t => {
        const cfg = configs[t.type] ?? configs.info
        const Icon = cfg.icon
        return (
          <div key={t.id}
            className={`flex items-start gap-3 p-3.5 rounded-xl border shadow-panel ${cfg.bg} animate-fade-in`}>
            <Icon size={16} className={`flex-shrink-0 mt-0.5 ${cfg.icon_c}`} />
            <div className="flex-1 min-w-0">
              {t.title && <p className={`text-xs font-semibold ${cfg.text}`}>{t.title}</p>}
              <p className={`text-xs mt-0.5 ${cfg.text} opacity-80`}>{t.message}</p>
            </div>
            <button onClick={() => onDismiss(t.id)} className="flex-shrink-0 text-moss-400 hover:text-moss-600">
              <X size={13} />
            </button>
          </div>
        )
      })}
    </div>
  )
}
