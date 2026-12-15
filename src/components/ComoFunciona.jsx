import { pasos } from '../data/pasos'
import { useAparecer } from '../hooks/useAparecer'
import { linkWhatsapp } from '../utils/whatsapp'
import './ComoFunciona.css'

const MENSAJE_EMPEZAR = 'Hola! Quiero empezar mi invitación digital'

function ComoFunciona() {
  const ref = useAparecer()

  return (
    <section id="como-funciona" className="seccion">
      <div className="contenedor">
        <div className="pasos__cabecera">
          <p className="etiqueta">Simple y rápido</p>
          <h2>De la idea a tu invitación en 4 pasos</h2>
        </div>

        <ol ref={ref} className="pasos__lista">
          {pasos.map(({ id, numero, titulo, texto }, i) => (
            <li key={id} className="pasos__paso aparecer" style={{ '--i': i }}>
              <span className="pasos__numero" aria-hidden="true">
                {numero}
              </span>
              <div className="pasos__texto">
                <h3>{titulo}</h3>
                <p>{texto}</p>
              </div>
            </li>
          ))}
        </ol>

        <div className="pasos__cta">
          <a
            className="boton"
            href={linkWhatsapp(MENSAJE_EMPEZAR)}
            target="_blank"
            rel="noopener"
          >
            Empezar por WhatsApp
          </a>
        </div>
      </div>
    </section>
  )
}

export default ComoFunciona
