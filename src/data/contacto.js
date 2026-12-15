// Datos de contacto. El número de WhatsApp viene de la variable VITE_WHATSAPP (.env).
const whatsappNumero = import.meta.env.VITE_WHATSAPP || ''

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
