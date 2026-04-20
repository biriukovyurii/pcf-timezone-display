/**
 * DateTime utility functions for the TimezoneDisplay PCF component.
 * All timezone conversion uses native Intl.DateTimeFormat — no external libraries.
 */

/**
 * Safely extracts a UTC moment from a PCF DateTimeProperty.
 * Handles raw as Date | string | number | null | undefined.
 */
export function extractUtcMoment(
  param: ComponentFramework.PropertyTypes.DateTimeProperty
): Date | null {
  const raw = param.raw as unknown;
  if (raw === null || raw === undefined) return null;
  if (raw instanceof Date) {
    if (isNaN(raw.getTime())) return null;
    return new Date(raw.getTime());
  }
  if (typeof raw === 'string') {
    const parsed = new Date(raw);
    return isNaN(parsed.getTime()) ? null : parsed;
  }
  if (typeof raw === 'number') {
    const parsed = new Date(raw);
    return isNaN(parsed.getTime()) ? null : parsed;
  }
  return null;
}

/**
 * Formats a Date in the given IANA timezone using the provided Intl options.
 * Returns an empty string on formatting error.
 */
export function formatInTimezone(
  date: Date,
  ianaId: string,
  options: Intl.DateTimeFormatOptions
): string {
  try {
    return new Intl.DateTimeFormat(undefined, { ...options, timeZone: ianaId }).format(date);
  } catch {
    try {
      // Fallback with UTC if the timezone ID is invalid
      return new Intl.DateTimeFormat(undefined, { ...options, timeZone: 'UTC' }).format(date);
    } catch {
      return '';
    }
  }
}

/**
 * Returns the UTC offset label (e.g. "UTC+5:30") for the given IANA timezone at the given moment.
 */
export function getUtcOffsetLabel(ianaId: string, date: Date): string {
  try {
    const parts = new Intl.DateTimeFormat('en', {
      timeZone: ianaId,
      timeZoneName: 'shortOffset',
    }).formatToParts(date);
    return parts.find(p => p.type === 'timeZoneName')?.value ?? 'UTC';
  } catch {
    return 'UTC';
  }
}

/**
 * Returns the day offset of the given moment in `ianaId` relative to `referenceIanaId`.
 * Positive = ahead, negative = behind. Zero = same calendar day.
 */
export function getDayOffset(
  fieldDate: Date,
  ianaId: string,
  referenceIanaId: string
): number {
  try {
    const opts: Intl.DateTimeFormatOptions = {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
    };
    const targetDate = new Intl.DateTimeFormat('en-CA', { ...opts, timeZone: ianaId }).format(
      fieldDate
    );
    const refDate = new Intl.DateTimeFormat('en-CA', { ...opts, timeZone: referenceIanaId }).format(
      fieldDate
    );
    return Math.round(
      (new Date(targetDate).getTime() - new Date(refDate).getTime()) / 86_400_000
    );
  } catch {
    return 0;
  }
}

/**
 * Builds the Intl.DateTimeFormatOptions to use for "converted time" display.
 * Adapts to container width: compact for narrow, full for wide.
 */
export function buildDateTimeFormatOptions(
  containerWidth: number
): Intl.DateTimeFormatOptions {
  if (containerWidth < 500) {
    // Narrow: short date + time, no year
    return {
      month: 'short',
      day: 'numeric',
      hour: 'numeric',
      minute: '2-digit',
      hour12: true,
    };
  }

  return {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
  };
}

/**
 * Strips the static "(UTC±XX:XX) " prefix from a timezone display name.
 * The dynamic GMT offset label makes this prefix redundant.
 */
export function stripUtcPrefix(displayName: string): string {
  return displayName.replace(/^\(UTC[+-]?\d{2}:\d{2}\)\s*/, '');
}

/**
 * Returns the current hour (0-23) in the given timezone.
 */
export function getHourInTimezone(date: Date, ianaId: string): number {
  try {
    const parts = new Intl.DateTimeFormat('en', {
      timeZone: ianaId,
      hour: 'numeric',
      hour12: false,
    }).formatToParts(date);
    const hourPart = parts.find(p => p.type === 'hour');
    return parseInt(hourPart?.value ?? '0', 10);
  } catch {
    return 12; // default to daytime on error
  }
}

/**
 * Returns true if the hour is within the configured business-hour window.
 * Defaults: 9:00 inclusive to 18:00 exclusive (9am–5:59pm).
 */
export function isDaytime(hour: number, startHour = 9, endHour = 18): boolean {
  return hour >= startHour && hour < endHour;
}

/**
 * Validates that a string is a recognised IANA timezone identifier.
 */
export function isValidIanaTimezone(ianaId: string): boolean {
  if (!ianaId) return false;
  try {
    Intl.DateTimeFormat(undefined, { timeZone: ianaId });
    return true;
  } catch {
    return false;
  }
}
