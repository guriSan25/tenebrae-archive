export function generateTicketCode(exhibitionCode: string): string {
  const cleanCode = exhibitionCode.replace(/[^A-Z0-9]/gi, "").toUpperCase();
  const suffix = Math.random().toString(36).slice(2, 6).toUpperCase();
  return `NOC-${cleanCode}-${suffix}`;
}
