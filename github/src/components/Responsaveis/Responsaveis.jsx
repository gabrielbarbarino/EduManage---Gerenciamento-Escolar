import { useState } from 'react'
import { FiPlus, FiEdit2, FiTrash2, FiX, FiMail, FiPhone, FiUser, FiSearch, FiFilter, FiUserPlus } from 'react-icons/fi'
import './Responsaveis.css'

/**
 * Responsaveis Component
 * Componente de gerenciamento de responsáveis pelos alunos
 */
function Responsaveis() {
  const [showModal, setShowModal] = useState(false)
  const [editingResponsavel, setEditingResponsavel] = useState(null)
  const [searchTerm, setSearchTerm] = useState('')
  const [filterStatus, setFilterStatus] = useState('todos')
  const [formData, setFormData] = useState({
    nome: '',
    email: '',
    telefone: '',
    cpf: '',
    parentesco: '',
    status: 'ativo'
  })

  // Dados de exemplo
  const [responsaveis, setResponsaveis] = useState([
    { id: 1, nome: 'Maria Silva', email: 'maria.silva@email.com', telefone: '(11) 99999-0001', cpf: '123.456.789-00', parentesco: 'Mãe', status: 'ativo', alunos: ['João Silva Santos'] },
    { id: 2, nome: 'Carlos Oliveira', email: 'carlos.oliveira@email.com', telefone: '(11) 99999-0002', cpf: '234.567.890-11', parentesco: 'Pai', status: 'ativo', alunos: ['Ana Beatriz Oliveira'] },
    { id: 3, nome: 'Ana Souza', email: 'ana.souza@email.com', telefone: '(11) 99999-0003', cpf: '345.678.901-22', parentesco: 'Mãe', status: 'ativo', alunos: ['Pedro Henrique Souza'] },
    { id: 4, nome: 'Roberto Lima', email: 'roberto.lima@email.com', telefone: '(11) 99999-0004', cpf: '456.789.012-33', parentesco: 'Pai', status: 'ativo', alunos: ['Marina Costa Lima'] },
    { id: 5, nome: 'Fernanda Costa', email: 'fernanda.costa@email.com', telefone: '(11) 99999-0005', cpf: '567.890.123-44', parentesco: 'Mãe', status: 'ativo', alunos: ['Lucas Martins Costa'] },
    { id: 6, nome: 'Roberto Almeida', email: 'roberto.almeida@email.com', telefone: '(11) 99999-0006', cpf: '678.901.234-55', parentesco: 'Pai', status: 'ativo', alunos: ['Sofia Ferreira Almeida'] },
    { id: 7, nome: 'Cláudia Silva', email: 'claudia.silva@email.com', telefone: '(11) 99999-0007', cpf: '789.012.345-66', parentesco: 'Mãe', status: 'ativo', alunos: ['Gabriel Rodrigues Silva'] },
    { id: 8, nome: 'Marcos Pereira', email: 'marcos.pereira@email.com', telefone: '(11) 99999-0008', cpf: '890.123.456-77', parentesco: 'Pai', status: 'inativo', alunos: ['Isabella Mendes Pereira'] }
  ])

  const parentescos = ['Mãe', 'Pai', 'Avó', 'Avô', 'Tia', 'Tio', 'Irmã', 'Irmão', 'Tutor', 'Outro']

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    
    if (editingResponsavel) {
      setResponsaveis(prev => prev.map(r => 
        r.id === editingResponsavel.id 
          ? { ...formData, id: editingResponsavel.id, alunos: editingResponsavel.alunos }
          : r
      ))
    } else {
      const newResponsavel = {
        id: Date.now(),
        ...formData,
        alunos: []
      }
      setResponsaveis(prev => [...prev, newResponsavel])
    }
    
    closeModal()
  }

  const handleEdit = (responsavel) => {
    setEditingResponsavel(responsavel)
    setFormData({
      nome: responsavel.nome,
      email: responsavel.email,
      telefone: responsavel.telefone,
      cpf: responsavel.cpf,
      parentesco: responsavel.parentesco,
      status: responsavel.status
    })
    setShowModal(true)
  }

  const handleDelete = (id) => {
    if (window.confirm('Tem certeza que deseja excluir este responsável?')) {
      setResponsaveis(prev => prev.filter(r => r.id !== id))
    }
  }

  const closeModal = () => {
    setShowModal(false)
    setEditingResponsavel(null)
    setFormData({ nome: '', email: '', telefone: '', cpf: '', parentesco: '', status: 'ativo' })
  }

  const getStatusClass = (status) => {
    switch(status) {
      case 'ativo': return 'status-ativo'
      case 'inativo': return 'status-inativo'
      default: return ''
    }
  }

  // Filtrar responsáveis
  const filteredResponsaveis = responsaveis.filter(r => {
    const matchesSearch = r.nome.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         r.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         r.alunos.some(a => a.toLowerCase().includes(searchTerm.toLowerCase()))
    const matchesStatus = filterStatus === 'todos' || r.status === filterStatus
    return matchesSearch && matchesStatus
  })

  // Estatísticas
  const stats = {
    total: responsaveis.length,
    ativos: responsaveis.filter(r => r.status === 'ativo').length,
    inativos: responsaveis.filter(r => r.status === 'inativo').length
  }

  return (
    <div className="responsaveis-container">
      {/* Header */}
      <div className="responsaveis-header">
        <div className="header-title">
          <h1>Responsáveis</h1>
          <p>Gerenciamento de responsáveis pelos alunos</p>
        </div>
        <div className="header-stats">
          <div className="header-stat">
            <FiUserPlus />
            <span>{stats.total} Total</span>
          </div>
          <div className="header-stat">
            <FiUser />
            <span>{stats.ativos} Ativos</span>
          </div>
          <div className="header-stat inativo">
            <FiUser />
            <span>{stats.inativos} Inativos</span>
          </div>
        </div>
      </div>

      {/* Filtros */}
      <div className="responsaveis-filters">
        <div className="search-box">
          <FiSearch />
          <input
            type="text"
            placeholder="Buscar responsável ou aluno..."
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
            <option value="inativo">Inativo</option>
          </select>
        </div>

        <button className="btn-novo-responsavel" onClick={() => setShowModal(true)}>
          <FiPlus />
          Novo Responsável
        </button>
      </div>

      {/* Lista de Responsáveis */}
      <div className="responsaveis-list">
        <table className="responsaveis-table">
          <thead>
            <tr>
              <th>Responsável</th>
              <th>CPF</th>
              <th>Parentesco</th>
              <th>Contato</th>
              <th>Alunos Vinculados</th>
              <th>Status</th>
              <th>Ações</th>
            </tr>
          </thead>
          <tbody>
            {filteredResponsaveis.map(responsavel => (
              <tr key={responsavel.id}>
                <td className="col-responsavel" data-label="Responsável">
                  <div className="responsavel-avatar">
                    {responsavel.nome.charAt(0)}
                  </div>
                  <span className="responsavel-nome">{responsavel.nome}</span>
                </td>
                <td className="col-cpf" data-label="CPF">{responsavel.cpf}</td>
                <td data-label="Parentesco">
                  <span className="parentesco-badge">{responsavel.parentesco}</span>
                </td>
                <td className="col-contato" data-label="Contato">
                  <div className="contato-item">
                    <FiMail />
                    <span>{responsavel.email}</span>
                  </div>
                  <div className="contato-item">
                    <FiPhone />
                    <span>{responsavel.telefone}</span>
                  </div>
                </td>
                <td className="col-alunos" data-label="Alunos">
                  {responsavel.alunos.map((aluno, i) => (
                    <span key={i} className="aluno-badge">{aluno}</span>
                  ))}
                </td>
                <td data-label="Status">
                  <span className={`status-badge ${getStatusClass(responsavel.status)}`}>
                    {responsavel.status === 'ativo' ? 'Ativo' : 'Inativo'}
                  </span>
                </td>
                <td className="col-acoes" data-label="Ações">
                  <button 
                    className="btn-editar"
                    onClick={() => handleEdit(responsavel)}
                  >
                    <FiEdit2 />
                  </button>
                  <button 
                    className="btn-excluir"
                    onClick={() => handleDelete(responsavel.id)}
                  >
                    <FiTrash2 />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {filteredResponsaveis.length === 0 && (
          <div className="no-results">
            <FiUser />
            <p>Nenhum responsável encontrado</p>
          </div>
        )}
      </div>

      {/* Modal de Cadastro/Edição */}
      {showModal && (
        <div className="modal-overlay" onClick={closeModal}>
          <div className="modal-content" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <h3>{editingResponsavel ? 'Editar Responsável' : 'Novo Responsável'}</h3>
              <button className="btn-fechar" onClick={closeModal}>
                <FiX />
              </button>
            </div>
            
            <form onSubmit={handleSubmit} className="responsavel-form">
              <div className="form-group">
                <label htmlFor="nome">Nome Completo</label>
                <input
                  type="text"
                  id="nome"
                  name="nome"
                  value={formData.nome}
                  onChange={handleInputChange}
                  placeholder="Nome do responsável"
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
                  <label htmlFor="cpf">CPF</label>
                  <input
                    type="text"
                    id="cpf"
                    name="cpf"
                    value={formData.cpf}
                    onChange={handleInputChange}
                    placeholder="000.000.000-00"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="parentesco">Parentesco</label>
                  <select
                    id="parentesco"
                    name="parentesco"
                    value={formData.parentesco}
                    onChange={handleInputChange}
                    required
                  >
                    <option value="">Selecione...</option>
                    {parentescos.map(p => (
                      <option key={p} value={p}>{p}</option>
                    ))}
                  </select>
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

export default Responsaveis
