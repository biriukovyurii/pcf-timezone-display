const STORAGE_KEY_PREFIX = 'tzd__';
const FALLBACK_KEY = 'tzd__default';

/**
 * Derives a unique localStorage key based on entity type and field logical name.
 * Falls back to a default key if the PCF context doesn't expose attribute metadata
 * (e.g. in the PCF test harness).
 */
export function deriveStorageKey(
  entityTypeName: string | undefined,
  fieldLogicalName: string | undefined
): string {
  try {
    const entityName = entityTypeName;
    const fieldName = fieldLogicalName;

    if (entityName && fieldName) {
      const safeEntity = entityName.replace(/[^a-zA-Z0-9]/g, '_');
      const safeField = fieldName.replace(/[^a-zA-Z0-9]/g, '_');
      return `${STORAGE_KEY_PREFIX}${safeEntity}__${safeField}`;
    }
  } catch {
    // Silently fall through
  }
  return FALLBACK_KEY;
}

/**
 * Reads an array of timezone IDs from localStorage.
 * Returns an empty array on any error.
 */
export function safeReadTimezones(key: string): string[] {
  try {
    const raw = window.localStorage.getItem(key);
    if (raw === null) return [];
    const parsed = JSON.parse(raw) as unknown;
    if (Array.isArray(parsed) && parsed.every(item => typeof item === 'string')) {
      return parsed;
    }
    return [];
  } catch {
    return [];
  }
}

/**
 * Writes an array of timezone IDs to localStorage.
 * Silently swallows errors (private browsing, quota exceeded, etc.).
 */
export function safeWriteTimezones(key: string, ids: string[]): void {
  try {
    window.localStorage.setItem(key, JSON.stringify(ids));
  } catch {
    // Silently ignore
  }
}

/**
 * Removes a key from localStorage.
 * Silently swallows errors.
 */
export function safeRemoveTimezones(key: string): void {
  try {
    window.localStorage.removeItem(key);
  } catch {
    // Silently ignore
  }
}

// Aliases kept for backward compat with existing hook usage
export const safeRead = safeReadTimezones;
export const safeWrite = safeWriteTimezones;
export const safeRemove = safeRemoveTimezones;
