import { FiBookOpen } from 'react-icons/fi'

/**
 * Sidebar Component
 * Componente da barra lateral de navegação do sistema
 */
function Sidebar({ menuItems, activeItem, onItemClick, sidebarOpen }) {
  return (
    <aside className={`sidebar ${sidebarOpen ? 'open' : ''}`}>
      <div className="sidebar-logo">
        <FiBookOpen />
        <h1>EduManage</h1>
      </div>
      <ul className="sidebar-menu">
        {menuItems.map(item => (
          <li key={item.id}>
            <a 
              href="#" 
              className={activeItem === item.id ? 'active' : ''}
              onClick={() => onItemClick(item.id)}
            >
              {item.icon}
              <span>{item.label}</span>
            </a>
          </li>
        ))}
      </ul>
    </aside>
  )
}

export default Sidebar
