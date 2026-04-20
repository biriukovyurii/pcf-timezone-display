import { useState, useCallback, useEffect, useRef } from 'react';
import { AdminTimezone, TimezoneEntry } from '../types';
import { safeRead, safeWrite, safeRemove } from '../utils/storageUtils';
import { isValidIanaTimezone } from '../utils/dateTimeUtils';

interface UseTimezoneStorageOptions {
  userTimezone: string;
  adminTimezones: AdminTimezone[];
  maxUserTimezones: number;
  persistUserTimezones: boolean;
  localStorageKey: string;
}

interface UseTimezoneStorageResult {
  timezones: TimezoneEntry[];
  addTimezone: (ianaId: string) => 'added' | 'duplicate' | 'limit_reached' | 'invalid';
  removeTimezone: (ianaId: string) => void;
  userTimezoneCount: number;
}

/**
 * Manages the list of timezone entries, merging user's own timezone,
 * admin-configured timezones, and user-persisted selections.
 */
export function useTimezoneStorage(
  options: UseTimezoneStorageOptions
): UseTimezoneStorageResult {
  const { userTimezone, adminTimezones, maxUserTimezones, persistUserTimezones, localStorageKey } = options;

  const buildInitialTimezones = useCallback((): TimezoneEntry[] => {
    const entries: TimezoneEntry[] = [];
    const seen = new Set<string>();

    // 1. Admin-configured timezones
    for (const atz of adminTimezones) {
      if (!seen.has(atz.ianaId) && isValidIanaTimezone(atz.ianaId)) {
        entries.push({ ianaId: atz.ianaId, source: 'default', label: atz.label });
        seen.add(atz.ianaId);
      }
    }

    // 2. User-persisted timezones from localStorage
    if (persistUserTimezones) {
      const stored = safeRead(localStorageKey);
      if (stored) {
        for (const ianaId of stored) {
          if (
            typeof ianaId === 'string' &&
            isValidIanaTimezone(ianaId) &&
            !seen.has(ianaId)
          ) {
            entries.push({ ianaId, source: 'user' });
            seen.add(ianaId);
          }
        }
      }
    }

    return entries;
  }, [userTimezone, adminTimezones, persistUserTimezones, localStorageKey]);

  const [timezones, setTimezones] = useState<TimezoneEntry[]>(buildInitialTimezones);

  // Serialise admin config for change detection
  const adminKey = adminTimezones.map(a => `${a.ianaId}:${a.label}`).join(',');
  const prevKeyRef = useRef(localStorageKey);
  const prevAdminKeyRef = useRef(adminKey);
  const prevUserTzRef = useRef(userTimezone);

  useEffect(() => {
    const changed =
      prevAdminKeyRef.current !== adminKey ||
      prevKeyRef.current !== localStorageKey ||
      prevUserTzRef.current !== userTimezone;

    if (changed) {
      prevAdminKeyRef.current = adminKey;
      prevKeyRef.current = localStorageKey;
      prevUserTzRef.current = userTimezone;
      setTimezones(buildInitialTimezones());
    }
  }, [adminKey, localStorageKey, userTimezone, buildInitialTimezones]);

  const persistUserEntries = useCallback(
    (entries: TimezoneEntry[]) => {
      if (!persistUserTimezones) return;
      const userIds = entries.filter(e => e.source === 'user').map(e => e.ianaId);
      if (userIds.length > 0) {
        safeWrite(localStorageKey, userIds);
      } else {
        safeRemove(localStorageKey);
      }
    },
    [persistUserTimezones, localStorageKey]
  );

  const timezonesRef = useRef<TimezoneEntry[]>(timezones);
  useEffect(() => { timezonesRef.current = timezones; }, [timezones]);

  const addTimezone = useCallback(
    (ianaId: string): 'added' | 'duplicate' | 'limit_reached' | 'invalid' => {
      if (!isValidIanaTimezone(ianaId)) return 'invalid';

      const currentEntries = timezonesRef.current;
      if (currentEntries.some(e => e.ianaId === ianaId)) return 'duplicate';

      const userCount = currentEntries.filter(e => e.source === 'user').length;
      if (userCount >= maxUserTimezones) return 'limit_reached';

      const newEntry: TimezoneEntry = { ianaId, source: 'user' };
      setTimezones(prev => {
        if (prev.some(e => e.ianaId === ianaId)) return prev;
        const updated = [...prev, newEntry];
        persistUserEntries(updated);
        return updated;
      });
      return 'added';
    },
    [maxUserTimezones, persistUserEntries]
  );

  const removeTimezone = useCallback(
    (ianaId: string): void => {
      setTimezones(prev => {
        const updated = prev.filter(e => e.ianaId !== ianaId);
        persistUserEntries(updated);
        return updated;
      });
    },
    [persistUserEntries]
  );

  const userTimezoneCount = timezones.filter(e => e.source === 'user').length;

  return { timezones, addTimezone, removeTimezone, userTimezoneCount };
}
