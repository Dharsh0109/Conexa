import { useState, useRef, useEffect } from 'react'
import { Bell, CheckCheck } from 'lucide-react'

const MOCK = [
  { id: 1, title: 'New expert application', body: 'Dr. Priya Sharma applied to your project.', time: '2m ago', read: false },
  { id: 2, title: 'Milestone approved',      body: 'Phase 1 of AI Research Project approved.', time: '1h ago', read: false },
  { id: 3, title: 'Workshop scheduled',      body: 'Cloud Architecture workshop set for Friday.', time: '3h ago', read: true },
  { id: 4, title: 'Payment released',        body: '₹45,000 released for completed milestone.', time: '1d ago', read: true },
]

export default function NotificationDropdown() {
  const [open, setOpen] = useState(false)
  const [items, setItems] = useState(MOCK)
  const ref = useRef(null)

  const unread = items.filter(n => !n.read).length

  useEffect(() => {
    const handler = (e) => { if (ref.current && !ref.current.contains(e.target)) setOpen(false) }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [])

  const markAllRead = () => setItems(items.map(n => ({ ...n, read: true })))

  return (
    <div ref={ref} className="relative">
      <button
        onClick={() => setOpen(!open)}
        className="relative p-2 rounded-lg hover:bg-sand-100 text-moss-500 transition-colors"
        aria-label="Notifications"
      >
        <Bell size={16} />
        {unread > 0 && (
          <span className="absolute top-1 right-1 w-4 h-4 rounded-full bg-terracotta-400 text-white
                           text-[9px] font-bold flex items-center justify-center">
            {unread}
          </span>
        )}
      </button>

      {open && (
        <div className="absolute right-0 top-full mt-2 w-80 card shadow-panel z-30">
          <div className="flex items-center justify-between px-4 py-3 border-b border-sand-200">
            <p className="text-sm font-semibold text-moss-800">Notifications</p>
            {unread > 0 && (
              <button onClick={markAllRead} className="flex items-center gap-1 text-xs text-sage-600 hover:underline">
                <CheckCheck size={12} /> Mark all read
              </button>
            )}
          </div>
          <div className="max-h-72 overflow-y-auto divide-y divide-sand-100">
            {items.map((n) => (
              <div
                key={n.id}
                className={`px-4 py-3 hover:bg-sand-50 transition-colors cursor-pointer
                  ${!n.read ? 'bg-sage-50/50' : ''}`}
                onClick={() => setItems(items.map(i => i.id === n.id ? { ...i, read: true } : i))}
              >
                <div className="flex items-start justify-between gap-2">
                  <p className={`text-xs font-semibold ${!n.read ? 'text-moss-800' : 'text-moss-600'}`}>{n.title}</p>
                  {!n.read && <span className="w-2 h-2 rounded-full bg-sage-500 flex-shrink-0 mt-1" />}
                </div>
                <p className="text-xs text-moss-400 mt-0.5">{n.body}</p>
                <p className="text-[10px] text-moss-300 mt-1">{n.time}</p>
              </div>
            ))}
          </div>
          <div className="px-4 py-2.5 border-t border-sand-200">
            <button className="text-xs text-sage-600 hover:underline w-full text-center">View all notifications</button>
          </div>
        </div>
      )}
    </div>
  )
}
