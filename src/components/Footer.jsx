import { Globe, Mail, MessageCircle } from 'lucide-react'
import { eventos } from '../data/eventos'
import { contacto } from '../data/contacto'
import { linkWhatsapp } from '../utils/whatsapp'
import logoNegativo from '../assets/logo-negativo.png'
import './Footer.css'

const informacion = [
  { href: '#beneficios', texto: 'Beneficios' },
  { href: '#planes', texto: 'Planes' },
  { href: '#preguntas', texto: 'Preguntas frecuentes' },
]

// lucide-react ya no trae logos de marcas: ícono de Instagram propio, mismo estilo de trazo.
function IconoInstagram({ size = 16 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="2" y="2" width="20" height="20" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.6" fill="currentColor" />
    </svg>
  )
}

function Footer() {
  const whatsapp = linkWhatsapp()
  const anio = new Date().getFullYear()

  return (
    <footer className="pie">
      <div className="contenedor">
        <div className="pie__grilla">
          <div className="pie__marca">
            <p className="pie__logo">
              <img className="pie__logo-img" src={logoNegativo} alt="OESTACK" />
              <em>· invitaciones</em>
            </p>
            <p className="pie__lema">
              Invitaciones digitales para casamientos, 15 años y cumpleaños.
            </p>
          </div>

          <nav aria-label="Eventos">
            <h2 className="pie__titulo">Eventos</h2>
            <ul>
              {eventos.map((e) => (
                <li key={e.id}>
                  <a href="#modelos">{e.nombre}</a>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Información">
            <h2 className="pie__titulo">Información</h2>
            <ul>
              {informacion.map((l) => (
                <li key={l.href}>
                  <a href={l.href}>{l.texto}</a>
                </li>
              ))}
            </ul>
          </nav>

          <nav className="pie__contacto" aria-label="Contacto">
            <h2 className="pie__titulo">Contacto</h2>
            <ul>
              {whatsapp !== '#' && (
                <li>
                  <a href={whatsapp} target="_blank" rel="noopener">
                    <MessageCircle size={16} aria-hidden="true" />
                    WhatsApp
                  </a>
                </li>
              )}
              <li>
                <a href={contacto.instagram.link} target="_blank" rel="noopener">
                  <IconoInstagram />
                  {contacto.instagram.usuario}
                </a>
              </li>
              <li>
                <a className="pie__mail" href={contacto.mail.link}>
                  <Mail size={16} aria-hidden="true" />
                  {contacto.mail.direccion}
                </a>
              </li>
              <li>
                <a href={contacto.web.link} target="_blank" rel="noopener">
                  <Globe size={16} aria-hidden="true" />
                  {contacto.web.texto}
                </a>
              </li>
            </ul>
          </nav>
        </div>

        <div className="pie__base">
          <p>© {anio} OESTACK · Buenos Aires, Argentina</p>
          <a href="#inicio">Volver arriba ↑</a>
        </div>
      </div>
    </footer>
  )
}

export default Footer
