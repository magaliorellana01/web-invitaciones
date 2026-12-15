import { beneficios } from '../data/beneficios'
import { useAparecer } from '../hooks/useAparecer'
import './Beneficios.css'

function Beneficios() {
  const ref = useAparecer()

  return (
    <section id="beneficios" className="seccion seccion--alterna">
      <div className="contenedor">
        <div className="beneficios__cabecera">
          <p className="etiqueta">Por qué digital</p>
          <h2>Todo lo que una invitación de papel no puede</h2>
          <p className="beneficios__intro">
            Más práctica para vos, más linda para tus invitados.
          </p>
        </div>

        <ul ref={ref} className="beneficios__grilla">
          {beneficios.map(({ id, icono: Icono, titulo, texto }, i) => (
            <li key={id} className="beneficios__tarjeta aparecer" style={{ '--i': i }}>
              <span className="beneficios__icono">
                <Icono size={24} strokeWidth={1.5} aria-hidden="true" />
              </span>
              <h3>{titulo}</h3>
              <p>{texto}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export default Beneficios
