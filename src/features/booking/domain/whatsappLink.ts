/** Keeps only the digits of an international phone number, as wa.me expects. */
export function toWhatsAppNumber(phone: string): string {
  return phone.replace(/\D/g, "");
}

/** A click-to-chat link that opens WhatsApp with the message already typed. */
export function whatsappChatLink(ownerPhone: string, message: string): string {
  return `https://wa.me/${toWhatsAppNumber(ownerPhone)}?text=${encodeURIComponent(message)}`;
}
