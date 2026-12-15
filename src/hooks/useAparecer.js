import { useEffect, useRef } from 'react'

/**
 * Animación de entrada al aparecer en pantalla (reutilizable).
 * Uso: const ref = useAparecer(); <div ref={ref}> ... hijos con className="aparecer" y style={{ '--i': n }}
 * Sin JS, con movimiento reducido o sin IntersectionObserver, el contenido se ve siempre.
 * Los estilos están en src/styles/base.css ([data-aparecer] / .aparecer).
 */
export function useAparecer({ umbral = 0.15 } = {}) {
  const ref = useRef(null)

  useEffect(() => {
    const nodo = ref.current
    if (
      !nodo ||
      !('IntersectionObserver' in window) ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return
    }

    nodo.dataset.aparecer = 'oculto'
    const observador = new IntersectionObserver(
      ([entrada]) => {
        if (entrada.isIntersecting) {
          nodo.dataset.aparecer = 'visible'
          observador.disconnect()
        }
      },
      { threshold: umbral },
    )
    observador.observe(nodo)

    return () => {
      observador.disconnect()
      delete nodo.dataset.aparecer
    }
  }, [umbral])

  return ref
}
