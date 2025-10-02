import React, { useState } from 'react'
import styled, { createGlobalStyle } from 'styled-components'
import Header from './components/Header'
import Hero from './components/Hero'
import FormularioVaga from './components/FormularioVaga'
import ListaVagas from './components/ListaVagas'

const GlobalStyle = createGlobalStyle`
  * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
  }

  body {
    font-family: 'Arial', sans-serif;
    background-color: #f5f5f5;
    color: #333;
  }
`

const Container = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
`

function App() {
  const [vagas, setVagas] = useState([
    {
      id: 1,
      titulo: 'Desenvolvedor Frontend',
      localizacao: 'São Paulo, SP',
      nivel: 'Pleno',
      modalidade: 'CLT',
      salarioMin: 5000,
      salarioMax: 8000,
      requisitos: 'React, JavaScript, CSS'
    },
    {
      id: 2,
      titulo: 'Desenvolvedor Backend',
      localizacao: 'Rio de Janeiro, RJ',
      nivel: 'Sênior',
      modalidade: 'PJ',
      salarioMin: 8000,
      salarioMax: 12000,
      requisitos: 'Node.js, Python, MongoDB'
    }
  ])

  const adicionarVaga = (novaVaga) => {
    const vagaComId = {
      ...novaVaga,
      id: Date.now()
    }
    setVagas([...vagas, vagaComId])
  }

  return (
    <>
      <GlobalStyle />
      <Header />
      <Hero />
      <Container>
        <FormularioVaga onAdicionarVaga={adicionarVaga} />
        <ListaVagas vagas={vagas} />
      </Container>
    </>
  )
}

export default App