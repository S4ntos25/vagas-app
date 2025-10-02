import React from 'react'
import styled from 'styled-components'

const HeroSection = styled.section`
  background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
  color: white;
  padding: 4rem 0;
  text-align: center;
`

const HeroContent = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
`

const HeroTitle = styled.h1`
  font-size: 3rem;
  font-weight: bold;
  margin-bottom: 1rem;
  text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.3);

  @media (max-width: 768px) {
    font-size: 2rem;
  }
`

const HeroSubtitle = styled.p`
  font-size: 1.2rem;
  margin-bottom: 2rem;
  opacity: 0.9;
  max-width: 600px;
  margin-left: auto;
  margin-right: auto;

  @media (max-width: 768px) {
    font-size: 1rem;
  }
`

const HeroButton = styled.button`
  background: white;
  color: #f5576c;
  border: none;
  padding: 1rem 2rem;
  font-size: 1.1rem;
  font-weight: bold;
  border-radius: 50px;
  cursor: pointer;
  transition: all 0.3s ease;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2);

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 6px 20px rgba(0, 0, 0, 0.3);
  }

  &:active {
    transform: translateY(0);
  }
`

function Hero() {
  const scrollToForm = () => {
    const formElement = document.querySelector('#formulario-vaga');
    if (formElement) {
      formElement.scrollIntoView({ behavior: 'smooth' });
    }
  }

  return (
    <HeroSection>
      <HeroContent>
        <HeroTitle>Encontre sua Vaga dos Sonhos</HeroTitle>
        <HeroSubtitle>
          Conectamos talentos com as melhores oportunidades do mercado. 
          Cadastre sua vaga ou encontre a posição perfeita para você.
        </HeroSubtitle>
        <HeroButton onClick={scrollToForm}>
          Cadastrar Vaga
        </HeroButton>
      </HeroContent>
    </HeroSection>
  )
}

export default Hero