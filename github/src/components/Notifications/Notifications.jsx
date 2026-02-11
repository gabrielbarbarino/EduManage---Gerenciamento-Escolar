import { FiBell } from 'react-icons/fi'
import NotificationItem from '../NotificationItem/NotificationItem'

/**
 * Notifications Component
 * Componente de lista de notificações
 */
function Notifications({ notifications }) {
  const unreadCount = notifications.filter(n => n.unread).length

  return (
    <aside className="notifications-card">
      <div className="notifications-header">
        <h3>
          <FiBell />
          Notificações
        </h3>
        <span className="notification-badge">{unreadCount}</span>
      </div>
      <div className="notifications-list">
        {notifications.map(notification => (
          <NotificationItem 
            key={notification.id} 
            notification={notification} 
          />
        ))}
      </div>
    </aside>
  )
}

export default Notifications
