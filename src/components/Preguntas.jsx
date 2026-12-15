import { Plus } from 'lucide-react'
import { preguntas, faqJsonLd } from '../data/preguntas'
import { useAparecer } from '../hooks/useAparecer'
import { linkWhatsapp } from '../utils/whatsapp'
import './Preguntas.css'

const MENSAJE_CONSULTA = 'Hola! Tengo una consulta sobre las invitaciones digitales'

// "<" escapado para que ningún texto pueda cerrar el <script>
const jsonLd = JSON.stringify(faqJsonLd).replace(/</g, '\u003c')

function Preguntas() {
  const ref = useAparecer()

  return (
    <section id="preguntas" className="seccion seccion--alterna">
      <div className="contenedor">
        <div className="preguntas__cabecera">
          <p className="etiqueta">Dudas</p>
          <h2>Preguntas frecuentes</h2>
        </div>

        <div ref={ref} className="preguntas__lista">
          {preguntas.map(({ pregunta, respuesta }, i) => (
            <details key={pregunta} className="preguntas__item aparecer" style={{ '--i': i }}>
              <summary>
                <span>{pregunta}</span>
                <Plus size={22} strokeWidth={1.5} aria-hidden="true" />
              </summary>
              <p>{respuesta}</p>
            </details>
          ))}
        </div>

        <div className="preguntas__cta">
          <p>¿Te quedó otra duda?</p>
          <a
            className="boton boton--contorno"
            href={linkWhatsapp(MENSAJE_CONSULTA)}
            target="_blank"
            rel="noopener"
          >
            Preguntanos por WhatsApp
          </a>
        </div>
      </div>

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd }} />
    </section>
  )
}

export default Preguntas
