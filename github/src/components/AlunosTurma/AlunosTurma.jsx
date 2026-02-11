import { useState } from 'react'
import { FiPlus, FiEdit2, FiTrash2, FiX, FiArrowLeft, FiUser, FiCalendar, FiClock, FiAlertTriangle } from 'react-icons/fi'
import AlunoDetalhe from '../AlunoDetalhe/AlunoDetalhe'
import './AlunosTurma.css'

/**
 * AlunosTurma Component
 * Componente de visualização e gerenciamento de alunos de uma turma
 */
function AlunosTurma({ turma, onVoltar }) {
  const [showModal, setShowModal] = useState(false)
  const [editingAluno, setEditingAluno] = useState(null)
  const [showComments, setShowComments] = useState(null)
  const [selectedAluno, setSelectedAluno] = useState(null)
  const [formData, setFormData] = useState({
    nome: '',
    responsavel: '',
    emailResponsavel: '',
    telefoneResponsavel: '',
    status: 'ativo'
  })

  // Dados de exemplo - futuramente virão do backend
  const [alunos, setAlunos] = useState([
    { id: 1, nome: 'João Silva Santos', responsavel: 'Maria Silva', media: 8.5, frequencia: 95, status: 'ativo', comentarios: 'Aluno dedicado, sempre participa das aulas.' },
    { id: 2, nome: 'Ana Beatriz Oliveira', responsavel: 'Carlos Oliveira', media: 7.2, frequencia: 88, status: 'ativo', comentarios: 'Precisa melhorar na entrega de atividades.' },
    { id: 3, nome: 'Pedro Henrique Souza', responsavel: 'Ana Souza', media: 9.0, frequencia: 100, status: 'ativo', comentarios: 'Excelente desempenho! Parabéns aos pais.' },
    { id: 4, nome: 'Marina Costa Lima', responsavel: 'Roberto Lima', media: 6.5, frequencia: 72, status: 'alerta', comentarios: 'Faltas frequentes. Entrar em contato com responsáveis.' },
    { id: 5, nome: 'Lucas Martins Costa', responsavel: 'Fernanda Costa', media: 8.8, frequencia: 92, status: 'ativo', comentarios: '' }
  ])

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    
    if (editingAluno) {
      setAlunos(prev => prev.map(a => 
        a.id === editingAluno.id 
          ? { ...formData, id: editingAluno.id, media: editingAluno.media, frequencia: editingAluno.frequencia }
          : a
      ))
    } else {
      const newAluno = {
        id: Date.now(),
        ...formData,
        media: 0,
        frequencia: 100,
        comentarios: ''
      }
      setAlunos(prev => [...prev, newAluno])
    }
    
    closeModal()
  }

  const handleEdit = (aluno) => {
    setEditingAluno(aluno)
    setFormData({
      nome: aluno.nome,
      responsavel: aluno.responsavel,
      emailResponsavel: '',
      telefoneResponsavel: '',
      status: aluno.status
    })
    setShowModal(true)
  }

  const handleDelete = (id) => {
    if (window.confirm('Tem certeza que deseja excluir este aluno?')) {
      setAlunos(prev => prev.filter(a => a.id !== id))
    }
  }

  const handleVerAluno = (aluno) => {
    setSelectedAluno(aluno)
  }

  const handleVoltarAlunos = () => {
    setSelectedAluno(null)
  }

  const handleSalvarAluno = (alunoAtualizado) => {
    setAlunos(prev => prev.map(a => 
      a.id === alunoAtualizado.id ? alunoAtualizado : a
    ))
    setSelectedAluno(alunoAtualizado)
  }

  const closeModal = () => {
    setShowModal(false)
    setEditingAluno(null)
    setFormData({ nome: '', responsavel: '', emailResponsavel: '', telefoneResponsavel: '', status: 'ativo' })
  }

  const getStatusClass = (status) => {
    switch(status) {
      case 'ativo': return 'status-ativo'
      case 'alerta': return 'status-alerta'
      case 'inativo': return 'status-inativo'
      default: return ''
    }
  }

  const getStatusLabel = (status) => {
    switch(status) {
      case 'ativo': return 'Ativo'
      case 'alerta': return 'Alerta'
      case 'inativo': return 'Inativo'
      default: return status
    }
  }

  // Calcular média da turma
  const mediaTurma = alunos.length > 0 
    ? (alunos.reduce((acc, a) => acc + a.media, 0) / alunos.length).toFixed(1)
    : 0

  // Calcular frequência média
  const frequenciaMedia = alunos.length > 0
    ? Math.round(alunos.reduce((acc, a) => acc + a.frequencia, 0) / alunos.length)
    : 0

  // Se há um aluno selecionado, mostrar detalhes
  if (selectedAluno) {
    return (
      <AlunoDetalhe 
        aluno={selectedAluno} 
        turma={turma}
        onVoltar={handleVoltarAlunos}
        onSalvar={handleSalvarAluno}
      />
    )
  }

  return (
    <div className="alunos-turma-container">
      {/* Header */}
      <div className="alunos-turma-header">
        <button className="btn-voltar" onClick={onVoltar}>
          <FiArrowLeft />
          Voltar
        </button>
        <div className="turma-info">
          <h2>{turma?.nome || 'Turma'}</h2>
          <p>{turma?.serie} • {turma?.turno} • {turma?.sala}</p>
        </div>
        <button className="btn-novo-aluno" onClick={() => setShowModal(true)}>
          <FiPlus />
          Novo Aluno
        </button>
      </div>

      {/* Cards de estatísticas */}
      <div className="alunos-stats">
        <div className="stat-card-aluno">
          <div className="stat-icon-aluno students">
            <FiUser />
          </div>
          <div className="stat-info-aluno">
            <h4>{alunos.length}</h4>
            <p>Total de Alunos</p>
          </div>
        </div>
        
        <div className="stat-card-aluno">
          <div className="stat-icon-aluno teachers">
            <FiCalendar />
          </div>
          <div className="stat-info-aluno">
            <h4>{mediaTurma}</h4>
            <p>Média Geral</p>
          </div>
        </div>
        
        <div className="stat-card-aluno">
          <div className="stat-icon-aluno classes">
            <FiClock />
          </div>
          <div className="stat-info-aluno">
            <h4>{frequenciaMedia}%</h4>
            <p>Frequência Média</p>
          </div>
        </div>
        
        <div className="stat-card-aluno">
          <div className="stat-icon-aluno parents">
            <FiAlertTriangle />
          </div>
          <div className="stat-info-aluno">
            <h4>{alunos.filter(a => a.status === 'alerta').length}</h4>
            <p>Alunos em Alerta</p>
          </div>
        </div>
      </div>

      {/* Lista de Alunos */}
      <div className="alunos-list">
        <table className="alunos-table">
          <thead>
            <tr>
              <th>Aluno</th>
              <th>Responsável</th>
              <th>Média</th>
              <th>Frequência</th>
              <th>Status</th>
              <th>Ações</th>
            </tr>
          </thead>
          <tbody>
            {alunos.map(aluno => (
              <tr key={aluno.id}>
                <td 
                  className="aluno-nome clickable"
                  data-label="Aluno"
                  onClick={() => handleVerAluno(aluno)}
                  title="Clique para ver detalhes"
                >
                  <div className="aluno-avatar">
                    {aluno.nome.charAt(0)}
                  </div>
                  <span>{aluno.nome}</span>
                </td>
                <td data-label="Responsável">{aluno.responsavel}</td>
                <td className="aluno-media" data-label="Média">
                  <span className={aluno.media >= 7 ? 'media-aprovado' : 'media-reprovado'}>
                    {aluno.media.toFixed(1)}
                  </span>
                </td>
                <td className="aluno-frequencia" data-label="Frequência">
                  <div className="frequencia-bar">
                    <div 
                      className="frequencia-fill" 
                      style={{ width: `${aluno.frequencia}%` }}
                    ></div>
                  </div>
                  <span>{aluno.frequencia}%</span>
                </td>
                <td data-label="Status">
                  <span className={`badge-status ${getStatusClass(aluno.status)}`}>
                    {getStatusLabel(aluno.status)}
                  </span>
                </td>
                <td className="aluno-acoes" data-label="Ações">
                  <button 
                    className="btn-comentario"
                    onClick={() => setShowComments(showComments === aluno.id ? null : aluno.id)}
                    title="Comentários"
                  >
                    <FiUser />
                  </button>
                  <button 
                    className="btn-editar"
                    onClick={() => handleEdit(aluno)}
                  >
                    <FiEdit2 />
                  </button>
                  <button 
                    className="btn-excluir"
                    onClick={() => handleDelete(aluno.id)}
                  >
                    <FiTrash2 />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {/* Seção de comentários expandida */}
        {showComments && (
          <div className="comentarios-section">
            <div className="comentarios-header">
              <h4>Comentários e Anotações</h4>
              <button className="btn-fechar-comentarios" onClick={() => setShowComments(null)}>
                <FiX />
              </button>
            </div>
            <div className="comentarios-content">
              {alunos.find(a => a.id === showComments)?.comentarios || 'Sem comentários'}
            </div>
          </div>
        )}
      </div>

      {/* Modal de Cadastro/Edição de Aluno */}
      {showModal && (
        <div className="modal-overlay" onClick={closeModal}>
          <div className="modal-content" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <h3>{editingAluno ? 'Editar Aluno' : 'Novo Aluno'}</h3>
              <button className="btn-fechar" onClick={closeModal}>
                <FiX />
              </button>
            </div>
            
            <form onSubmit={handleSubmit} className="aluno-form">
              <div className="form-group">
                <label htmlFor="nome">Nome do Aluno</label>
                <input
                  type="text"
                  id="nome"
                  name="nome"
                  value={formData.nome}
                  onChange={handleInputChange}
                  placeholder="Nome completo do aluno"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="responsavel">Nome do Responsável</label>
                <input
                  type="text"
                  id="responsavel"
                  name="responsavel"
                  value={formData.responsavel}
                  onChange={handleInputChange}
                  placeholder="Nome do responsável"
                  required
                />
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="emailResponsavel">Email do Responsável</label>
                  <input
                    type="email"
                    id="emailResponsavel"
                    name="emailResponsavel"
                    value={formData.emailResponsavel}
                    onChange={handleInputChange}
                    placeholder="email@exemplo.com"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="telefoneResponsavel">Telefone</label>
                  <input
                    type="tel"
                    id="telefoneResponsavel"
                    name="telefoneResponsavel"
                    value={formData.telefoneResponsavel}
                    onChange={handleInputChange}
                    placeholder="(00) 00000-0000"
                  />
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="status">Status</label>
                <select
                  id="status"
                  name="status"
                  value={formData.status}
                  onChange={handleInputChange}
                  required
                >
                  <option value="ativo">Ativo</option>
                  <option value="alerta">Alerta</option>
                  <option value="inativo">Inativo</option>
                </select>
              </div>

              <div className="form-actions">
                <button type="button" className="btn-cancelar" onClick={closeModal}>
                  Cancelar
                </button>
                <button type="submit" className="btn-salvar">
                  Salvar
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}

export default AlunosTurma
