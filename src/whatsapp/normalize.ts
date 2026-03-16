// Phase 1: WhatsApp removed — stubs
export function normalizeWhatsAppId(id: string): string { return id; }
export function normalizeWhatsAppPhoneNumber(phone: string): string { return phone; }
export function formatWhatsAppJid(phone: string): string { return `${phone}@s.whatsapp.net`; }
export function parseWhatsAppJid(jid: string): { phone: string; type: string } {
  const parts = jid.split("@");
  return { phone: parts[0] ?? jid, type: parts[1] ?? "s.whatsapp.net" };
}
export function normalizeWhatsAppTarget(target: string): string | null {
  const trimmed = target.trim();
  if (!trimmed) return null;
  return trimmed;
}
