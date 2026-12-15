// Tipos de evento. Cada uno tiene exactamente 3 modelos, uno por plan (ids de planes.js).
// Reemplazar los "#" por los links de demo reales.
const modelos = () => [
  { id: 'estandar', demo: '#' },
  { id: 'premium', demo: '#' },
  { id: 'pro', demo: '#' },
]

export const eventos = [
  { id: 'casamiento', nombre: 'Casamientos', modelos: modelos() },
  { id: 'quince', nombre: '15 años', modelos: modelos() },
  { id: 'infantil', nombre: 'Infantiles', modelos: modelos() },
  { id: 'cumpleanos', nombre: 'Cumpleaños', modelos: modelos() },
]
