import { createContext, useContext, useState, useCallback } from 'react'
import { collegeNotifications } from '../data/collegeMockData.js'
import { notifications as expertNotificationsInitial } from '../data/expertMockData.js'

// ── Notification type catalogue ────────────────────────────────
// Each type maps to an icon key and a default visual style.
// icon keys are resolved in the UI layer (NotificationsPage).
export const NOTIF_TYPES = {
  interview_scheduled:    { icon: 'calendar',    style: 'info'    },
  interview_rescheduled:  { icon: 'reschedule',  style: 'warning' },
  interview_cancelled:    { icon: 'cancel',      style: 'error'   },
  certification_approved: { icon: 'cert_ok',     style: 'success' },
  certification_rejected: { icon: 'cert_fail',   style: 'error'   },
  verification_updated:   { icon: 'shield',      style: 'info'    },
  collab_received:        { icon: 'collab',      style: 'info'    },
  collab_accepted:        { icon: 'collab_ok',   style: 'success' },
  evaluation_completed:   { icon: 'eval',        style: 'success' },
  // legacy types from mock data (mapped to closest icon)
  success:                { icon: 'check',       style: 'success' },
  info:                   { icon: 'info',        style: 'info'    },
  warning:                { icon: 'warning',     style: 'warning' },
  error:                  { icon: 'error',       style: 'error'   },
}

// ── Seed data normalisation ────────────────────────────────────
// Legacy mock data uses { type, title, body, time, read }.
// We normalise to { id, notifType, title, body, timestamp, read }.
function normalise(raw, role) {
  return raw.map((n, i) => ({
    id:        n.id ?? `${role}-seed-${i}`,
    notifType: n.notifType ?? n.type ?? 'info',
    title:     n.title,
    body:      n.body,
    timestamp: n.timestamp ?? Date.now() - (i + 1) * 3_600_000, // stagger by hours
    read:      n.read ?? false,
  }))
}

const NotificationContext = createContext(null)

export function NotificationProvider({ children }) {
  const [collegeNotifs, setCollegeNotifs] = useState(() =>
    normalise(collegeNotifications, 'college')
  )
  const [expertNotifs, setExpertNotifs] = useState(() =>
    normalise(expertNotificationsInitial, 'expert')
  )

  const getList   = (role) => role === 'college' ? collegeNotifs : expertNotifs
  const setList   = (role) => role === 'college' ? setCollegeNotifs : setExpertNotifs

  // Push a new notification for a given role
  const pushNotification = useCallback((role, { notifType, title, body }) => {
    const notif = {
      id:        Date.now() + Math.random(),
      notifType: notifType ?? 'info',
      title,
      body,
      timestamp: Date.now(),
      read:      false,
    }
    const setter = role === 'college' ? setCollegeNotifs : setExpertNotifs
    setter(prev => [notif, ...prev])
  }, [])

  const markRead = useCallback((role, id) => {
    setList(role)(prev => prev.map(n => n.id === id ? { ...n, read: true } : n))
  }, [])

  const markAllRead = useCallback((role) => {
    setList(role)(prev => prev.map(n => ({ ...n, read: true })))
  }, [])

  const deleteNotif = useCallback((role, id) => {
    setList(role)(prev => prev.filter(n => n.id !== id))
  }, [])

  const unreadCount = useCallback((role) => {
    return getList(role).filter(n => !n.read).length
  }, [collegeNotifs, expertNotifs])

  return (
    <NotificationContext.Provider value={{
      collegeNotifs,
      expertNotifs,
      pushNotification,
      markRead,
      markAllRead,
      deleteNotif,
      unreadCount,
    }}>
      {children}
    </NotificationContext.Provider>
  )
}

export const useNotifications = () => {
  const ctx = useContext(NotificationContext)
  if (!ctx) throw new Error('useNotifications must be used within NotificationProvider')
  return ctx
}
