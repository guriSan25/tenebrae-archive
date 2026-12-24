const TOKEN_KEY = "nocturne_curator_session_v1";

export function getOrCreateSessionToken(): string {
  if (typeof window === "undefined") return "server-session";
  try {
    const existing = localStorage.getItem(TOKEN_KEY);
    if (existing && existing.length >= 8) return existing;
    const next = `noc_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 10)}`;
    localStorage.setItem(TOKEN_KEY, next);
    return next;
  } catch {
    return `noc_ephemeral_${Date.now().toString(36)}`;
  }
}
