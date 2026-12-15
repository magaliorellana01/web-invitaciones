import { MessageCircle } from 'lucide-react'
import { contacto } from '../data/contacto'
import { useAparecer } from '../hooks/useAparecer'
import { linkWhatsapp } from '../utils/whatsapp'
import './LlamadoFinal.css'

const MENSAJE_HACER = 'Hola! Quiero hacer mi invitación digital'

function LlamadoFinal() {
  const ref = useAparecer()

  return (
    <section id="contacto" className="seccion llamado">
      <div ref={ref} className="contenedor llamado__interno">
        <h2 className="aparecer">¿Tenés fecha? Armemos tu invitación</h2>
        <p className="llamado__texto aparecer" style={{ '--i': 1 }}>
          Contanos qué evento festejás y te ayudamos a elegir el modelo ideal.
        </p>
        <a
          className="boton llamado__boton aparecer"
          style={{ '--i': 2 }}
          href={linkWhatsapp(MENSAJE_HACER)}
          target="_blank"
          rel="noopener"
        >
          <MessageCircle size={20} aria-hidden="true" />
          Hablar por WhatsApp
        </a>
        <p className="llamado__mail aparecer" style={{ '--i': 3 }}>
          O escribinos a <a href={contacto.mail.link}>{contacto.mail.direccion}</a>
        </p>
      </div>
    </section>
  )
}

export default LlamadoFinal
