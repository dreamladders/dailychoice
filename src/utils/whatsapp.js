const phone = (import.meta.env.VITE_WHATSAPP_NUMBER || '').replace(/\D/g,'');
export function buildWhatsAppUrl(message) {
  if (!phone || phone.includes('XXXXXXXX')) return `https://wa.me/?text=${encodeURIComponent(message)}`;
  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
}
export function openWhatsApp(message) { window.open(buildWhatsAppUrl(message), '_blank', 'noopener,noreferrer'); }
