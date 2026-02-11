import { useState } from 'react'
import { 
  FiBookOpen, 
  FiUsers, 
  FiUser, 
  FiUserCheck,
  FiMenu,
  FiBell,
  FiUserPlus
} from 'react-icons/fi'
import Sidebar from '../Sidebar/Sidebar'
import Header from '../Header/Header'
import QuickStats from '../QuickStats/QuickStats'
import CalendarSection from '../CalendarSection/CalendarSection'
import Notifications from '../Notifications/Notifications'
import Turmas from '../Turmas/Turmas'
import AlunosTurma from '../AlunosTurma/AlunosTurma'
import Alunos from '../Alunos/Alunos'
import Professores from '../Professores/Professores'
import Responsaveis from '../Responsaveis/Responsaveis'
import './Dashboard.css'

/**
 * Dashboard Component
 * Componente principal do dashboard do sistema escolar
 */
function Dashboard() {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [activeItem, setActiveItem] = useState('dashboard')
  const [selectedTurma, setSelectedTurma] = useState(null)

  const notifications = [
    {
      id: 1,
      type: 'info',
      title: 'Nova matrícula',
      text: 'João Silva foi matriculado na turma 3º Ano A',
      time: '5 minutos atrás',
      unread: true
    },
    {
      id: 2,
      type: 'warning',
      title: 'Avaliação pendente',
      text: 'A avaliação de Matemática do 2º Ano está pendente de correção',
      time: '1 hora atrás',
      unread: true
    },
    {
      id: 3,
      type: 'success',
      title: 'Nota lançada',
      text: 'As notas da avaliação de Ciências foram lançadas com sucesso',
      time: '2 horas atrás',
      unread: false
    },
    {
      id: 4,
      type: 'error',
      title: 'Pagamento atrasado',
      text: '3 mensalidades estão em atraso. Verificar responsáveis.',
      time: '3 horas atrás',
      unread: true
    }
  ]

  const menuItems = [
    { id: 'dashboard', icon: <FiBookOpen />, label: 'Dashboard' },
    { id: 'turmas', icon: <FiUsers />, label: 'Turmas' },
    { id: 'professores', icon: <FiUserCheck />, label: 'Professores' },
    { id: 'alunos', icon: <FiUser />, label: 'Alunos' },
    { id: 'responsaveis', icon: <FiUserPlus />, label: 'Responsáveis' }
  ]

  const stats = [
    { icon: <FiUser />, label: 'Alunos', value: '1.248', color: 'students' },
    { icon: <FiUserCheck />, label: 'Professores', value: '86', color: 'teachers' },
    { icon: <FiUsers />, label: 'Turmas', value: '42', color: 'classes' },
    { icon: <FiUserPlus />, label: 'Responsáveis', value: '1.156', color: 'parents' }
  ]

  const unreadCount = notifications.filter(n => n.unread).length

  const handleSelectTurma = (turma) => {
    setSelectedTurma(turma)
    setActiveItem('alunos-turma')
  }

  const handleVoltarTurmas = () => {
    setSelectedTurma(null)
    setActiveItem('turmas')
  }

  const handleItemClick = (item) => {
    setActiveItem(item)
    setSelectedTurma(null)
    setSidebarOpen(false)
  }

  const closeSidebar = () => {
    setSidebarOpen(false)
  }

  // Renderiza o conteúdo baseado no item ativo
  const renderContent = () => {
    switch (activeItem) {
      case 'professores':
        return <Professores />
      case 'responsaveis':
        return <Responsaveis />
      case 'alunos':
        return <Alunos />
      case 'alunos-turma':
        return <AlunosTurma turma={selectedTurma} onVoltar={handleVoltarTurmas} />
      case 'turmas':
        return <Turmas onSelectTurma={handleSelectTurma} />
      case 'dashboard':
      default:
        return (
          <div className="content-area">
            <div className="left-content">
              <QuickStats stats={stats} />
              <CalendarSection />
            </div>
            <Notifications notifications={notifications} />
          </div>
        )
    }
  }

  return (
    <div className="dashboard-container">
      <Sidebar 
        menuItems={menuItems}
        activeItem={activeItem === 'alunos-turma' ? 'turmas' : activeItem}
        onItemClick={handleItemClick}
        sidebarOpen={sidebarOpen}
      />

      {sidebarOpen && <div className="sidebar-overlay" onClick={closeSidebar} />}

      <main className="main-content">
        <Header 
          unreadCount={unreadCount}
          onMenuToggle={() => setSidebarOpen(!sidebarOpen)}
        />

        {renderContent()}
      </main>
    </div>
  )
}

export default Dashboard
