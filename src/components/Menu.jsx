import { useEffect, useRef, useState } from 'react'
import { Menu as IconoMenu, X } from 'lucide-react'
import { linkWhatsapp } from '../utils/whatsapp'
import logoCompleto from '../assets/logo-png.png'
import logoPilas from '../assets/pilas-png.png'
import './Menu.css'

const enlaces = [
  { href: '#modelos', texto: 'Modelos' },
  { href: '#beneficios', texto: 'Beneficios' },
  { href: '#planes', texto: 'Planes' },
  { href: '#preguntas', texto: 'Preguntas' },
]

function Menu() {
  const [abierto, setAbierto] = useState(false)
  const [conSombra, setConSombra] = useState(false)
  const headerRef = useRef(null)
  const botonRef = useRef(null)

  useEffect(() => {
    const alScroll = () => setConSombra(window.scrollY > 10)
    alScroll()
    window.addEventListener('scroll', alScroll, { passive: true })
    return () => window.removeEventListener('scroll', alScroll)
  }, [])

  useEffect(() => {
    if (!abierto) return

    const alTeclar = (e) => {
      if (e.key === 'Escape') {
        setAbierto(false)
        botonRef.current?.focus()
      }
    }
    const alTocarFuera = (e) => {
      if (headerRef.current && !headerRef.current.contains(e.target)) setAbierto(false)
    }
    const alRedimensionar = () => {
      if (window.matchMedia('(min-width: 900px)').matches) setAbierto(false)
    }

    document.body.style.overflow = 'hidden'
    document.addEventListener('keydown', alTeclar)
    document.addEventListener('pointerdown', alTocarFuera)
    window.addEventListener('resize', alRedimensionar)
    return () => {
      document.body.style.overflow = ''
      document.removeEventListener('keydown', alTeclar)
      document.removeEventListener('pointerdown', alTocarFuera)
      window.removeEventListener('resize', alRedimensionar)
    }
  }, [abierto])

  const cerrar = () => setAbierto(false)

  return (
    <>
      <a className="saltar" href="#contenido">
        Saltar al contenido
      </a>
      <header
        ref={headerRef}
        className={`menu${conSombra ? ' menu--sombra' : ''}${abierto ? ' menu--abierto' : ''}`}
      >
        <div className="contenedor menu__interno">
          <a className="menu__logo" href="#" onClick={cerrar} aria-label="OESTACK invitaciones, ir al inicio">
            <picture>
              <source media="(min-width: 900px)" srcSet={logoCompleto} />
              <img className="menu__logo-img" src={logoPilas} alt="" />
            </picture>
            <em>· invitaciones</em>
          </a>

          <button
            ref={botonRef}
            type="button"
            className="menu__toggle"
            aria-label={abierto ? 'Cerrar menú' : 'Abrir menú'}
            aria-expanded={abierto}
            aria-controls="menu-principal"
            onClick={() => setAbierto((v) => !v)}
          >
            {abierto ? <X size={24} aria-hidden="true" /> : <IconoMenu size={24} aria-hidden="true" />}
          </button>

          <nav id="menu-principal" className="menu__nav" aria-label="Principal">
            <ul className="menu__links">
              {enlaces.map((e) => (
                <li key={e.href}>
                  <a href={e.href} onClick={cerrar}>
                    {e.texto}
                  </a>
                </li>
              ))}
            </ul>
            <a
              className="boton menu__cta"
              href={linkWhatsapp()}
              target="_blank"
              rel="noopener"
              onClick={cerrar}
            >
              Pedí la tuya
            </a>
          </nav>
        </div>
      </header>
    </>
  )
}

export default Menu
