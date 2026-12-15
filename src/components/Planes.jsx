import { Check } from 'lucide-react'
import { planes, formatearPrecio } from '../data/planes'
import { useAparecer } from '../hooks/useAparecer'
import { linkWhatsapp } from '../utils/whatsapp'
import './Planes.css'

function Planes() {
  const ref = useAparecer()

  return (
    <section id="planes" className="seccion seccion--alterna">
      <div className="contenedor">
        <div className="planes__cabecera">
          <p className="etiqueta">Planes</p>
          <h2>Elegí tu plan</h2>
          <p className="planes__intro">
            Pago único, sin mensualidades. Precios en pesos argentinos.
          </p>
        </div>

        <div ref={ref} className="planes__grilla">
          {planes.map((plan, i) => {
            const precio = formatearPrecio(plan.precio)
            const mensaje = `Hola! Quiero el plan ${plan.nombre} (${precio}) para mi invitación`
            return (
              <article
                key={plan.id}
                className={`planes__tarjeta aparecer${plan.masElegido ? ' planes__tarjeta--elegida' : ''}`}
                style={{ '--i': i }}
              >
                {plan.masElegido && <span className="planes__pildora">Más elegido</span>}
                <h3>{plan.nombre}</h3>
                <p className="planes__precio">{precio}</p>
                <ul className="planes__lista">
                  {plan.incluye.map((item) => (
                    <li key={item}>
                      <Check size={16} strokeWidth={2} aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <a
                  className={`boton${plan.masElegido ? ' planes__boton--elegido' : ' boton--contorno'}`}
                  href={linkWhatsapp(mensaje)}
                  target="_blank"
                  rel="noopener"
                >
                  Quiero el {plan.nombre}
                </a>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default Planes
