import { useEffect, useState } from 'react'
import { linkWhatsapp } from '../utils/whatsapp'
import './Hero.css'

// 'placeholder' | 'imagen' | 'video'
// imagen: requiere public/hero/hero.jpg — video: requiere public/hero/hero.mp4 y hero.jpg (poster)
const HERO_MEDIA = 'placeholder'

const consultaReducida = '(prefers-reduced-motion: reduce)'

function useMovimientoReducido() {
  const [reducido, setReducido] = useState(
    () => typeof window !== 'undefined' && window.matchMedia(consultaReducida).matches,
  )
  useEffect(() => {
    const mq = window.matchMedia(consultaReducida)
    const alCambiar = (e) => setReducido(e.matches)
    mq.addEventListener('change', alCambiar)
    return () => mq.removeEventListener('change', alCambiar)
  }, [])
  return reducido
}

function Medio() {
  const reducido = useMovimientoReducido()

  if (HERO_MEDIA === 'video') {
    // Con movimiento reducido se muestra solo el poster, sin reproducir ni descargar el video.
    return reducido ? (
      <img className="hero__media" src="/hero/hero.jpg" alt="" aria-hidden="true" />
    ) : (
      <video
        className="hero__media"
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        poster="/hero/hero.jpg"
        aria-hidden="true"
      >
        <source src="/hero/hero.mp4" type="video/mp4" />
      </video>
    )
  }

  if (HERO_MEDIA === 'imagen') {
    return (
      <img
        className="hero__media"
        src="/hero/hero.jpg"
        alt="Invitación digital de OESTACK abierta en un celular"
        loading="eager"
        fetchPriority="high"
      />
    )
  }

  return (
    <div className="hero__media hero__placeholder">
      <p>Acá va el video o la foto</p>
    </div>
  )
}

function Hero() {
  return (
    <section id="inicio" className="hero seccion--alterna">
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

        <div className="hero__arco">
          <Medio />
        </div>
      </div>
    </section>
  )
}

export default Hero
