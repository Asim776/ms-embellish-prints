/**
 * Central place for brand details and contact links.
 * 👉 Replace WHATSAPP_NUMBER with the real number (international format, digits only).
 */
export const WHATSAPP_NUMBER = '923410540938' // e.g. "919876543210"

export const SOCIALS = {
  instagram: 'https://instagram.com/msembellishprints',
  facebook: 'https://facebook.com/msembellishprints',
}

/**
 * Build a WhatsApp deep link with a pre-filled message.
 * Works on both mobile and desktop via wa.me.
 */
export function whatsappLink(message: string) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`
}

export const DEFAULT_ENQUIRY =
  "Hi Ms. Embellish Prints! I'd love to know more about your custom card printing."
