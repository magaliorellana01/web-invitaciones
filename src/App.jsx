import Menu from './components/Menu'
import Hero from './components/Hero'
import Modelos from './components/Modelos'
import Beneficios from './components/Beneficios'
import Planes from './components/Planes'
import Preguntas from './components/Preguntas'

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
        {/*
          Orden previsto de lo que falta:
          Llamado final, Footer
        */}
      </main>
    </>
  )
}

export default App
