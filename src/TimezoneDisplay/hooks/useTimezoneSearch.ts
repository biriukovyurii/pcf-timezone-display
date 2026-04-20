import { useState, useMemo, useCallback } from 'react';
import { TimezoneListItem } from '../types';
import { CURATED_TIMEZONE_LIST } from '../utils/timezoneList';

const MAX_FILTERED_RESULTS = 10;

interface UseTimezoneSearchResult {
  query: string;
  setQuery: (value: string) => void;
  filteredTimezones: TimezoneListItem[];
  clearQuery: () => void;
}

/**
 * Provides fast client-side filtering of the static timezone list.
 * When query is empty, returns the full list (browsable dropdown).
 * When query has text, filters against the pre-built searchIndex.
 */
export function useTimezoneSearch(): UseTimezoneSearchResult {
  const [query, setQuery] = useState('');

  const filteredTimezones = useMemo<TimezoneListItem[]>(() => {
    const trimmed = query.trim();
    if (trimmed.length === 0) return CURATED_TIMEZONE_LIST;
    const lowerQuery = trimmed.toLowerCase();
    return CURATED_TIMEZONE_LIST
      .filter(tz => tz.searchIndex.includes(lowerQuery))
      .slice(0, MAX_FILTERED_RESULTS);
  }, [query]);

  const clearQuery = useCallback(() => {
    setQuery('');
  }, []);

  return { query, setQuery, filteredTimezones, clearQuery };
}
