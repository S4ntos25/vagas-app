import React, { useState } from 'react'
import styled from 'styled-components'

const FormSection = styled.section`
  background: white;
  border-radius: 12px;
  padding: 2rem;
  margin: 3rem 0;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
  border: 1px solid #e0e0e0;
`

const FormTitle = styled.h2`
  color: #333;
  margin-bottom: 1.5rem;
  font-size: 1.8rem;
  text-align: center;
`

const Form = styled.form`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 1.5rem;
`

const FormGroup = styled.div`
  display: flex;
  flex-direction: column;
`

const Label = styled.label`
  font-weight: 600;
  margin-bottom: 0.5rem;
  color: #555;
  font-size: 0.9rem;
`

const Input = styled.input`
  padding: 0.75rem;
  border: 2px solid #e0e0e0;
  border-radius: 8px;
  font-size: 1rem;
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

const Select = styled.select`
  padding: 0.75rem;
  border: 2px solid #e0e0e0;
  border-radius: 8px;
  font-size: 1rem;
  background: white;
  transition: all 0.3s ease;

  &:focus {
    outline: none;
    border-color: #667eea;
    box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
  }
`

const TextArea = styled.textarea`
  padding: 0.75rem;
  border: 2px solid #e0e0e0;
  border-radius: 8px;
  font-size: 1rem;
  min-height: 100px;
  resize: vertical;
  font-family: inherit;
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

const SubmitButton = styled.button`
  grid-column: 1 / -1;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  border: none;
  padding: 1rem 2rem;
  font-size: 1.1rem;
  font-weight: 600;
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.3s ease;
  margin-top: 1rem;

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 4px 15px rgba(102, 126, 234, 0.3);
  }

  &:active {
    transform: translateY(0);
  }
`

const SalaryGroup = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1rem;
`

function FormularioVaga({ onAdicionarVaga }) {
  const [formData, setFormData] = useState({
    titulo: '',
    localizacao: '',
    nivel: '',
    modalidade: '',
    salarioMin: '',
    salarioMax: '',
    requisitos: ''
  })

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    
    if (!formData.titulo || !formData.localizacao || !formData.nivel) {
      alert('Por favor, preencha todos os campos obrigatórios.')
      return
    }

    onAdicionarVaga({
      ...formData,
      salarioMin: parseFloat(formData.salarioMin) || 0,
      salarioMax: parseFloat(formData.salarioMax) || 0
    })

    setFormData({
      titulo: '',
      localizacao: '',
      nivel: '',
      modalidade: '',
      salarioMin: '',
      salarioMax: '',
      requisitos: ''
    })

    alert('Vaga cadastrada com sucesso!')
  }

  return (
    <FormSection id="formulario-vaga">
      <FormTitle>Cadastrar Nova Vaga</FormTitle>
      <Form onSubmit={handleSubmit}>
        <FormGroup>
          <Label htmlFor="titulo">Título da Vaga *</Label>
          <Input
            type="text"
            id="titulo"
            name="titulo"
            value={formData.titulo}
            onChange={handleChange}
            placeholder="Ex: Desenvolvedor Frontend"
            required
          />
        </FormGroup>

        <FormGroup>
          <Label htmlFor="localizacao">Localização *</Label>
          <Input
            type="text"
            id="localizacao"
            name="localizacao"
            value={formData.localizacao}
            onChange={handleChange}
            placeholder="Ex: São Paulo, SP"
            required
          />
        </FormGroup>

        <FormGroup>
          <Label htmlFor="nivel">Nível *</Label>
          <Select
            id="nivel"
            name="nivel"
            value={formData.nivel}
            onChange={handleChange}
            required
          >
            <option value="">Selecione o nível</option>
            <option value="Júnior">Júnior</option>
            <option value="Pleno">Pleno</option>
            <option value="Sênior">Sênior</option>
          </Select>
        </FormGroup>

        <FormGroup>
          <Label htmlFor="modalidade">Modalidade</Label>
          <Select
            id="modalidade"
            name="modalidade"
            value={formData.modalidade}
            onChange={handleChange}
          >
            <option value="">Selecione a modalidade</option>
            <option value="CLT">CLT</option>
            <option value="PJ">PJ</option>
            <option value="Estágio">Estágio</option>
            <option value="Freelancer">Freelancer</option>
          </Select>
        </FormGroup>

        <FormGroup>
          <Label>Faixa Salarial (R$)</Label>
          <SalaryGroup>
            <Input
              type="number"
              name="salarioMin"
              value={formData.salarioMin}
              onChange={handleChange}
              placeholder="Salário mínimo"
              min="0"
            />
            <Input
              type="number"
              name="salarioMax"
              value={formData.salarioMax}
              onChange={handleChange}
              placeholder="Salário máximo"
              min="0"
            />
          </SalaryGroup>
        </FormGroup>

        <FormGroup>
          <Label htmlFor="requisitos">Requisitos</Label>
          <TextArea
            id="requisitos"
            name="requisitos"
            value={formData.requisitos}
            onChange={handleChange}
            placeholder="Descreva os requisitos da vaga..."
          />
        </FormGroup>

        <SubmitButton type="submit">
          Cadastrar Vaga
        </SubmitButton>
      </Form>
    </FormSection>
  )
}

export default FormularioVaga