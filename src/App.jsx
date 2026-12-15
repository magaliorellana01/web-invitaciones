import Menu from './components/Menu'
import Hero from './components/Hero'
import Modelos from './components/Modelos'
import Beneficios from './components/Beneficios'
import ComoFunciona from './components/ComoFunciona'

function App() {
  return (
    <>
      <Menu />
      <main id="contenido">
        <Hero />
        <Modelos />
        <Beneficios />
        <ComoFunciona />
        {/*
          Orden previsto de lo que falta:
          Planes (#planes), Preguntas frecuentes (#preguntas),
          Llamado final, Footer
        */}
      </main>
    </>
  )
}

export default App
