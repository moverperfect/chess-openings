/**
 * The app's saved state in localStorage, read and written without throwing. Storage can throw when the browser blocks
 * site data (even `localStorage` itself throws then), when it's full, or in some private modes; the app then works for
 * the visit without saving, instead of failing to render.
 */

/** The saved value, or null when there's none or storage can't be read. */
export function readStored(key: string): string | null {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}

/** Save a value. When storage can't be written it isn't saved, and the app carries on with the value in memory. */
export function writeStored(key: string, value: string): void {
  try {
    localStorage.setItem(key, value);
  } catch {
    // Blocked or full: nothing more to do.
  }
}
