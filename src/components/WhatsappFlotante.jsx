import { useEffect, useState } from 'react'
import { MessageCircle } from 'lucide-react'
import { linkWhatsapp } from '../utils/whatsapp'
import './WhatsappFlotante.css'

const MENSAJE = 'Hola! Quiero consultar por una invitación digital'

// Visible tras pasar el Hero y mientras el Llamado final (#contacto) no está en pantalla.
function WhatsappFlotante() {
  const [heroVisible, setHeroVisible] = useState(true)
  const [contactoVisible, setContactoVisible] = useState(false)

  useEffect(() => {
    const hero = document.getElementById('inicio')
    const contacto = document.getElementById('contacto')
    const observadores = []

    const observar = (nodo, setter) => {
      if (!nodo) return
      const o = new IntersectionObserver(([e]) => setter(e.isIntersecting))
      o.observe(nodo)
      observadores.push(o)
    }
    observar(hero, setHeroVisible)
    observar(contacto, setContactoVisible)

    if (!hero) setHeroVisible(false)
    return () => observadores.forEach((o) => o.disconnect())
  }, [])

  const href = linkWhatsapp(MENSAJE)
  if (href === '#') return null

  const visible = !heroVisible && !contactoVisible

  return (
    <a
      className={`wa-flotante${visible ? ' wa-flotante--visible' : ''}`}
      href={href}
      target="_blank"
      rel="noopener"
      aria-label="Escribinos por WhatsApp"
    >
      <MessageCircle size={26} aria-hidden="true" />
    </a>
  )
}

export default WhatsappFlotante
