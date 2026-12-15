import Menu from './components/Menu'
import Hero from './components/Hero'

function App() {
  return (
    <>
      <Menu />
      <main id="contenido">
        <Hero />
        {/*
          Orden previsto de secciones (se agregan en tareas siguientes):
          1. Hero (listo)
          2. Modelos (#modelos)
          3. Qué incluye (#incluye)
          4. Planes (#planes)
          5. Preguntas frecuentes (#preguntas)
          6. Contacto
          7. Pie de página
        */}
      </main>
    </>
  )
}

export default App
