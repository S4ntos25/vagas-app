import React, { useState } from 'react'
import styled from 'styled-components'
import Vaga from './Vaga'

const ListaSection = styled.section`
  margin: 3rem 0;
`

const ListaHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 2rem;
  flex-wrap: wrap;
  gap: 1rem;
`

const ListaTitulo = styled.h2`
  color: #333;
  font-size: 1.8rem;
  margin: 0;
`

const VagasCount = styled.span`
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  padding: 0.5rem 1rem;
  border-radius: 20px;
  font-size: 0.9rem;
  font-weight: 600;
`

const FiltrosContainer = styled.div`
  background: white;
  padding: 1.5rem;
  border-radius: 12px;
  margin-bottom: 2rem;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
  border: 1px solid #e0e0e0;
`

const FiltrosTitulo = styled.h3`
  color: #333;
  margin-bottom: 1rem;
  font-size: 1.2rem;
`

const FiltrosGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 1rem;
`

const FiltroGroup = styled.div`
  display: flex;
  flex-direction: column;
`

const FiltroLabel = styled.label`
  font-weight: 600;
  margin-bottom: 0.5rem;
  color: #555;
  font-size: 0.9rem;
`

const FiltroSelect = styled.select`
  padding: 0.6rem;
  border: 2px solid #e0e0e0;
  border-radius: 6px;
  font-size: 0.9rem;
  background: white;
  transition: all 0.3s ease;

  &:focus {
    outline: none;
    border-color: #667eea;
    box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
  }
`

const FiltroInput = styled.input`
  padding: 0.6rem;
  border: 2px solid #e0e0e0;
  border-radius: 6px;
  font-size: 0.9rem;
  transition: all 0.3s ease;

  &:focus {
    outline: none;
    border-color: #667eea;
    box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
  }

  &::placeholder {
    color: #999;
  }
`

const LimparFiltrosButton = styled.button`
  background: transparent;
  color: #667eea;
  border: 2px solid #667eea;
  padding: 0.6rem 1rem;
  border-radius: 6px;
  cursor: pointer;
  font-weight: 600;
  transition: all 0.3s ease;
  align-self: flex-end;

  &:hover {
    background: #667eea;
    color: white;
  }
`

const VagasContainer = styled.div`
  display: grid;
  gap: 1.5rem;
`

const EmptyState = styled.div`
  text-align: center;
  padding: 3rem;
  color: #666;
`

const EmptyStateIcon = styled.div`
  font-size: 3rem;
  margin-bottom: 1rem;
`

const EmptyStateText = styled.p`
  font-size: 1.1rem;
  margin: 0;
`

function ListaVagas({ vagas }) {
  const [filtros, setFiltros] = useState({
    busca: '',
    nivel: '',
    modalidade: '',
    localizacao: ''
  })

  const handleFiltroChange = (e) => {
    const { name, value } = e.target
    setFiltros(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const limparFiltros = () => {
    setFiltros({
      busca: '',
      nivel: '',
      modalidade: '',
      localizacao: ''
    })
  }

  const vagasFiltradas = vagas.filter(vaga => {
    const matchBusca = !filtros.busca || 
      vaga.titulo.toLowerCase().includes(filtros.busca.toLowerCase()) ||
      vaga.requisitos.toLowerCase().includes(filtros.busca.toLowerCase())
    
    const matchNivel = !filtros.nivel || vaga.nivel === filtros.nivel
    const matchModalidade = !filtros.modalidade || vaga.modalidade === filtros.modalidade
    const matchLocalizacao = !filtros.localizacao || 
      vaga.localizacao.toLowerCase().includes(filtros.localizacao.toLowerCase())

    return matchBusca && matchNivel && matchModalidade && matchLocalizacao
  })

  return (
    <ListaSection>
      <ListaHeader>
        <ListaTitulo>Vagas Disponíveis</ListaTitulo>
        <VagasCount>
          {vagasFiltradas.length} {vagasFiltradas.length === 1 ? 'vaga' : 'vagas'}
        </VagasCount>
      </ListaHeader>

      <FiltrosContainer>
        <FiltrosTitulo>Filtrar Vagas</FiltrosTitulo>
        <FiltrosGrid>
          <FiltroGroup>
            <FiltroLabel htmlFor="busca">Buscar</FiltroLabel>
            <FiltroInput
              type="text"
              id="busca"
              name="busca"
              value={filtros.busca}
              onChange={handleFiltroChange}
              placeholder="Título ou requisitos..."
            />
          </FiltroGroup>

          <FiltroGroup>
            <FiltroLabel htmlFor="nivel">Nível</FiltroLabel>
            <FiltroSelect
              id="nivel"
              name="nivel"
              value={filtros.nivel}
              onChange={handleFiltroChange}
            >
              <option value="">Todos os níveis</option>
              <option value="Júnior">Júnior</option>
              <option value="Pleno">Pleno</option>
              <option value="Sênior">Sênior</option>
            </FiltroSelect>
          </FiltroGroup>

          <FiltroGroup>
            <FiltroLabel htmlFor="modalidade">Modalidade</FiltroLabel>
            <FiltroSelect
              id="modalidade"
              name="modalidade"
              value={filtros.modalidade}
              onChange={handleFiltroChange}
            >
              <option value="">Todas as modalidades</option>
              <option value="CLT">CLT</option>
              <option value="PJ">PJ</option>
              <option value="Estágio">Estágio</option>
              <option value="Freelancer">Freelancer</option>
            </FiltroSelect>
          </FiltroGroup>

          <FiltroGroup>
            <FiltroLabel htmlFor="localizacao">Localização</FiltroLabel>
            <FiltroInput
              type="text"
              id="localizacao"
              name="localizacao"
              value={filtros.localizacao}
              onChange={handleFiltroChange}
              placeholder="Cidade, estado..."
            />
          </FiltroGroup>

          <FiltroGroup>
            <LimparFiltrosButton onClick={limparFiltros}>
              Limpar Filtros
            </LimparFiltrosButton>
          </FiltroGroup>
        </FiltrosGrid>
      </FiltrosContainer>

      <VagasContainer>
        {vagasFiltradas.length > 0 ? (
          vagasFiltradas.map(vaga => (
            <Vaga key={vaga.id} vaga={vaga} />
          ))
        ) : (
          <EmptyState>
            <EmptyStateIcon>🔍</EmptyStateIcon>
            <EmptyStateText>
              {vagas.length === 0 
                ? 'Nenhuma vaga cadastrada ainda.' 
                : 'Nenhuma vaga encontrada com os filtros aplicados.'
              }
            </EmptyStateText>
          </EmptyState>
        )}
      </VagasContainer>
    </ListaSection>
  )
}

export default ListaVagas