const KEY = 'dds_notifications'
export const NOTIFY_EVENT = 'dds-notify'

function loadAll() {
  try {
    const raw = localStorage.getItem(KEY)
    return raw ? JSON.parse(raw) : []
  } catch {
    return []
  }
}

function saveAll(list) {
  localStorage.setItem(KEY, JSON.stringify(list))
  window.dispatchEvent(new Event(NOTIFY_EVENT))
}

export function getNotificationsForUser(userId) {
  return loadAll()
    .filter((n) => n.userId === userId)
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
}

export function getUnreadCount(userId) {
  return getNotificationsForUser(userId).filter((n) => !n.read).length
}

export function pushNotification({ userId, title, message, pledgeId }) {
  const entry = {
    id: `n${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    userId,
    title,
    message,
    pledgeId: pledgeId || null,
    read: false,
    createdAt: new Date().toISOString(),
  }
  saveAll([entry, ...loadAll()])
  return entry
}

export function markNotificationRead(id) {
  const next = loadAll().map((n) => (n.id === id ? { ...n, read: true } : n))
  saveAll(next)
}

export function markAllReadForUser(userId) {
  const next = loadAll().map((n) => (n.userId === userId ? { ...n, read: true } : n))
  saveAll(next)
}