import {
  extractUtcMoment,
  formatInTimezone,
  getUtcOffsetLabel,
  getDayOffset,
} from '../utils/dateTimeUtils';

// Helper to build a minimal DateTimeProperty mock
function makeProp(raw: unknown): ComponentFramework.PropertyTypes.DateTimeProperty {
  return { raw } as unknown as ComponentFramework.PropertyTypes.DateTimeProperty;
}

// Polyfill ComponentFramework namespace so import resolves in jsdom
declare const global: typeof globalThis & { ComponentFramework?: unknown };
if (!global.ComponentFramework) {
  // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment
  global.ComponentFramework = {} as any;
}

describe('extractUtcMoment', () => {
  it('returns null when raw is null', () => {
    expect(extractUtcMoment(makeProp(null))).toBeNull();
  });

  it('returns null when raw is undefined', () => {
    expect(extractUtcMoment(makeProp(undefined))).toBeNull();
  });

  it('returns a copy of the Date when raw is a Date', () => {
    const d = new Date('2024-01-15T12:00:00Z');
    const result = extractUtcMoment(makeProp(d));
    expect(result).not.toBeNull();
    expect(result!.getTime()).toBe(d.getTime());
    // Must be a copy, not the same reference
    expect(result).not.toBe(d);
  });

  it('returns null when raw is an invalid Date', () => {
    const result = extractUtcMoment(makeProp(new Date('not-a-date')));
    expect(result).toBeNull();
  });

  it('parses a valid ISO string', () => {
    const iso = '2024-06-01T08:30:00Z';
    const result = extractUtcMoment(makeProp(iso));
    expect(result).not.toBeNull();
    expect(result!.getTime()).toBe(new Date(iso).getTime());
  });

  it('returns null for an invalid string', () => {
    const result = extractUtcMoment(makeProp('not-a-date'));
    expect(result).toBeNull();
  });

  it('parses a numeric epoch timestamp', () => {
    const epoch = 1_700_000_000_000;
    const result = extractUtcMoment(makeProp(epoch));
    expect(result).not.toBeNull();
    expect(result!.getTime()).toBe(epoch);
  });

  it('returns null for unknown type', () => {
    const result = extractUtcMoment(makeProp({ notADate: true }));
    expect(result).toBeNull();
  });
});

describe('getUtcOffsetLabel', () => {
  const referenceDate = new Date('2024-01-15T12:00:00Z'); // January — standard time in most zones

  it('returns UTC for UTC timezone', () => {
    const label = getUtcOffsetLabel('UTC', referenceDate);
    // Node's Intl with shortOffset may return "GMT+0" or "GMT" instead of "UTC"
    expect(label).toMatch(/UTC|GMT\+0|GMT$/i);
  });

  it('returns a negative offset for America/New_York in standard time', () => {
    const label = getUtcOffsetLabel('America/New_York', referenceDate);
    // EST is UTC-5
    expect(label).toMatch(/GMT-5|UTC-5/i);
  });

  it('returns UTC+5:30 for Asia/Kolkata', () => {
    const label = getUtcOffsetLabel('Asia/Kolkata', referenceDate);
    expect(label).toMatch(/GMT\+5:30|UTC\+5:30/i);
  });

  it('returns UTC+5:45 for Asia/Kathmandu', () => {
    const label = getUtcOffsetLabel('Asia/Kathmandu', referenceDate);
    expect(label).toMatch(/GMT\+5:45|UTC\+5:45/i);
  });

  it('falls back to "UTC" for an invalid timezone', () => {
    const label = getUtcOffsetLabel('Invalid/Timezone', referenceDate);
    expect(label).toBe('UTC');
  });
});

describe('getDayOffset', () => {
  it('returns 0 when both timezones have the same calendar day', () => {
    // Noon UTC — New York (UTC-5) sees 7am same day, Berlin (UTC+1) sees 1pm same day
    const d = new Date('2024-01-15T12:00:00Z');
    expect(getDayOffset(d, 'America/New_York', 'Europe/Berlin')).toBe(0);
  });

  it('returns +1 when target is a day ahead of reference', () => {
    // 11pm in New York = next day in Tokyo (UTC+9)
    // 2024-01-15T23:30:00Z → New York = Jan 15, Tokyo = Jan 16
    const d = new Date('2024-01-15T23:30:00Z');
    // Tokyo is UTC+9 → 2024-01-16T08:30:00 JST → Jan 16
    // New York is UTC-5 → 2024-01-15T18:30:00 EST → Jan 15
    const offset = getDayOffset(d, 'Asia/Tokyo', 'America/New_York');
    expect(offset).toBe(1);
  });

  it('returns -1 when target is a day behind reference', () => {
    // 00:30 UTC → Tokyo is Jan 15 09:30 (ahead), LA is Jan 14 16:30 (behind UTC by 8)
    const d = new Date('2024-01-15T00:30:00Z');
    // LA is UTC-8 in January → 2024-01-14T16:30:00 → Jan 14
    // Tokyo is UTC+9 → 2024-01-15T09:30:00 → Jan 15
    const offset = getDayOffset(d, 'America/Los_Angeles', 'Asia/Tokyo');
    expect(offset).toBe(-1);
  });

  it('returns 0 for same timezone', () => {
    const d = new Date('2024-06-15T10:00:00Z');
    expect(getDayOffset(d, 'Europe/London', 'Europe/London')).toBe(0);
  });

  it('returns 0 for an invalid timezone without throwing', () => {
    const d = new Date('2024-06-15T10:00:00Z');
    const result = getDayOffset(d, 'Invalid/Zone', 'UTC');
    expect(result).toBe(0);
  });
});

describe('formatInTimezone', () => {
  const d = new Date('2024-06-15T12:00:00Z');

  it('formats a date in UTC', () => {
    const result = formatInTimezone(d, 'UTC', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    });
    expect(result).toMatch(/2024/);
    expect(result).toMatch(/12:00/);
  });

  it('formats a date in New York time (UTC-4 in June)', () => {
    const result = formatInTimezone(d, 'America/New_York', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    });
    // Noon UTC = 8:00 EDT (UTC-4)
    expect(result).toMatch(/08:00/);
  });

  it('falls back to UTC on invalid timezone instead of throwing', () => {
    const result = formatInTimezone(d, 'Invalid/Zone', { hour: '2-digit', minute: '2-digit', hour12: false });
    expect(typeof result).toBe('string');
    expect(result.length).toBeGreaterThan(0);
  });
});
