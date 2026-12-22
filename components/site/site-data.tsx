export const PHONE_DISPLAY = '+91 63040 79622'
export const WHATSAPP_NUMBER = '916304079622'

export function whatsappLink(message: string) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`
}

export const WHATSAPP_URL = whatsappLink(
  'Hello Narendar Home Tuitions Hayathnagar, I would like to ask about home tuition.',
)
export const MAP_LINK =
  'https://www.google.com/maps/search/?api=1&query=8JH4%2B4X%20Hyderabad%2C%20Telangana'
export const LOCATION = '8JH4+4X Hyderabad, Telangana'
