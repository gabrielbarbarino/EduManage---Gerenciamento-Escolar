import { useState, useMemo } from 'react'
import { FiSearch, FiFilter, FiUser, FiAlertTriangle, FiTrendingUp, FiCalendar, FiClock, FiEdit2, FiEye } from 'react-icons/fi'
import AlunoDetalhe from '../AlunoDetalhe/AlunoDetalhe'
import './Alunos.css'

/**
 * Alunos Component
 * Componente de visão geral de todos os alunos da escola
 */
function Alunos() {
  const [searchTerm, setSearchTerm] = useState('')
  const [filterStatus, setFilterStatus] = useState('todos')
  const [filterTurma, setFilterTurma] = useState('todos')
  const [selectedAluno, setSelectedAluno] = useState(null)
  const [sortBy, setSortBy] = useState('nome')

  // Dados de exemplo - futuramente virão do backend
  const turmas = [
    { id: 1, nome: '3º Ano A', serie: '3º Ano', turno: 'Manhã', sala: 'Sala 1' },
    { id: 2, nome: '2º Ano B', serie: '2º Ano', turno: 'Tarde', sala: 'Sala 3' },
    { id: 3, nome: '1º Ano A', serie: '1º Ano', turno: 'Manhã', sala: 'Sala 2' }
  ]

  const todosAlunos = [
    // 3º Ano A
    { id: 1, nome: 'João Silva Santos', turma: turmas[0], responsavel: 'Maria Silva', media: 8.5, frequencia: 95, status: 'ativo' },
    { id: 2, nome: 'Ana Beatriz Oliveira', turma: turmas[0], responsavel: 'Carlos Oliveira', media: 7.2, frequencia: 88, status: 'ativo' },
    { id: 3, nome: 'Pedro Henrique Souza', turma: turmas[0], responsavel: 'Ana Souza', media: 9.0, frequencia: 100, status: 'ativo' },
    { id: 4, nome: 'Marina Costa Lima', turma: turmas[0], responsavel: 'Roberto Lima', media: 6.5, frequencia: 72, status: 'alerta' },
    { id: 5, nome: 'Lucas Martins Costa', turma: turmas[0], responsavel: 'Fernanda Costa', media: 8.8, frequencia: 92, status: 'ativo' },
    // 2º Ano B
    { id: 6, nome: 'Sofia Ferreira Almeida', turma: turmas[1], responsavel: 'Roberto Almeida', media: 9.2, frequencia: 98, status: 'ativo' },
    { id: 7, nome: 'Gabriel Rodrigues Silva', turma: turmas[1], responsavel: 'Cláudia Silva', media: 5.8, frequencia: 65, status: 'alerta' },
    { id: 8, nome: 'Isabella Mendes Pereira', turma: turmas[1], responsavel: 'Marcos Pereira', media: 7.8, frequencia: 90, status: 'ativo' },
    // 1º Ano A
    { id: 9, nome: 'Miguel Santos Ribeiro', turma: turmas[2], responsavel: 'Juliana Ribeiro', media: 8.0, frequencia: 94, status: 'ativo' },
    { id: 10, nome: 'Helena Cristina Lima', turma: turmas[2], responsavel: 'André Lima', media: 6.2, frequencia: 78, status: 'alerta' },
    { id: 11, nome: 'Rafael Oliveira Costa', turma: turmas[2], responsavel: 'Patrícia Costa', media: 8.9, frequencia: 96, status: 'ativo' },
    { id: 12, nome: ' Valentina Souza Carvalho', turma: turmas[2], responsavel: 'Ricardo Carvalho', media: 7.5, frequencia: 85, status: 'ativo' }
  ]

  // Observações gerais dos alunos
  const observacoesGerais = [
    { id: 1, tipo: 'alerta', titulo: 'Alunos em risco', descricao: '3 alunos com frequência abaixo de 75%', data: '10/02/2025' },
    { id: 2, tipo: 'info', titulo: 'Aprovação em massa', descricao: '85% dos alunos com média acima de 7.0', data: '09/02/2025' },
    { id: 3, tipo: 'sucesso', titulo: 'Melhoria geral', descrição: 'Média da escola aumentou 0.5 pontos comparado ao último bimestre', data: '08/02/2025' }
  ]

  // Estatísticas gerais
  const stats = useMemo(() => {
    return {
      total: todosAlunos.length,
      mediaGeral: (todosAlunos.reduce((acc, a) => acc + a.media, 0) / todosAlunos.length).toFixed(1),
      frequenciaMedia: Math.round(todosAlunos.reduce((acc, a) => acc + a.frequencia, 0) / todosAlunos.length),
      alertas: todosAlunos.filter(a => a.status === 'alerta').length,
      ativos: todosAlunos.filter(a => a.status === 'ativo').length
    }
  }, [])

  // Filtrar e ordenar alunos
  const filteredAlunos = useMemo(() => {
    let result = todosAlunos.filter(aluno => {
      const matchesSearch = aluno.nome.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           aluno.responsavel.toLowerCase().includes(searchTerm.toLowerCase())
      const matchesStatus = filterStatus === 'todos' || aluno.status === filterStatus
      const matchesTurma = filterTurma === 'todos' || aluno.turma.id === parseInt(filterTurma)
      return matchesSearch && matchesStatus && matchesTurma
    })

    // Ordenar
    result.sort((a, b) => {
      switch (sortBy) {
        case 'media':
          return b.media - a.media
        case 'frequencia':
          return b.frequencia - a.frequencia
        case 'turma':
          return a.turma.nome.localeCompare(b.turma.nome)
        default:
          return a.nome.localeCompare(b.nome)
      }
    })

    return result
  }, [searchTerm, filterStatus, filterTurma, sortBy])

  // Se há um aluno selecionado, mostrar detalhes
  if (selectedAluno) {
    return (
      <AlunoDetalhe 
        aluno={selectedAluno} 
        turma={selectedAluno.turma}
        onVoltar={() => setSelectedAluno(null)}
        onSalvar={(alunoAtualizado) => {
          // Atualizar na lista local
          console.log('Aluno atualizado:', alunoAtualizado)
          setSelectedAluno(null)
        }}
      />
    )
  }

  return (
    <div className="alunos-container">
      {/* Header */}
      <div className="alunos-header">
        <div className="header-title">
          <h1>Alunos</h1>
          <p>Visão geral de todos os alunos da escola</p>
        </div>
        <div className="header-stats">
          <div className="header-stat">
            <FiUser />
            <span>{stats.total} Alunos</span>
          </div>
          <div className="header-stat">
            <FiTrendingUp />
            <span>Média: {stats.mediaGeral}</span>
          </div>
          <div className="header-stat">
            <FiClock />
            <span>Frequência: {stats.frequenciaMedia}%</span>
          </div>
          <div className="header-stat alerta">
            <FiAlertTriangle />
            <span>{stats.alertas} Alertas</span>
          </div>
        </div>
      </div>

      {/* Observações Gerais */}
      <div className="observacoes-gerais">
        <h3>Observações Gerais</h3>
        <div className="observacoes-grid">
          {observacoesGerais.map(obs => (
            <div key={obs.id} className={`observacao-card ${obs.tipo}`}>
              <div className="observacao-header">
                {obs.tipo === 'alerta' && <FiAlertTriangle className="obs-icon alerta" />}
                {obs.tipo === 'info' && <FiCalendar className="obs-icon info" />}
                {obs.tipo === 'sucesso' && <FiTrendingUp className="obs-icon sucesso" />}
                <span className="obs-data">{obs.data}</span>
              </div>
              <h4>{obs.titulo}</h4>
              <p>{obs.descricao || obs.descrição}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Filtros */}
      <div className="alunos-filters">
        <div className="search-box">
          <FiSearch />
          <input
            type="text"
            placeholder="Buscar aluno ou responsável..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        
        <div className="filter-group">
          <FiFilter />
          <select 
            value={filterStatus} 
            onChange={(e) => setFilterStatus(e.target.value)}
          >
            <option value="todos">Todos os Status</option>
            <option value="ativo">Ativo</option>
            <option value="alerta">Alerta</option>
            <option value="inativo">Inativo</option>
          </select>
        </div>

        <div className="filter-group">
          <FiFilter />
          <select 
            value={filterTurma} 
            onChange={(e) => setFilterTurma(e.target.value)}
          >
            <option value="todos">Todas as Turmas</option>
            {turmas.map(turma => (
              <option key={turma.id} value={turma.id}>{turma.nome}</option>
            ))}
          </select>
        </div>

        <div className="filter-group">
          <FiFilter />
          <select 
            value={sortBy} 
            onChange={(e) => setSortBy(e.target.value)}
          >
            <option value="nome">Ordenar por Nome</option>
            <option value="media">Ordenar por Média</option>
            <option value="frequencia">Ordenar por Frequência</option>
            <option value="turma">Ordenar por Turma</option>
          </select>
        </div>
      </div>

      {/* Lista de Alunos */}
      <div className="alunos-list">
        <div className="list-header">
          <span className="col-aluno">Aluno</span>
          <span className="col-turma">Turma</span>
          <span className="col-responsavel">Responsável</span>
          <span className="col-media">Média</span>
          <span className="col-frequencia">Frequência</span>
          <span className="col-status">Status</span>
          <span className="col-acoes">Ações</span>
        </div>
        
        <div className="list-body">
          {filteredAlunos.map(aluno => (
            <div key={aluno.id} className="aluno-row">
              <div 
                className="col-aluno clickable"
                data-label="Aluno"
                onClick={() => setSelectedAluno(aluno)}
                title="Clique para ver detalhes"
              >
                <div className="aluno-avatar">{aluno.nome.charAt(0)}</div>
                <span className="aluno-nome">{aluno.nome}</span>
              </div>
              
              <div className="col-turma" data-label="Turma">
                <span className="turma-badge">{aluno.turma.nome}</span>
              </div>
              
              <div className="col-responsavel" data-label="Responsável">
                <span>{aluno.responsavel}</span>
              </div>
              
              <div className="col-media" data-label="Média">
                <span className={aluno.media >= 7 ? 'media-aprovado' : 'media-reprovado'}>
                  {aluno.media.toFixed(1)}
                </span>
              </div>
              
              <div className="col-frequencia" data-label="Frequência">
                <div className="frequencia-wrapper">
                  <div className="frequencia-bar">
                    <div 
                      className={`frequencia-fill ${aluno.frequencia < 75 ? 'critico' : ''}`}
                      style={{ width: `${aluno.frequencia}%` }}
                    />
                  </div>
                  <span className={aluno.frequencia < 75 ? 'critico' : ''}>{aluno.frequencia}%</span>
                </div>
              </div>
              
              <div className="col-status" data-label="Status">
                <span className={`status-badge ${aluno.status}`}>
                  {aluno.status === 'ativo' ? 'Ativo' : aluno.status === 'alerta' ? 'Alerta' : 'Inativo'}
                </span>
              </div>
              
              <div className="col-acoes" data-label="Ações">
                <button 
                  className="btn-ver"
                  onClick={() => setSelectedAluno(aluno)}
                  title="Ver detalhes"
                >
                  <FiEye />
                </button>
                <button 
                  className="btn-editar"
                  title="Editar"
                >
                  <FiEdit2 />
                </button>
              </div>
            </div>
          ))}
        </div>

        {filteredAlunos.length === 0 && (
          <div className="no-results">
            <FiUser />
            <p>Nenhum aluno encontrado</p>
          </div>
        )}
      </div>
    </div>
  )
}

export default Alunos
