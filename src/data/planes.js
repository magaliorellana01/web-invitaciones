// Fuente única de precios y textos de planes. Los componentes leen de acá.
export const planes = [
  {
    id: 'estandar',
    nombre: 'Estándar',
    precio: 30000,
    moneda: 'ARS',
    masElegido: false,
    descripcion: 'Lo esencial para una invitación linda y funcional.',
    incluye: [
      'Diseño a partir de un modelo a elección',
      'Fecha, hora y lugar del evento',
      'Link para compartir por WhatsApp',
      'Botón de ubicación en el mapa',
    ],
  },
  {
    id: 'premium',
    nombre: 'Premium',
    precio: 50000,
    moneda: 'ARS',
    masElegido: true,
    descripcion: 'El equilibrio ideal entre detalle y practicidad.',
    incluye: [
      'Todo lo del plan Estándar',
      'Confirmación de asistencia por WhatsApp',
      'Cuenta regresiva al evento',
      'Galería de fotos',
      'Música de fondo',
    ],
  },
  {
    id: 'pro',
    nombre: 'Pro',
    precio: 70000,
    moneda: 'ARS',
    masElegido: false,
    descripcion: 'La experiencia más completa y personalizada.',
    incluye: [
      'Todo lo del plan Premium',
      'Diseño personalizado a tu estilo',
      'Lista de regalos o datos para transferencia',
      'Sección de código de vestimenta y tips',
      'Prioridad en los tiempos de entrega',
    ],
  },
]

export const formatearPrecio = (valor) =>
  new Intl.NumberFormat('es-AR', {
    style: 'currency',
    currency: 'ARS',
    maximumFractionDigits: 0,
  }).format(valor)
