// Fuente única de precios y textos de planes. Los componentes leen de acá.
export const planes = [
  {
    id: 'estandar',
    nombre: 'Estándar',
    precio: 30000,
    moneda: 'ARS',
    masElegido: false,
    descripcion: 'Lo esencial, simple y lindo',
    incluye: [
      'Hasta 5 secciones',
      'Diseño personalizado',
      'Confirmación de asistencia por WhatsApp',
      'Ubicación con Google Maps',
      'Adaptable a celulares y computadoras',
      'Link para compartir',
    ],
  },
  {
    id: 'premium',
    nombre: 'Premium',
    precio: 50000,
    moneda: 'ARS',
    masElegido: true,
    descripcion: 'Fotos, música y cuenta regresiva',
    incluye: [
      'Todo lo del Estándar',
      'Hasta 8 secciones',
      'Cuenta regresiva',
      'Galería de fotos',
      'Botón para agendar en el calendario',
      'Música de fondo con control',
      'Animaciones suaves',
      'Links a playlist e Instagram',
    ],
  },
  {
    id: 'pro',
    nombre: 'Pro',
    precio: 70000,
    moneda: 'ARS',
    masElegido: false,
    descripcion: 'Personalizada para cada invitado',
    incluye: [
      'Todo lo del Premium',
      'Tarjeta con el nombre de cada invitado',
      'Formulario de confirmación (menú, mensaje y canción)',
      'Panel de invitados y confirmaciones',
      'Cronograma, hospedaje y buscador de mesa',
      'Regalo en dinero con pasarela de pagos',
      'Álbum de fotos por QR',
    ],
  },
]

// Ej.: 30000 -> "$30.000"
export const formatearPrecio = (valor) =>
  new Intl.NumberFormat('es-AR', {
    style: 'currency',
    currency: 'ARS',
    maximumFractionDigits: 0,
  })
    .format(valor)
    .replace(/\s/g, '')
