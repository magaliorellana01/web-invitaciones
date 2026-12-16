import { useEffect, useState } from 'react'
import { linkWhatsapp } from '../utils/whatsapp'
import './Hero.css'

const SIN_MOVIMIENTO = '(prefers-reduced-motion: reduce)'

// El video de fondo se monta recién cuando la página terminó de cargar (para no competir con
// el texto), y no se monta con "reducir movimiento" ni con ahorro de datos.
function useVideoDeFondo() {
  const [listo, setListo] = useState(false)

  useEffect(() => {
    const ahorro = navigator.connection?.saveData
    if (ahorro || window.matchMedia(SIN_MOVIMIENTO).matches) return

    const mq = window.matchMedia(SIN_MOVIMIENTO)
    const alCambiar = (e) => e.matches && setListo(false)
    mq.addEventListener('change', alCambiar)

    const activar = () => setListo(true)
    if (document.readyState === 'complete') activar()
    else window.addEventListener('load', activar, { once: true })

    return () => {
      mq.removeEventListener('change', alCambiar)
      window.removeEventListener('load', activar)
    }
  }, [])

  return listo
}

function Hero() {
  const videoListo = useVideoDeFondo()

  return (
    <section id="inicio" className="hero">
      {videoListo && (
        <video
          className="hero__video"
          src="/hero/hero.mp4"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          aria-hidden="true"
          tabIndex={-1}
        />
      )}
      <div className="hero__velo" aria-hidden="true" />

      <div className="contenedor hero__interno">
        <div className="hero__texto">
          <p className="etiqueta">Invitaciones digitales</p>
          <h1>Tu evento empieza con una invitación que emociona</h1>
          <p className="hero__bajada">
            Casamientos, 15 años y cumpleaños. Se abre en el celular, se comparte por WhatsApp y
            confirma asistencia.
          </p>
          <div className="hero__botones">
            <a className="boton" href="#modelos">
              Ver modelos
            </a>
            <a
              className="boton boton--contorno"
              href={linkWhatsapp()}
              target="_blank"
              rel="noopener"
            >
              Consultar por WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
