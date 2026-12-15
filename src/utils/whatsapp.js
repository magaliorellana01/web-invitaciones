import { contacto } from '../data/contacto'

export const MENSAJE_WHATSAPP = 'Hola! Quiero consultar por una invitación digital'

// Link de WhatsApp con mensaje armado. Si no hay número cargado (VITE_WHATSAPP), devuelve "#".
export const linkWhatsapp = (mensaje = MENSAJE_WHATSAPP) =>
  contacto.whatsapp.numero
    ? `${contacto.whatsapp.link}?text=${encodeURIComponent(mensaje)}`
    : '#'
