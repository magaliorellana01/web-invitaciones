import Menu from './components/Menu'
import Hero from './components/Hero'
import Modelos from './components/Modelos'
import Beneficios from './components/Beneficios'
import Planes from './components/Planes'
import Preguntas from './components/Preguntas'
import LlamadoFinal from './components/LlamadoFinal'
import Footer from './components/Footer'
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
      </main>
      <Footer />
      <WhatsappFlotante />
    </>
  )
}

export default App
