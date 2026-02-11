import { FiMessageSquare, FiAlertCircle, FiCheckCircle, FiClock } from 'react-icons/fi'

/**
 * NotificationItem Component
 * Componente individual de notificação
 */
function NotificationItem({ notification }) {
  const getNotificationIcon = (type) => {
    switch(type) {
      case 'info': return <FiMessageSquare />
      case 'warning': return <FiAlertCircle />
      case 'success': return <FiCheckCircle />
      case 'error': return <FiAlertCircle />
      default: return <FiMessageSquare />
    }
  }

  return (
    <div 
      className={`notification-item ${notification.unread ? 'unread' : ''}`}
    >
      <div className={`notification-icon ${notification.type}`}>
        {getNotificationIcon(notification.type)}
      </div>
      <div className="notification-content">
        <div className="notification-title">{notification.title}</div>
        <div className="notification-text">{notification.text}</div>
        <div className="notification-time">
          <FiClock style={{ marginRight: '4px' }} />
          {notification.time}
        </div>
      </div>
    </div>
  )
}

export default NotificationItem
