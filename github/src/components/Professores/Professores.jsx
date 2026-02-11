import { useState } from 'react'
import { FiPlus, FiEdit2, FiTrash2, FiX, FiMail, FiPhone, FiUser, FiBook, FiSearch, FiFilter } from 'react-icons/fi'
import './Professores.css'

/**
 * Professores Component
 * Componente de gerenciamento de professores
 */
function Professores() {
  const [showModal, setShowModal] = useState(false)
  const [editingProfessor, setEditingProfessor] = useState(null)
  const [searchTerm, setSearchTerm] = useState('')
  const [filterMateria, setFilterMateria] = useState('todos')
  const [formData, setFormData] = useState({
    nome: '',
    email: '',
    telefone: '',
    materia: '',
    formacao: '',
    status: 'ativo'
  })

  // Dados de exemplo
  const [professores, setProfessores] = useState([
    { id: 1, nome: 'Roberto Silva Santos', email: 'roberto@escola.com', telefone: '(11) 99999-0001', materia: 'Matemática', formacao: 'Licenciatura em Matemática', status: 'ativo', turmas: ['3º Ano A', '2º Ano B'] },
    { id: 2, nome: 'Maria Helena Costa', email: 'maria@escola.com', telefone: '(11) 99999-0002', materia: 'Português', formacao: 'Licenciatura em Letras', status: 'ativo', turmas: ['3º Ano A', '1º Ano A'] },
    { id: 3, nome: 'Carlos Eduardo Oliveira', email: 'carlos@escola.com', telefone: '(11) 99999-0003', materia: 'Ciências', formacao: 'Licenciatura em Biologia', status: 'ativo', turmas: ['2º Ano B', '1º Ano A'] },
    { id: 4, nome: 'Ana Paula Ferreira', email: 'ana@escola.com', telefone: '(11) 99999-0004', materia: 'História', formacao: 'Licenciatura em História', status: 'ativo', turmas: ['3º Ano A', '2º Ano B'] },
    { id: 5, nome: 'Paulo Mendes Ribeiro', email: 'paulo@escola.com', telefone: '(11) 99999-0005', materia: 'Geografia', formacao: 'Licenciatura em Geografia', status: 'licenca', turmas: ['1º Ano A'] },
    { id: 6, nome: ' Juliana Almeida Souza', email: 'juliana@escola.com', telefone: '(11) 99999-0006', materia: 'Inglês', formacao: 'Licenciatura em Inglês', status: 'ativo', turmas: ['3º Ano A', '2º Ano B', '1º Ano A'] }
  ])

  // Matérias disponíveis
  const materias = ['Matemática', 'Português', 'Ciências', 'História', 'Geografia', 'Inglês', 'Artes', 'Literatura', 'Educação Física']

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    
    if (editingProfessor) {
      setProfessores(prev => prev.map(p => 
        p.id === editingProfessor.id 
          ? { ...formData, id: editingProfessor.id, turmas: editingProfessor.turmas }
          : p
      ))
    } else {
      const newProfessor = {
        id: Date.now(),
        ...formData,
        turmas: []
      }
      setProfessores(prev => [...prev, newProfessor])
    }
    
    closeModal()
  }

  const handleEdit = (professor) => {
    setEditingProfessor(professor)
    setFormData({
      nome: professor.nome,
      email: professor.email,
      telefone: professor.telefone,
      materia: professor.materia,
      formacao: professor.formacao,
      status: professor.status
    })
    setShowModal(true)
  }

  const handleDelete = (id) => {
    if (window.confirm('Tem certeza que deseja excluir este professor?')) {
      setProfessores(prev => prev.filter(p => p.id !== id))
    }
  }

  const closeModal = () => {
    setShowModal(false)
    setEditingProfessor(null)
    setFormData({ nome: '', email: '', telefone: '', materia: '', formacao: '', status: 'ativo' })
  }

  const getStatusClass = (status) => {
    switch(status) {
      case 'ativo': return 'status-ativo'
      case 'licenca': return 'status-licenca'
      case 'inativo': return 'status-inativo'
      default: return ''
    }
  }

  // Filtrar professores
  const filteredProfessores = professores.filter(p => {
    const matchesSearch = p.nome.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         p.email.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesMateria = filterMateria === 'todos' || p.materia === filterMateria
    return matchesSearch && matchesMateria
  })

  // Estatísticas
  const stats = {
    total: professores.length,
    ativos: professores.filter(p => p.status === 'ativo').length,
    emLicenca: professores.filter(p => p.status === 'licenca').length
  }

  return (
    <div className="professores-container">
      {/* Header */}
      <div className="professores-header">
        <div className="header-title">
          <h1>Professores</h1>
          <p>Gerenciamento do corpo docente</p>
        </div>
        <div className="header-stats">
          <div className="header-stat">
            <FiUser />
            <span>{stats.total} Total</span>
          </div>
          <div className="header-stat">
            <FiBook />
            <span>{stats.ativos} Ativos</span>
          </div>
          <div className="header-stat licenca">
            <FiUser />
            <span>{stats.emLicenca} Licença</span>
          </div>
        </div>
      </div>

      {/* Filtros */}
      <div className="professores-filters">
        <div className="search-box">
          <FiSearch />
          <input
            type="text"
            placeholder="Buscar professor..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        
        <div className="filter-group">
          <FiFilter />
          <select 
            value={filterMateria} 
            onChange={(e) => setFilterMateria(e.target.value)}
          >
            <option value="todos">Todas as Matérias</option>
            {materias.map(m => (
              <option key={m} value={m}>{m}</option>
            ))}
          </select>
        </div>

        <button className="btn-novo-professor" onClick={() => setShowModal(true)}>
          <FiPlus />
          Novo Professor
        </button>
      </div>

      {/* Lista de Professores */}
      <div className="professores-list">
        <table className="professores-table">
          <thead>
            <tr>
              <th>Professor</th>
              <th>Matéria</th>
              <th>Contato</th>
              <th>Formação</th>
              <th>Turmas</th>
              <th>Status</th>
              <th>Ações</th>
            </tr>
          </thead>
          <tbody>
            {filteredProfessores.map(professor => (
              <tr key={professor.id}>
                <td className="col-professor" data-label="Professor">
                  <div className="professor-avatar">
                    {professor.nome.charAt(0)}
                  </div>
                  <div className="professor-info">
                    <span className="professor-nome">{professor.nome}</span>
                  </div>
                </td>
                <td data-label="Matéria">
                  <span className="materia-badge">{professor.materia}</span>
                </td>
                <td className="col-contato" data-label="Contato">
                  <div className="contato-item">
                    <FiMail />
                    <span>{professor.email}</span>
                  </div>
                  <div className="contato-item">
                    <FiPhone />
                    <span>{professor.telefone}</span>
                  </div>
                </td>
                <td className="col-formacao" data-label="Formação">{professor.formacao}</td>
                <td className="col-turmas" data-label="Turmas">
                  {professor.turmas.map((turma, i) => (
                    <span key={i} className="turma-badge-small">{turma}</span>
                  ))}
                </td>
                <td data-label="Status">
                  <span className={`status-badge ${getStatusClass(professor.status)}`}>
                    {professor.status === 'ativo' ? 'Ativo' : professor.status === 'licenca' ? 'Licença' : 'Inativo'}
                  </span>
                </td>
                <td className="col-acoes" data-label="Ações">
                  <button 
                    className="btn-editar"
                    onClick={() => handleEdit(professor)}
                  >
                    <FiEdit2 />
                  </button>
                  <button 
                    className="btn-excluir"
                    onClick={() => handleDelete(professor.id)}
                  >
                    <FiTrash2 />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {filteredProfessores.length === 0 && (
          <div className="no-results">
            <FiUser />
            <p>Nenhum professor encontrado</p>
          </div>
        )}
      </div>

      {/* Modal de Cadastro/Edição */}
      {showModal && (
        <div className="modal-overlay" onClick={closeModal}>
          <div className="modal-content" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <h3>{editingProfessor ? 'Editar Professor' : 'Novo Professor'}</h3>
              <button className="btn-fechar" onClick={closeModal}>
                <FiX />
              </button>
            </div>
            
            <form onSubmit={handleSubmit} className="professor-form">
              <div className="form-group">
                <label htmlFor="nome">Nome Completo</label>
                <input
                  type="text"
                  id="nome"
                  name="nome"
                  value={formData.nome}
                  onChange={handleInputChange}
                  placeholder="Nome do professor"
                  required
                />
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="email">Email</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="email@exemplo.com"
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="telefone">Telefone</label>
                  <input
                    type="tel"
                    id="telefone"
                    name="telefone"
                    value={formData.telefone}
                    onChange={handleInputChange}
                    placeholder="(00) 00000-0000"
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="materia">Matéria</label>
                  <select
                    id="materia"
                    name="materia"
                    value={formData.materia}
                    onChange={handleInputChange}
                    required
                  >
                    <option value="">Selecione...</option>
                    {materias.map(m => (
                      <option key={m} value={m}>{m}</option>
                    ))}
                  </select>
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
                    <option value="licenca">Licença</option>
                    <option value="inativo">Inativo</option>
                  </select>
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="formacao">Formação Acadêmica</label>
                <input
                  type="text"
                  id="formacao"
                  name="formacao"
                  value={formData.formacao}
                  onChange={handleInputChange}
                  placeholder="Ex: Licenciatura em..."
                />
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

export default Professores
