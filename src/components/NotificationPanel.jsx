import { useNotifications } from '../context/NotificationContext'

export default function NotificationPanel() {
  const { notifications, unreadCount, markRead, markAllRead } = useNotifications()

  return (
    <section className="panel notifications-panel">
      <div className="notifications-header">
        <h2>Notifications</h2>
        {unreadCount > 0 && (
          <button type="button" className="btn btn-ghost btn-sm" onClick={markAllRead}>
            Mark all read ({unreadCount})
          </button>
        )}
      </div>

      {notifications.length === 0 ? (
        <p className="muted">No notifications yet.</p>
      ) : (
        <ul className="notification-list">
          {notifications.map((n) => (
            <li key={n.id} className={n.read ? 'notification-item read' : 'notification-item'}>
              <div>
                <strong>{n.title}</strong>
                <p>{n.message}</p>
                <time className="muted">
                  {new Date(n.createdAt).toLocaleString('en-IN', {
                    dateStyle: 'medium',
                    timeStyle: 'short',
                  })}
                </time>
              </div>
              {!n.read && (
                <button type="button" className="btn btn-ghost btn-sm" onClick={() => markRead(n.id)}>
                  Mark read
                </button>
              )}
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}