export function readJson<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export function writeJson(key: string, value: unknown) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(key, JSON.stringify(value));
}

export function notesKey(slug: string) {
  return `wingmanai.notes.${slug}`;
}

export const TRUSTED_CONTACT_KEY = "wingmanai.trustedContact";
export const ACCIDENT_KEY = "wingmanai.accident.incident";
export const MEDICAL_KEY = "wingmanai.medical.progress";
