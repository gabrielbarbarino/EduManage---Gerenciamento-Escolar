import { useState } from 'react'
import { FiPlus, FiEdit2, FiTrash2, FiX, FiUsers } from 'react-icons/fi'
import './Turmas.css'

/**
 * Turmas Component
 * Componente de gerenciamento de turmas escolares
 */
function Turmas({ onSelectTurma }) {
  const [showModal, setShowModal] = useState(false)
  const [editingTurma, setEditingTurma] = useState(null)
  const [formData, setFormData] = useState({
    nome: '',
    ano: '',
    serie: '',
    turno: '',
    sala: '',
    professor: ''
  })

  // Dados de exemplo - futuramente virão do backend
  const [turmas, setTurmas] = useState([
    { id: 1, nome: '3º Ano A', ano: '2024', serie: '3º Ano', turno: 'Matutino', sala: 'Sala 101', alunos: 28, professor: 'Maria Santos' },
    { id: 2, nome: '2º Ano B', ano: '2024', serie: '2º Ano', turno: 'Vespertino', sala: 'Sala 102', alunos: 25, professor: 'José Silva' },
    { id: 3, nome: '1º Ano A', ano: '2024', serie: '1º Ano', turno: 'Matutino', sala: 'Sala 103', alunos: 30, professor: 'Ana Oliveira' },
    { id: 4, nome: '3º Ano B', ano: '2024', serie: '3º Ano', turno: 'Vespertino', sala: 'Sala 104', alunos: 22, professor: 'Carlos Souza' }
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
    
    if (editingTurma) {
      // Editar turma existente
      setTurmas(prev => prev.map(t => 
        t.id === editingTurma.id 
          ? { ...formData, id: editingTurma.id, alunos: editingTurma.alunos }
          : t
      ))
    } else {
      // Nova turma
      const newTurma = {
        id: Date.now(),
        ...formData,
        alunos: 0
      }
      setTurmas(prev => [...prev, newTurma])
    }
    
    closeModal()
  }

  const handleEdit = (turma) => {
    setEditingTurma(turma)
    setFormData({
      nome: turma.nome,
      ano: turma.ano,
      serie: turma.serie,
      turno: turma.turno,
      sala: turma.sala,
      professor: turma.professor
    })
    setShowModal(true)
  }

  const handleDelete = (id) => {
    if (window.confirm('Tem certeza que deseja excluir esta turma?')) {
      setTurmas(prev => prev.filter(t => t.id !== id))
    }
  }

  const handleVerAlunos = (turma) => {
    if (onSelectTurma) {
      onSelectTurma(turma)
    }
  }

  const closeModal = () => {
    setShowModal(false)
    setEditingTurma(null)
    setFormData({ nome: '', ano: '', serie: '', turno: '', sala: '', professor: '' })
  }

  return (
    <div className="turmas-container">
      {/* Header da página */}
      <div className="turmas-header">
        <div className="turmas-title">
          <h2>Gerenciamento de Turmas</h2>
          <p>Total de turmas: {turmas.length}</p>
        </div>
        <button 
          className="btn-nova-turma"
          onClick={() => setShowModal(true)}
        >
          <FiPlus />
          Nova Turma
        </button>
      </div>

      {/* Lista de Turmas */}
      <div className="turmas-list">
        <table className="turmas-table">
          <thead>
            <tr>
              <th>Turma</th>
              <th>Série</th>
              <th>Ano</th>
              <th>Turno</th>
              <th>Sala</th>
              <th>Professor</th>
              <th>Alunos</th>
              <th>Ações</th>
            </tr>
          </thead>
          <tbody>
            {turmas.map(turma => (
              <tr key={turma.id}>
                <td 
                  className="turma-nome clickable"
                  data-label="Turma"
                  onClick={() => handleVerAlunos(turma)}
                  title="Clique para ver os alunos"
                >
                  <FiUsers />
                  <span>{turma.nome}</span>
                </td>
                <td data-label="Série">{turma.serie}</td>
                <td data-label="Ano">{turma.ano}</td>
                <td data-label="Turno">
                  <span className={`badge-turno ${turma.turno.toLowerCase()}`}>
                    {turma.turno}
                  </span>
                </td>
                <td data-label="Sala">{turma.sala}</td>
                <td className="turma-professor" data-label="Professor">{turma.professor}</td>
                <td className="turma-alunos" data-label="Alunos">{turma.alunos}</td>
                <td className="turma-acoes" data-label="Ações">
                  <button 
                    className="btn-editar"
                    onClick={() => handleEdit(turma)}
                  >
                    <FiEdit2 />
                  </button>
                  <button 
                    className="btn-excluir"
                    onClick={() => handleDelete(turma.id)}
                  >
                    <FiTrash2 />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Modal de Cadastro/Edição */}
      {showModal && (
        <div className="modal-overlay" onClick={closeModal}>
          <div className="modal-content" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <h3>{editingTurma ? 'Editar Turma' : 'Nova Turma'}</h3>
              <button className="btn-fechar" onClick={closeModal}>
                <FiX />
              </button>
            </div>
            
            <form onSubmit={handleSubmit} className="turma-form">
              <div className="form-group">
                <label htmlFor="nome">Nome da Turma</label>
                <input
                  type="text"
                  id="nome"
                  name="nome"
                  value={formData.nome}
                  onChange={handleInputChange}
                  placeholder="Ex: 3º Ano A"
                  required
                />
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="serie">Série</label>
                  <select
                    id="serie"
                    name="serie"
                    value={formData.serie}
                    onChange={handleInputChange}
                    required
                  >
                    <option value="">Selecione...</option>
                    <option value="1º Ano">1º Ano</option>
                    <option value="2º Ano">2º Ano</option>
                    <option value="3º Ano">3º Ano</option>
                    <option value="4º Ano">4º Ano</option>
                    <option value="5º Ano">5º Ano</option>
                    <option value="6º Ano">6º Ano</option>
                    <option value="7º Ano">7º Ano</option>
                    <option value="8º Ano">8º Ano</option>
                    <option value="9º Ano">9º Ano</option>
                  </select>
                </div>

                <div className="form-group">
                  <label htmlFor="ano">Ano</label>
                  <input
                    type="number"
                    id="ano"
                    name="ano"
                    value={formData.ano}
                    onChange={handleInputChange}
                    placeholder="Ex: 2024"
                    required
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="turno">Turno</label>
                  <select
                    id="turno"
                    name="turno"
                    value={formData.turno}
                    onChange={handleInputChange}
                    required
                  >
                    <option value="">Selecione...</option>
                    <option value="Matutino">Matutino</option>
                    <option value="Vespertino">Vespertino</option>
                    <option value="Noturno">Noturno</option>
                  </select>
                </div>

                <div className="form-group">
                  <label htmlFor="sala">Sala</label>
                  <input
                    type="text"
                    id="sala"
                    name="sala"
                    value={formData.sala}
                    onChange={handleInputChange}
                    placeholder="Ex: Sala 101"
                    required
                  />
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="professor">Professor Responsável</label>
                <input
                  type="text"
                  id="professor"
                  name="professor"
                  value={formData.professor}
                  onChange={handleInputChange}
                  placeholder="Nome do professor responsável"
                  required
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

export default Turmas
