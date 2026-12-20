import { useState } from 'react'
import {
  Bell, CalendarClock, RotateCcw, XCircle, Award, ShieldCheck,
  Send, CheckCircle2, ClipboardCheck, Info, AlertTriangle,
  CheckCheck, Trash2, BellOff, Circle,
} from 'lucide-react'
import { useNotifications } from "../context/NotificationContext.jsx";

// ── Icon map ──────────────────────────────────────────────────
const ICON_MAP = {
  calendar:    CalendarClock,
  reschedule:  RotateCcw,
  cancel:      XCircle,
  cert_ok:     Award,
  cert_fail:   Award,
  shield:      ShieldCheck,
  collab:      Send,
  collab_ok:   CheckCircle2,
  eval:        ClipboardCheck,
  check:       CheckCircle2,
  info:        Info,
  warning:     AlertTriangle,
  error:       XCircle,
}

// ── Style map ─────────────────────────────────────────────────
const STYLE_MAP = {
  success: {
    icon:   'text-sage-600',
    bg:     'bg-sage-100',
    border: 'border-l-sage-500',
    dot:    'bg-sage-500',
  },
  info: {
    icon:   'text-moss-600',
    bg:     'bg-moss-100',
    border: 'border-l-moss-400',
    dot:    'bg-moss-400',
  },
  warning: {
    icon:   'text-terracotta-600',
    bg:     'bg-terracotta-100',
    border: 'border-l-terracotta-400',
    dot:    'bg-terracotta-400',
  },
  error: {
    icon:   'text-red-600',
    bg:     'bg-red-100',
    border: 'border-l-red-400',
    dot:    'bg-red-400',
  },
}

// ── Notification type catalogue (imported shape) ──────────────
const NOTIF_TYPES = {
  interview_scheduled:    { icon: 'calendar',   style: 'info'    },
  interview_rescheduled:  { icon: 'reschedule', style: 'warning' },
  interview_cancelled:    { icon: 'cancel',     style: 'error'   },
  certification_approved: { icon: 'cert_ok',    style: 'success' },
  certification_rejected: { icon: 'cert_fail',  style: 'error'   },
  verification_updated:   { icon: 'shield',     style: 'info'    },
  collab_received:        { icon: 'collab',     style: 'info'    },
  collab_accepted:        { icon: 'collab_ok',  style: 'success' },
  evaluation_completed:   { icon: 'eval',       style: 'success' },
  success:                { icon: 'check',      style: 'success' },
  info:                   { icon: 'info',       style: 'info'    },
  warning:                { icon: 'warning',    style: 'warning' },
  error:                  { icon: 'error',      style: 'error'   },
}

// ── Timestamp formatter ───────────────────────────────────────
function formatTime(ts) {
  if (!ts) return ''
  const diff = Date.now() - ts
  const mins  = Math.floor(diff / 60_000)
  const hours = Math.floor(diff / 3_600_000)
  const days  = Math.floor(diff / 86_400_000)
  if (mins < 1)   return 'Just now'
  if (mins < 60)  return `${mins}m ago`
  if (hours < 24) return `${hours}h ago`
  if (days < 7)   return `${days}d ago`
  return new Date(ts).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })
}

// ── Single notification row ───────────────────────────────────
function NotifRow({ notif, role, onMarkRead, onDelete }) {
  const cfg   = NOTIF_TYPES[notif.notifType] ?? NOTIF_TYPES.info
  const style = STYLE_MAP[cfg.style] ?? STYLE_MAP.info
  const Icon  = ICON_MAP[cfg.icon] ?? Info

  return (
    <div
      className={`relative flex items-start gap-4 p-4 rounded-xl border-l-4 transition-colors
        ${notif.read ? 'bg-white border-l-sand-200' : `bg-cream-50 ${style.border}`}
        border border-sand-200 hover:shadow-sm`}
    >
      {/* Icon */}
      <div className={`w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 ${style.bg}`}>
        <Icon size={16} className={style.icon} />
      </div>

      {/* Content */}
      <div className="flex-1 min-w-0">
        <div className="flex items-start justify-between gap-2">
          <div className="flex items-center gap-2 flex-wrap">
            <p className={`text-sm font-semibold ${notif.read ? 'text-moss-600' : 'text-moss-800'}`}>
              {notif.title}
            </p>
            {!notif.read && (
              <span className={`w-2 h-2 rounded-full flex-shrink-0 ${style.dot}`} />
            )}
          </div>
          <span className="text-[10px] text-moss-400 flex-shrink-0 mt-0.5">
            {formatTime(notif.timestamp)}
          </span>
        </div>
        <p className="text-xs text-moss-500 mt-1 leading-relaxed">{notif.body}</p>

        {/* Row actions */}
        <div className="flex items-center gap-3 mt-2">
          {!notif.read && (
            <button
              onClick={() => onMarkRead(role, notif.id)}
              className="flex items-center gap-1 text-[10px] text-moss-400 hover:text-sage-600 transition-colors"
            >
              <Circle size={10} /> Mark as read
            </button>
          )}
          <button
            onClick={() => onDelete(role, notif.id)}
            className="flex items-center gap-1 text-[10px] text-moss-400 hover:text-terracotta-500 transition-colors"
          >
            <Trash2 size={10} /> Delete
          </button>
        </div>
      </div>
    </div>
  )
}

