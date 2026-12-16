// Datos de contacto. Número de WhatsApp de OESTACK (con código de país, sin + ni espacios).
// Si hace falta otro número (pruebas), se puede pisar con la variable VITE_WHATSAPP en .env.
const WHATSAPP_OESTACK = '5491178149507'
const whatsappNumero = import.meta.env.VITE_WHATSAPP || WHATSAPP_OESTACK

export const contacto = {
  whatsapp: {
    numero: whatsappNumero,
    link: whatsappNumero ? `https://wa.me/${whatsappNumero}` : '#',
  },
  instagram: {
    usuario: '@oestack_',
    link: 'https://instagram.com/oestack_',
  },
  mail: {
    direccion: 'oestack.solutions@gmail.com',
    link: 'mailto:oestack.solutions@gmail.com',
  },
  web: {
    texto: 'oestack.com',
    link: 'https://oestack.com',
  },
}
