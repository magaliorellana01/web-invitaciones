import Menu from './components/Menu'
import Hero from './components/Hero'
import Modelos from './components/Modelos'
import Beneficios from './components/Beneficios'
import ComoFunciona from './components/ComoFunciona'
import Planes from './components/Planes'

function App() {
  return (
    <>
      <Menu />
      <main id="contenido">
        <Hero />
        <Modelos />
        <Beneficios />
        <ComoFunciona />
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
