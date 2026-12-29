/** Shared client-side validation helpers (used by all forms). */

export function isValidEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(value || '').trim());
}

export function isNonEmpty(value) {
  return String(value || '').trim().length > 0;
}
