/*
 * Dati di contatto globali dello Studio.
 *
 * Modificando i tre valori qui sotto si aggiornano automaticamente navbar,
 * pagina Contatti, footer e collegamento WhatsApp in tutto il sito.
 */
export const STUDIO_EMAIL = 'studioTaurino@edi.com'
export const STUDIO_PHONE_PRIMARY = '099 477 5841'
export const STUDIO_PHONE_SECONDARY = '099 223 6695'

export const STUDIO_SOCIAL_LINKS = {
  facebook: 'https://www.facebook.com/studiotaurino?locale=it_IT',
  instagram: 'https://www.instagram.com/studiotaurino/',
  linkedin: 'https://it.linkedin.com/in/egidia-taurino-447949b8',
}

function phoneDigits(phone) {
  return phone.replace(/\D/g, '')
}

export function getPhoneHref(phone) {
  return `tel:+39${phoneDigits(phone)}`
}

export function getWhatsAppHref(phone = STUDIO_PHONE_PRIMARY) {
  return `https://wa.me/39${phoneDigits(phone)}`
}
