export const WHATSAPP_PHONE = "254725774398";

export function whatsappUrl(message: string, phone: string = WHATSAPP_PHONE) {
  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
}
