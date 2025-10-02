import React from 'react'
import styled from 'styled-components'

const VagaCard = styled.div`
  background: white;
  border-radius: 12px;
  padding: 1.5rem;
  margin-bottom: 1.5rem;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
  border: 1px solid #e0e0e0;
  transition: all 0.3s ease;

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 4px 20px rgba(0, 0, 0, 0.15);
  }
`

const VagaHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 1rem;
  flex-wrap: wrap;
  gap: 1rem;
`

const VagaTitulo = styled.h3`
  color: #333;
  font-size: 1.3rem;
  font-weight: 600;
  margin: 0;
`

const VagaNivel = styled.span`
  background: ${props => {
    switch (props.nivel) {
      case 'Júnior': return 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)'
      case 'Pleno': return 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)'
      case 'Sênior': return 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)'
      default: return 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
    }
  }};
  color: white;
  padding: 0.3rem 0.8rem;
  border-radius: 20px;
  font-size: 0.8rem;
  font-weight: 600;
  text-transform: uppercase;
`

const VagaInfo = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 1rem;
  margin-bottom: 1rem;
`

const InfoItem = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  color: #666;
  font-size: 0.9rem;
`

const InfoIcon = styled.span`
  font-weight: bold;
  color: #667eea;
`

const VagaSalario = styled.div`
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  padding: 0.8rem;
  border-radius: 8px;
  text-align: center;
  font-weight: 600;
  margin-bottom: 1rem;
`

const VagaRequisitos = styled.div`
  background: #f8f9fa;
  padding: 1rem;
  border-radius: 8px;
  border-left: 4px solid #667eea;
`

const RequisitosTitle = styled.h4`
  color: #333;
  font-size: 0.9rem;
  margin-bottom: 0.5rem;
  text-transform: uppercase;
  letter-spacing: 0.5px;
`

const RequisitosText = styled.p`
  color: #666;
  font-size: 0.9rem;
  line-height: 1.5;
  margin: 0;
`

const VagaActions = styled.div`
  display: flex;
  gap: 1rem;
  margin-top: 1.5rem;
  flex-wrap: wrap;
`

const ActionButton = styled.button`
  padding: 0.6rem 1.2rem;
  border: none;
  border-radius: 6px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  font-size: 0.9rem;

  ${props => props.$primary ? `
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    color: white;
    
    &:hover {
      transform: translateY(-1px);
      box-shadow: 0 2px 10px rgba(102, 126, 234, 0.3);
    }
  ` : `
    background: transparent;
    color: #667eea;
    border: 2px solid #667eea;
    
    &:hover {
      background: #667eea;
      color: white;
    }
  `}
`

function Vaga({ vaga }) {
  const formatarSalario = (min, max) => {
    if (!min && !max) return 'Salário a combinar'
    if (min && max) return `R$ ${min.toLocaleString()} - R$ ${max.toLocaleString()}`
    if (min) return `A partir de R$ ${min.toLocaleString()}`
    if (max) return `Até R$ ${max.toLocaleString()}`
  }

  return (
    <VagaCard>
      <VagaHeader>
        <VagaTitulo>{vaga.titulo}</VagaTitulo>
        {vaga.nivel && <VagaNivel nivel={vaga.nivel}>{vaga.nivel}</VagaNivel>}
      </VagaHeader>

      <VagaInfo>
        <InfoItem>
          <InfoIcon>📍</InfoIcon>
          {vaga.localizacao}
        </InfoItem>
        {vaga.modalidade && (
          <InfoItem>
            <InfoIcon>💼</InfoIcon>
            {vaga.modalidade}
          </InfoItem>
        )}
      </VagaInfo>

      <VagaSalario>
        {formatarSalario(vaga.salarioMin, vaga.salarioMax)}
      </VagaSalario>

      {vaga.requisitos && (
        <VagaRequisitos>
          <RequisitosTitle>Requisitos</RequisitosTitle>
          <RequisitosText>{vaga.requisitos}</RequisitosText>
        </VagaRequisitos>
      )}

      <VagaActions>
        <ActionButton $primary>
          Candidatar-se
        </ActionButton>
        <ActionButton>
          Salvar Vaga
        </ActionButton>
      </VagaActions>
    </VagaCard>
  )
}

export default Vaga