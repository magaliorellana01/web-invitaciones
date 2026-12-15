import Menu from './components/Menu'
import Hero from './components/Hero'
import Modelos from './components/Modelos'
import Beneficios from './components/Beneficios'
import Planes from './components/Planes'
import Preguntas from './components/Preguntas'
import LlamadoFinal from './components/LlamadoFinal'
import WhatsappFlotante from './components/WhatsappFlotante'

function App() {
  return (
    <>
      <Menu />
      <main id="contenido">
        <Hero />
        <Modelos />
        <Beneficios />
        <Planes />
        <Preguntas />
        <LlamadoFinal />
        {/*
          Pendiente: Footer
        */}
      </main>
      <WhatsappFlotante />
    </>
  )
}

export default App
