import { FiBookOpen, FiMenu, FiBell } from 'react-icons/fi'

/**
 * Header Component
 * Componente do cabeçalho do sistema
 */
function Header({ unreadCount, onMenuToggle }) {
  return (
    <header className="header">
      <div className="header-left">
        <button 
          className="menu-toggle"
          onClick={onMenuToggle}
        >
          <FiMenu />
        </button>
        <div className="system-title">
          <FiBookOpen />
          <h2>Sistema Escolar</h2>
        </div>
      </div>
      <div className="header-right">
        <div className="notification-bell">
          <FiBell />
          <span className="badge">{unreadCount}</span>
        </div>
        <div className="user-info">
          <div className="user-avatar">AD</div>
          <div className="user-details">
            <span className="user-name">Admin do Sistema</span>
            <span className="user-role">Administrador</span>
          </div>
        </div>
      </div>
    </header>
  )
}

export default Header
