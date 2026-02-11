import { useState } from 'react'
import { FiArrowLeft, FiEdit2, FiSave, FiX, FiMail, FiPhone, FiCalendar, FiUser, FiHeart, FiAlertCircle, FiPlus, FiTrash2, FiDownload } from 'react-icons/fi'
import './AlunoDetalhe.css'

/**
 * AlunoDetalhe Component
 * Página completa de detalhes do aluno com boletim editável
 */
function AlunoDetalhe({ aluno, turma, onVoltar, onSalvar }) {
  const [isEditing, setIsEditing] = useState(false)
  const [isEditingResponsavel, setIsEditingResponsavel] = useState(false)
  const [editedAluno, setEditedAluno] = useState({
    ...aluno,
    responsavel: {
      nome: aluno.responsavel || '',
      email: '',
      telefone: ''
    },
    materias: Array.isArray(aluno.materias) ? aluno.materias : [
      { nome: 'Português', nota1: 8.5, nota2: 7.8, nota3: 9.0, media: 8.4, faltas: 2 },
      { nome: 'Matemática', nota1: 7.0, nota2: 8.0, nota3: 7.5, media: 7.5, faltas: 4 },
      { nome: 'Ciências', nota1: 9.0, nota2: 8.5, nota3: 9.2, media: 8.9, faltas: 1 },
      { nome: 'História', nota1: 8.0, nota2: 7.5, nota3: 8.0, media: 7.8, faltas: 3 },
      { nome: 'Geografia', nota1: 7.5, nota2: 8.0, nota3: 7.8, media: 7.7, faltas: 0 },
      { nome: 'Inglês', nota1: 8.5, nota2: 9.0, nota3: 8.8, media: 8.8, faltas: 2 },
      { nome: 'Artes', nota1: 9.5, nota2: 9.0, nota3: 9.8, media: 9.4, faltas: 1 },
      { nome: 'Literatura', nota1: 8.0, nota2: 8.5, nota3: 8.2, media: 8.2, faltas: 2 }
    ],
    observacoes: aluno.observacoes || '',
    comentarios: Array.isArray(aluno.comentarios) ? aluno.comentarios : [],
    saude: aluno.saude || {
      condicoes: '',
      cuidados: '',
      alergias: '',
      medicacao: ''
    }
  })

  const [novoComentario, setNovoComentario] = useState('')
  const [novoItemSaude, setNovoItemSaude] = useState({ chave: '', valor: '' })

  const materiasFixas = ['Português', 'Matemática', 'Ciências', 'História', 'Geografia', 'Inglês', 'Artes', 'Literatura']

  const handleNotaChange = (materiaIndex, campo, valor) => {
    const novasMaterias = [...editedAluno.materias]
    novasMaterias[materiaIndex][campo] = parseFloat(valor) || 0
    
    // Recalcular média
    const { nota1, nota2, nota3 } = novasMaterias[materiaIndex]
    novasMaterias[materiaIndex].media = ((nota1 + nota2 + nota3) / 3).toFixed(1)
    
    setEditedAluno(prev => ({ ...prev, materias: novasMaterias }))
  }

  const calcularMediaGeral = () => {
    if (editedAluno.materias.length === 0) return 0
    const soma = editedAluno.materias.reduce((acc, m) => acc + parseFloat(m.media), 0)
    return (soma / editedAluno.materias.length).toFixed(1)
  }

  // Função para gerar PDF em nova janela
  const handleDownloadPDF = () => {
    const pdfContent = `
      <!DOCTYPE html>
      <html>
      <head>
        <title>Boletim Escolar - ${editedAluno.nome}</title>
        <style>
          * { margin: 0; padding: 0; box-sizing: border-box; }
          body { font-family: Arial, sans-serif; padding: 20px; color: #333; }
          .header { text-align: center; border-bottom: 2px solid #333; padding-bottom: 10px; margin-bottom: 20px; }
          .header h1 { font-size: 24px; margin-bottom: 5px; }
          .header p { font-size: 12px; color: #666; }
          .student-info { display: flex; align-items: center; gap: 20px; margin-bottom: 20px; padding-bottom: 15px; border-bottom: 1px solid #ddd; }
          .avatar { width: 60px; height: 60px; border-radius: 50%; background: #1a1a2e; color: #fff; display: flex; align-items: center; justify-content: center; font-size: 24px; font-weight: bold; }
          .info h2 { font-size: 20px; margin-bottom: 5px; }
          .info p { font-size: 12px; color: #555; margin: 2px 0; }
          .grades { margin-bottom: 20px; }
          .grades h3 { font-size: 16px; margin-bottom: 10px; border-bottom: 1px solid #ddd; padding-bottom: 5px; }
          table { width: 100%; border-collapse: collapse; }
          th { background: #f5f5f5; padding: 10px; text-align: left; border: 1px solid #ddd; }
          td { padding: 10px; border: 1px solid #ddd; }
          .aprovado { color: #228b22; font-weight: bold; }
          .reprovado { color: #dc143c; font-weight: bold; }
          .observations { margin-bottom: 20px; }
          .observations h3 { font-size: 16px; margin-bottom: 10px; border-bottom: 1px solid #ddd; padding-bottom: 5px; }
          .observations p { font-size: 12px; line-height: 1.5; }
          .footer { text-align: center; border-top: 1px solid #ddd; padding-top: 10px; font-size: 10px; color: #888; }
          @media print { body { padding: 0; } }
        </style>
      </head>
      <body>
        <div class="header">
          <h1>BOLETIM ESCOLAR</h1>
          <p>Data: ${new Date().toLocaleDateString('pt-BR')}</p>
        </div>
        
        <div class="student-info">
          <div class="avatar">${editedAluno.nome.charAt(0)}</div>
          <div class="info">
            <h2>${editedAluno.nome}</h2>
            <p><strong>Turma:</strong> ${turma?.nome || 'N/A'}</p>
            <p><strong>Turno:</strong> ${turma?.turno || 'N/A'}</p>
            <p><strong>Média Geral:</strong> ${calcularMediaGeral()}</p>
            <p><strong>Frequência:</strong> ${editedAluno.frequencia}%</p>
          </div>
        </div>
        
        <div class="grades">
          <h3>Notas</h3>
          <table>
            <thead>
              <tr>
                <th>Matéria</th>
                <th>1º Bim</th>
                <th>2º Bim</th>
                <th>3º Bim</th>
                <th>Média</th>
                <th>Faltas</th>
              </tr>
            </thead>
            <tbody>
              ${editedAluno.materias.map(m => `
                <tr>
                  <td>${m.nome}</td>
                  <td>${m.nota1.toFixed(1)}</td>
                  <td>${m.nota2.toFixed(1)}</td>
                  <td>${m.nota3.toFixed(1)}</td>
                  <td class="${m.media >= 7 ? 'aprovado' : 'reprovado'}">${m.media}</td>
                  <td>${m.faltas}</td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
        
        ${editedAluno.observacoes ? `
          <div class="observations">
            <h3>Observações</h3>
            <p>${editedAluno.observacoes}</p>
          </div>
        ` : ''}
        
        <div class="footer">
          Documento gerado pelo sistema EduManage
        </div>
      </body>
      </html>
    `
    
    const printWindow = window.open('', '_blank')
    printWindow.document.write(pdfContent)
    printWindow.document.close()
    
    // Aguardar carregar e imprimir
    printWindow.onload = () => {
      printWindow.print()
    }
  }

  const handleSalvar = () => {
    if (onSalvar) {
      onSalvar(editedAluno)
    }
    setIsEditing(false)
    setIsEditingResponsavel(false)
  }

  const handleCancelar = () => {
    setEditedAluno({
      ...aluno,
      responsavel: {
        nome: aluno.responsavel || '',
        email: '',
        telefone: ''
      },
      materias: Array.isArray(aluno.materias) ? aluno.materias : [
        { nome: 'Português', nota1: 8.5, nota2: 7.8, nota3: 9.0, media: 8.4, faltas: 2 },
        { nome: 'Matemática', nota1: 7.0, nota2: 8.0, nota3: 7.5, media: 7.5, faltas: 4 },
        { nome: 'Ciências', nota1: 9.0, nota2: 8.5, nota3: 9.2, media: 8.9, faltas: 1 },
        { nome: 'História', nota1: 8.0, nota2: 7.5, nota3: 8.0, media: 7.8, faltas: 3 },
        { nome: 'Geografia', nota1: 7.5, nota2: 8.0, nota3: 7.8, media: 7.7, faltas: 0 },
        { nome: 'Inglês', nota1: 8.5, nota2: 9.0, nota3: 8.8, media: 8.8, faltas: 2 },
        { nome: 'Artes', nota1: 9.5, nota2: 9.0, nota3: 9.8, media: 9.4, faltas: 1 },
        { nome: 'Literatura', nota1: 8.0, nota2: 8.5, nota3: 8.2, media: 8.2, faltas: 2 }
      ],
      observacoes: aluno.observacoes || '',
      comentarios: Array.isArray(aluno.comentarios) ? aluno.comentarios : [],
      saude: {
        condicoes: '',
        cuidados: '',
        alergias: '',
        medicacao: ''
      }
    })
    setIsEditing(false)
    setIsEditingResponsavel(false)
  }

  const adicionarComentario = () => {
    if (novoComentario.trim()) {
      setEditedAluno(prev => ({
        ...prev,
        comentarios: [...(Array.isArray(prev.comentarios) ? prev.comentarios : []), {
          texto: novoComentario,
          data: new Date().toLocaleDateString('pt-BR')
        }]
      }))
      setNovoComentario('')
    }
  }

  const removerComentario = (index) => {
    setEditedAluno(prev => ({
      ...prev,
      comentarios: (Array.isArray(prev.comentarios) ? prev.comentarios : []).filter((_, i) => i !== index)
    }))
  }

  const adicionarItemSaude = () => {
    if (novoItemSaude.chave.trim() && novoItemSaude.valor.trim()) {
      setEditedAluno(prev => ({
        ...prev,
        saude: {
          ...prev.saude,
          [novoItemSaude.chave]: novoItemSaude.valor
        }
      }))
      setNovoItemSaude({ chave: '', valor: '' })
    }
  }

  const removerItemSaude = (chave) => {
    const novoSaude = { ...editedAluno.saude }
    delete novoSaude[chave]
    setEditedAluno(prev => ({
      ...prev,
      saude: novoSaude
    }))
  }

  // Garantir que comentarios seja sempre um array
  const comentariosList = Array.isArray(editedAluno.comentarios) ? editedAluno.comentarios : []

  return (
    <div className="aluno-detalhe-container" data-date={new Date().toLocaleDateString('pt-BR')}>
        {/* Header */}
        <div className="aluno-detalhe-header">
          <button className="btn-voltar" onClick={onVoltar}>
            <FiArrowLeft />
            Voltar
          </button>
          <div className="header-actions">
            {isEditing ? (
              <>
                <button className="btn-cancelar-edicao" onClick={handleCancelar}>
                  <FiX />
                  Cancelar
                </button>
                <button className="btn-salvar-edicao" onClick={handleSalvar}>
                  <FiSave />
                  Salvar
                </button>
              </>
            ) : (
              <>
                <button className="btn-pdf" onClick={handleDownloadPDF}>
                  <FiDownload />
                  PDF
                </button>
                <button className="btn-editar" onClick={() => setIsEditing(true)}>
                  <FiEdit2 />
                  Editar
                </button>
              </>
            )}
          </div>
        </div>

      {/* Profile Section */}
      <div className="aluno-profile">
        <div className="profile-avatar">
          {editedAluno.nome.charAt(0)}
        </div>
        <div className="profile-info">
          <h2>{editedAluno.nome}</h2>
          <div className="profile-badges">
            <span className="badge-turma">
              <FiUser />
              {turma?.nome || 'Turma'}
            </span>
            <span className="badge-turno">
              <FiCalendar />
              {turma?.turno || 'Período'}
            </span>
            <span className={`badge-status ${editedAluno.status === 'ativo' ? 'ativo' : 'alerta'}`}>
              {editedAluno.status === 'ativo' ? 'Ativo' : 'Alerta'}
            </span>
          </div>
        </div>
        <div className="profile-stats">
          <div className="stat-box">
            <span className="stat-value">{calcularMediaGeral()}</span>
            <span className="stat-label">Média Geral</span>
          </div>
          <div className="stat-box">
            <span className="stat-value">{editedAluno.frequencia}%</span>
            <span className="stat-label">Frequência</span>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="aluno-content">
        {/* Left Column */}
        <div className="aluno-content-left">
          {/* Boletim */}
          <div className="section-card">
            <h3 className="section-title">Boletim Escolar</h3>
            <table className="boletim-table">
              <thead>
                <tr>
                  <th>Matéria</th>
                  <th>1º Bim</th>
                  <th>2º Bim</th>
                  <th>3º Bim</th>
                  <th>Média</th>
                  <th>Faltas</th>
                </tr>
              </thead>
              <tbody>
                {editedAluno.materias.map((materia, index) => (
                  <tr key={index}>
                    <td className="materia-nome">{materia.nome}</td>
                    <td>
                      {isEditing ? (
                        <input
                          type="number"
                          className="nota-input"
                          value={materia.nota1}
                          onChange={(e) => handleNotaChange(index, 'nota1', e.target.value)}
                          min="0"
                          max="10"
                          step="0.1"
                        />
                      ) : (
                        <span className={materia.nota1 >= 7 ? 'nota-aprovado' : 'nota-reprovado'}>
                          {materia.nota1.toFixed(1)}
                        </span>
                      )}
                    </td>
                    <td>
                      {isEditing ? (
                        <input
                          type="number"
                          className="nota-input"
                          value={materia.nota2}
                          onChange={(e) => handleNotaChange(index, 'nota2', e.target.value)}
                          min="0"
                          max="10"
                          step="0.1"
                        />
                      ) : (
                        <span className={materia.nota2 >= 7 ? 'nota-aprovado' : 'nota-reprovado'}>
                          {materia.nota2.toFixed(1)}
                        </span>
                      )}
                    </td>
                    <td>
                      {isEditing ? (
                        <input
                          type="number"
                          className="nota-input"
                          value={materia.nota3}
                          onChange={(e) => handleNotaChange(index, 'nota3', e.target.value)}
                          min="0"
                          max="10"
                          step="0.1"
                        />
                      ) : (
                        <span className={materia.nota3 >= 7 ? 'nota-aprovado' : 'nota-reprovado'}>
                          {materia.nota3.toFixed(1)}
                        </span>
                      )}
                    </td>
                    <td>
                      <span className={materia.media >= 7 ? 'media-aprovado' : 'media-reprovado'}>
                        {materia.media}
                      </span>
                    </td>
                    <td className="faltas-cell">{materia.faltas}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Observações */}
          <div className="section-card">
            <h3 className="section-title">Observações e Comentários</h3>
            {isEditing ? (
              <>
                <textarea
                  className="observacoes-textarea"
                  value={editedAluno.observacoes || ''}
                  onChange={(e) => setEditedAluno(prev => ({ ...prev, observacoes: e.target.value }))}
                  rows="3"
                  placeholder="Digite observações gerais sobre o aluno..."
                />
                
                {/* Lista de Comentários */}
                <div className="comentarios-lista">
                  {comentariosList.map((comentario, index) => (
                    <div key={index} className="comentario-item">
                      <div className="comentario-texto">
                        <span className="comentario-data">{comentario.data}</span>
                        <p>{comentario.texto}</p>
                      </div>
                      <button 
                        className="btn-remover-comentario"
                        onClick={() => removerComentario(index)}
                      >
                        <FiTrash2 />
                      </button>
                    </div>
                  ))}
                </div>

                {/* Adicionar Comentário */}
                <div className="adicionar-comentario">
                  <input
                    type="text"
                    className="input-comentario"
                    value={novoComentario}
                    onChange={(e) => setNovoComentario(e.target.value)}
                    placeholder="Adicionar novo comentário..."
                  />
                  <button className="btn-adicionar-comentario" onClick={adicionarComentario}>
                    <FiPlus />
                  </button>
                </div>
              </>
            ) : (
              <>
                {editedAluno.observacoes && (
                  <p className="observacoes-text">{editedAluno.observacoes}</p>
                )}
                {comentariosList.length > 0 && (
                  <div className="comentarios-lista">
                    {comentariosList.map((comentario, index) => (
                      <div key={index} className="comentario-item">
                        <div className="comentario-texto">
                          <span className="comentario-data">{comentario.data}</span>
                          <p>{comentario.texto}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
                {!editedAluno.observacoes && comentariosList.length === 0 && (
                  <p className="sem-observacoes">Nenhuma observação cadastrada</p>
                )}
              </>
            )}
          </div>
        </div>

        {/* Right Column */}
        <div className="aluno-content-right">
          {/* Contato do Responsável */}
          <div className="section-card">
            <div className="section-title-responsavel">
              <h3 className="section-title">
                <FiUser />
                Responsável
              </h3>
              {isEditing && !isEditingResponsavel && (
                <button 
                  className="btn-editar-responsavel"
                  onClick={() => setIsEditingResponsavel(true)}
                >
                  <FiEdit2 />
                </button>
              )}
              {isEditingResponsavel && (
                <div className="responsavel-actions">
                  <button 
                    className="btn-cancelar-responsavel"
                    onClick={() => setIsEditingResponsavel(false)}
                  >
                    <FiX />
                  </button>
                </div>
              )}
            </div>
            
            {isEditingResponsavel ? (
              <div className="responsavel-form">
                <div className="form-group">
                  <label>Nome do Responsável</label>
                  <input
                    type="text"
                    value={editedAluno.responsavel.nome}
                    onChange={(e) => setEditedAluno(prev => ({
                      ...prev,
                      responsavel: { ...prev.responsavel, nome: e.target.value }
                    }))}
                    placeholder="Nome do responsável"
                  />
                </div>
                <div className="form-group">
                  <label>Email</label>
                  <input
                    type="email"
                    value={editedAluno.responsavel.email}
                    onChange={(e) => setEditedAluno(prev => ({
                      ...prev,
                      responsavel: { ...prev.responsavel, email: e.target.value }
                    }))}
                    placeholder="email@exemplo.com"
                  />
                </div>
                <div className="form-group">
                  <label>Telefone</label>
                  <input
                    type="tel"
                    value={editedAluno.responsavel.telefone}
                    onChange={(e) => setEditedAluno(prev => ({
                      ...prev,
                      responsavel: { ...prev.responsavel, telefone: e.target.value }
                    }))}
                    placeholder="(00) 00000-0000"
                  />
                </div>
              </div>
            ) : (
              <div className="responsavel-info">
                <div className="responsavel-item">
                  <FiUser />
                  <span>{editedAluno.responsavel.nome || 'Não cadastrado'}</span>
                </div>
                <div className="responsavel-item">
                  <FiMail />
                  <span>{editedAluno.responsavel.email || 'Não cadastrado'}</span>
                </div>
                <div className="responsavel-item">
                  <FiPhone />
                  <span>{editedAluno.responsavel.telefone || 'Não cadastrado'}</span>
                </div>
              </div>
            )}
          </div>

          {/* Saúde e Cuidados */}
          <div className="section-card">
            <h3 className="section-title">
              <FiHeart />
              Saúde e Cuidados
            </h3>
            {isEditing ? (
              <>
                {/* Lista de itens de saúde */}
                {Object.entries(editedAluno.saude).map(([chave, valor]) => (
                  valor && (
                    <div key={chave} className="saude-item-edicao">
                      <div className="saude-item-label">
                        <span className="saude-label">{chave.charAt(0).toUpperCase() + chave.slice(1)}:</span>
                        <span>{valor}</span>
                      </div>
                      <button 
                        className="btn-remover-saude"
                        onClick={() => removerItemSaude(chave)}
                      >
                        <FiTrash2 />
                      </button>
                    </div>
                  )
                ))}

                {/* Adicionar novo item */}
                <div className="adicionar-saude">
                  <input
                    type="text"
                    className="input-saude-chave"
                    value={novoItemSaude.chave}
                    onChange={(e) => setNovoItemSaude(prev => ({ ...prev, chave: e.target.value }))}
                    placeholder="Ex: Necessidade especial"
                  />
                  <input
                    type="text"
                    className="input-saude-valor"
                    value={novoItemSaude.valor}
                    onChange={(e) => setNovoItemSaude(prev => ({ ...prev, valor: e.target.value }))}
                    placeholder="Descrição..."
                  />
                  <button className="btn-adicionar-saude" onClick={adicionarItemSaude}>
                    <FiPlus />
                  </button>
                </div>
              </>
            ) : (
              <div className="saude-info">
                {Object.entries(editedAluno.saude).map(([chave, valor]) => (
                  valor && (
                    <div key={chave} className="saude-item">
                      <span className="saude-label">{chave.charAt(0).toUpperCase() + chave.slice(1)}:</span>
                      <span>{valor}</span>
                    </div>
                  )
                ))}
                {Object.values(editedAluno.saude).every(v => !v) && (
                  <p className="sem-saude">Nenhuma informação de saúde cadastrada</p>
                )}
              </div>
            )}
          </div>

          {/* Alertas */}
          {editedAluno.status === 'alerta' && (
            <div className="alerta-card">
              <FiAlertCircle />
              <span>Aluno em situação de alerta. Verificar frequência e notas.</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default AlunoDetalhe
