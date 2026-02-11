/**
 * QuickStats Component
 * Componente de estatísticas rápidas do dashboard
 */
function QuickStats({ stats }) {
  return (
    <div className="quick-stats">
      {stats.map((stat, index) => (
        <div key={index} className="stat-card">
          <div className={`stat-icon ${stat.color}`}>
            {stat.icon}
          </div>
          <div className="stat-info">
            <h4>{stat.value}</h4>
            <p>{stat.label}</p>
          </div>
        </div>
      ))}
    </div>
  )
}

export default QuickStats
