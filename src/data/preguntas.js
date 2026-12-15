import { CUOTAS } from './planes.js'

export const preguntas = [
  {
    pregunta: '¿Cuánto tarda en estar lista?',
    respuesta: 'Entre 3 y 5 días hábiles desde que nos pasás todos los datos y las fotos.',
  },
  {
    pregunta: '¿Puedo pedir cambios?',
    respuesta:
      'Sí. Incluye hasta 2 rondas de cambios antes de publicarla. Si después cambia el horario o el lugar, lo actualizamos sin costo.',
  },
  {
    pregunta: '¿Cómo la comparto con mis invitados?',
    respuesta:
      'Te damos un link que podés mandar por WhatsApp, Instagram o mail. Se abre directo, sin descargar nada.',
  },
  {
    pregunta: '¿Mis invitados tienen que instalar algo?',
    respuesta: 'No. Se abre en el navegador de cualquier celular o computadora.',
  },
  {
    pregunta: '¿Cuánto tiempo queda online?',
    respuesta: 'Queda publicada hasta 3 meses después del evento.',
  },
  {
    pregunta: '¿Cómo se paga?',
    respuesta: `Con una seña del 50% arrancamos, y el resto lo abonás antes de publicarla. Podés pagar por transferencia, en efectivo o con tarjeta en ${CUOTAS} cuotas fijas (con recargo).`,
  },
  {
    pregunta: '¿Puedo usar mis fotos y mi música?',
    respuesta:
      'Sí. En los planes Premium y Pro sumamos tus fotos y la canción que elijas.',
  },
  {
    pregunta: '¿Hacen invitaciones para otros eventos?',
    respuesta:
      'Sí: bautismos, baby showers, egresos y más. Escribinos y lo armamos.',
  },
]

// Datos estructurados schema.org FAQPage, generados desde las mismas preguntas.
export const faqJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: preguntas.map(({ pregunta, respuesta }) => ({
    '@type': 'Question',
    name: pregunta,
    acceptedAnswer: { '@type': 'Answer', text: respuesta },
  })),
}
