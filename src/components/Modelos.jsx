import { useEffect, useRef, useState } from 'react'
import { eventos } from '../data/eventos'
import { planes } from '../data/planes'
import Celular from './Celular'
import './Modelos.css'

const esDemoDisponible = (demo) => Boolean(demo) && demo !== '#'

function Modelos() {
  const [activo, setActivo] = useState(eventos[0].id)
  const tabsRef = useRef([])
  const carruselRef = useRef(null)
  const evento = eventos.find((e) => e.id === activo)

  // En celular, el carrusel arranca con el plan "más elegido" centrado.
  useEffect(() => {
    const carrusel = carruselRef.current
    if (!carrusel || !window.matchMedia('(max-width: 899px)').matches) return
    const elegido = carrusel.querySelector('[data-elegido="true"]')
    if (!elegido) return
    carrusel.scrollLeft = elegido.offsetLeft - (carrusel.clientWidth - elegido.clientWidth) / 2
  }, [activo])

  const alTeclar = (e, indice) => {
    const ultimo = eventos.length - 1
    let destino
    if (e.key === 'ArrowRight') destino = indice === ultimo ? 0 : indice + 1
    else if (e.key === 'ArrowLeft') destino = indice === 0 ? ultimo : indice - 1
    else if (e.key === 'Home') destino = 0
    else if (e.key === 'End') destino = ultimo
    else return
    e.preventDefault()
    setActivo(eventos[destino].id)
    tabsRef.current[destino]?.focus()
  }

  return (
    <section id="modelos" className="seccion modelos">
      <div className="contenedor modelos__cabecera">
        <p className="etiqueta">Elegí tu evento</p>
        <h2>Mirá cómo se ve tu invitación</h2>
        <p className="modelos__intro">
          Cuatro tipos de evento, tres modelos cada uno. Tocá un celular para ver la demo.
        </p>
      </div>

      <div className="modelos__tabs" role="tablist" aria-label="Tipo de evento">
        {eventos.map((e, i) => (
          <button
            key={e.id}
            ref={(el) => (tabsRef.current[i] = el)}
            type="button"
            role="tab"
            id={`tab-${e.id}`}
            aria-selected={e.id === activo}
            aria-controls="panel-modelos"
            tabIndex={e.id === activo ? 0 : -1}
            className="modelos__tab"
            onClick={() => setActivo(e.id)}
            onKeyDown={(ev) => alTeclar(ev, i)}
          >
            {e.nombre}
          </button>
        ))}
      </div>

      <div
        id="panel-modelos"
        role="tabpanel"
        aria-labelledby={`tab-${activo}`}
        className="modelos__panel"
      >
        <div key={activo} ref={carruselRef} className="modelos__lista">
          {evento.modelos.map((modelo) => {
            const plan = planes.find((p) => p.id === modelo.id)
            const disponible = esDemoDisponible(modelo.demo)
            const celular = (
              <Celular
                planId={plan.id}
                planNombre={plan.nombre}
                festejado={evento.festejado}
                evento={evento.nombre}
                imagen={modelo.imagen}
              />
            )
            return (
              <article
                key={modelo.id}
                className={`modelos__item${plan.masElegido ? ' modelos__item--elegido' : ''}`}
                data-elegido={plan.masElegido}
              >
                {disponible ? (
                  <a
                    className="modelos__enlace"
                    href={modelo.demo}
                    target="_blank"
                    rel="noopener"
                    tabIndex={-1}
                    aria-hidden="true"
                  >
                    {celular}
                  </a>
                ) : (
                  celular
                )}
                <h3 className="modelos__plan">{plan.nombre}</h3>
                <p className="modelos__desc">{plan.descripcion}</p>
                {disponible ? (
                  <a
                    className={`boton${plan.masElegido ? '' : ' boton--contorno'}`}
                    href={modelo.demo}
                    target="_blank"
                    rel="noopener"
                  >
                    Ver demo
                    <span className="solo-lectores"> de {plan.nombre}, {evento.nombre}</span>
                  </a>
                ) : (
                  <button
                    type="button"
                    className="boton boton--contorno modelos__deshabilitado"
                    disabled
                  >
                    Demo próximamente
                  </button>
                )}
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default Modelos