// ── Main page ─────────────────────────────────────────────────
export default function NotificationsPage({ role }) {
  const { collegeNotifs, expertNotifs, markRead, markAllRead, deleteNotif, unreadCount } = useNotifications()
  const [tab, setTab] = useState('all')

  const allNotifs = role === 'college' ? collegeNotifs : expertNotifs
  const unread    = unreadCount(role)

  const displayed = tab === 'unread'
    ? allNotifs.filter(n => !n.read)
    : allNotifs

  const roleLabel = role === 'college' ? 'College' : 'Expert'

  return (
    <div className="space-y-6 max-w-3xl">

      {/* Header */}
      <div className="flex items-start justify-between gap-4 flex-wrap">
        <div>
          <h1 className="text-xl font-bold text-moss-700">Notifications</h1>
          <p className="text-sm text-moss-400 mt-0.5">
            {unread > 0
              ? `You have ${unread} unread notification${unread !== 1 ? 's' : ''}.`
              : 'You are all caught up.'}
          </p>
        </div>
        {unread > 0 && (
          <button
            onClick={() => markAllRead(role)}
            className="btn-outline text-xs flex items-center gap-1.5 flex-shrink-0"
          >
            <CheckCheck size={13} /> Mark all as read
          </button>
        )}
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-3">
        {[
          ['Total',  allNotifs.length,                          'bg-sand-50 border-sand-200 text-moss-600'],
          ['Unread', unread,                                    'bg-terracotta-50 border-terracotta-200 text-terracotta-700'],
          ['Read',   allNotifs.length - unread,                 'bg-sage-50 border-sage-200 text-sage-700'],
        ].map(([label, val, cls]) => (
          <div key={label} className={`rounded-xl border px-4 py-3 ${cls}`}>
            <p className="text-2xl font-bold">{val}</p>
            <p className="text-xs mt-0.5 opacity-70">{label}</p>
          </div>
        ))}
      </div>

      {/* Tabs */}
      <div className="flex gap-1 bg-sand-100 rounded-lg p-1 w-fit">
        {[
          { key: 'all',    label: 'All Notifications' },
          { key: 'unread', label: 'Unread' },
        ].map(t => (
          <button
            key={t.key}
            onClick={() => setTab(t.key)}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium transition-colors
              ${tab === t.key ? 'bg-white text-moss-700 shadow-sm' : 'text-moss-500 hover:text-moss-700'}`}
          >
            {t.label}
            {t.key === 'unread' && unread > 0 && (
              <span className="w-4 h-4 rounded-full bg-terracotta-400 text-white text-[9px] font-bold flex items-center justify-center">
                {unread}
              </span>
            )}
          </button>
        ))}
      </div>

      {/* List */}
      {displayed.length === 0 ? (
        <div className="card p-16 text-center">
          <BellOff size={32} className="text-moss-300 mx-auto mb-3" />
          <p className="text-sm text-moss-500">
            {tab === 'unread' ? 'No unread notifications.' : 'No notifications yet.'}
          </p>
          <p className="text-xs text-moss-400 mt-1">
            {tab === 'unread'
              ? 'All caught up! Switch to "All" to see your history.'
              : `${roleLabel} activity notifications will appear here.`}
          </p>
        </div>
      ) : (
        <div className="space-y-2">
          {displayed.map(n => (
            <NotifRow
              key={n.id}
              notif={n}
              role={role}
              onMarkRead={markRead}
              onDelete={deleteNotif}
            />
          ))}
        </div>
      )}

      {/* Type legend */}
      <div className="card p-4">
        <p className="text-xs font-semibold text-moss-600 mb-3">Notification Types</p>
        <div className="grid sm:grid-cols-2 gap-2">
          {[
            ['Interview Scheduled',    'calendar',   'info'],
            ['Interview Rescheduled',  'reschedule', 'warning'],
            ['Interview Cancelled',    'cancel',     'error'],
            ['Evaluation Completed',   'eval',       'success'],
            ['Certification Approved', 'cert_ok',    'success'],
            ['Certification Rejected', 'cert_fail',  'error'],
            ['Verification Updated',   'shield',     'info'],
            ['Collaboration Request',  'collab',     'info'],
          ].map(([label, iconKey, styleKey]) => {
            const Icon  = ICON_MAP[iconKey] ?? Info
            const style = STYLE_MAP[styleKey] ?? STYLE_MAP.info
            return (
              <div key={label} className="flex items-center gap-2">
                <div className={`w-6 h-6 rounded-lg flex items-center justify-center flex-shrink-0 ${style.bg}`}>
                  <Icon size={12} className={style.icon} />
                </div>
                <span className="text-[11px] text-moss-500">{label}</span>
              </div>
            )
          })}
        </div>
      </div>

    </div>
  )
}
