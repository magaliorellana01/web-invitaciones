import Menu from './components/Menu'
import Hero from './components/Hero'
import Modelos from './components/Modelos'
import Beneficios from './components/Beneficios'

function App() {
  return (
    <>
      <Menu />
      <main id="contenido">
        <Hero />
        <Modelos />
        <Beneficios />
        {/*
          Orden previsto de lo que falta:
          Cómo funciona, Planes (#planes), Preguntas frecuentes (#preguntas),
          Llamado final, Footer
        */}
      </main>
    </>
  )
}

export default App
