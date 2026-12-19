import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { useAuth } from './AuthContext'
import {
  getNotificationsForUser,
  getUnreadCount,
  markAllReadForUser,
  markNotificationRead,
  NOTIFY_EVENT,
} from '../services/notificationService'

const NotificationContext = createContext(null)

export function NotificationProvider({ children }) {
  const { user } = useAuth()
  const [items, setItems] = useState([])
  const [unread, setUnread] = useState(0)

  const refresh = useCallback(() => {
    if (!user?.id) {
      setItems([])
      setUnread(0)
      return
    }
    setItems(getNotificationsForUser(user.id))
    setUnread(getUnreadCount(user.id))
  }, [user?.id])

  useEffect(() => {
    refresh()
    const handler = () => refresh()
    window.addEventListener(NOTIFY_EVENT, handler)
    return () => window.removeEventListener(NOTIFY_EVENT, handler)
  }, [refresh])

  const markRead = useCallback(
    (id) => {
      markNotificationRead(id)
      refresh()
    },
    [refresh],
  )

  const markAllRead = useCallback(() => {
    if (!user?.id) return
    markAllReadForUser(user.id)
    refresh()
  }, [user?.id, refresh])

  const value = useMemo(
    () => ({ notifications: items, unreadCount: unread, markRead, markAllRead, refresh }),
    [items, unread, markRead, markAllRead, refresh],
  )

  return <NotificationContext.Provider value={value}>{children}</NotificationContext.Provider>
}

export function useNotifications() {
  const ctx = useContext(NotificationContext)
  if (!ctx) throw new Error('useNotifications must be used within NotificationProvider')
  return ctx
}