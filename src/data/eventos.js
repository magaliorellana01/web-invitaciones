// Tipos de evento. Cada uno tiene exactamente 3 modelos, uno por plan (ids de planes.js).
// - demo: link de la demo ("#" = todavía no disponible).
// - imagen (opcional): captura de la demo, p. ej. '/modelos/casamiento-premium.jpg'.
//   Si falta, se muestra una vista previa hecha con CSS.
const modelos = () => [
  { id: 'estandar', demo: '#' },
  { id: 'premium', demo: '#' },
  { id: 'pro', demo: '#' },
]

export const eventos = [
  { id: 'casamiento', nombre: 'Casamiento', festejado: 'Cami & Joaco', modelos: modelos() },
  { id: 'quince', nombre: '15 años', festejado: 'Martina · 15', modelos: modelos() },
  { id: 'infantil', nombre: 'Infantil', festejado: 'Valen cumple 5', modelos: modelos() },
  { id: 'cumpleanos', nombre: 'Cumpleaños', festejado: 'Laura · 40', modelos: modelos() },
]
