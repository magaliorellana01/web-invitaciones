import Menu from './components/Menu'
import Hero from './components/Hero'
import Modelos from './components/Modelos'
import Beneficios from './components/Beneficios'
import Planes from './components/Planes'

function App() {
  return (
    <>
      <Menu />
      <main id="contenido">
        <Hero />
        <Modelos />
        <Beneficios />
        <Planes />
        {/*
          Orden previsto de lo que falta:
          Preguntas frecuentes (#preguntas),
          Llamado final, Footer
        */}
      </main>
    </>
  )
}

export default App
