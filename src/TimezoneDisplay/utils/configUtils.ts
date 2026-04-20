import { AdminTimezone, ComponentConfig, DisplayMode } from '../types';
import { deriveStorageKey } from './storageUtils';
import { getDisplayName } from './timezoneList';
import { IInputs } from '../generated/ManifestTypes';

const FALLBACK_TIMEZONE = 'UTC';
const DEFAULT_MAX_USER_TIMEZONES = 5;
const MIN_MAX_USER_TIMEZONES = 1;
const MAX_MAX_USER_TIMEZONES = 50;
const DEFAULT_BUSINESS_HOURS_START = 9;
const DEFAULT_BUSINESS_HOURS_END = 18;

/**
 * Detects the end user's timezone from the browser.
 * Falls back to UTC if the browser API is unavailable.
 */
function getUserTimezone(): string {
  try {
    return Intl.DateTimeFormat().resolvedOptions().timeZone;
  } catch {
    return FALLBACK_TIMEZONE;
  }
}

/**
 * Reads the 3 admin-configured timezone Enum slots and their labels.
 * Skips slots set to "none" and deduplicates.
 */
function parseAdminTimezones(params: ComponentFramework.Context<IInputs>['parameters']): AdminTimezone[] {
  const slots: { tz: string | null; label: string | null }[] = [
    { tz: params.Timezone1?.raw as string | null, label: params.TimezoneLabel1?.raw },
    { tz: params.Timezone2?.raw as string | null, label: params.TimezoneLabel2?.raw },
    { tz: params.Timezone3?.raw as string | null, label: params.TimezoneLabel3?.raw },
  ];

  const seen = new Set<string>();
  const result: AdminTimezone[] = [];

  for (const slot of slots) {
    const ianaId = slot.tz;
    if (!ianaId || ianaId === 'none') continue;
    if (seen.has(ianaId)) continue;
    seen.add(ianaId);

    const label = slot.label?.trim() ?? getDisplayName(ianaId);
    // If admin left the label empty, fall back to the timezone display name
    const finalLabel = label === '' ? getDisplayName(ianaId) : label;
    result.push({ ianaId, label: finalLabel });
  }

  return result;
}

function clampInteger(
  value: number | null | undefined,
  defaultValue: number,
  min: number,
  max: number
): number {
  if (value === null || value === undefined || !isFinite(value)) return defaultValue;
  return Math.max(min, Math.min(max, Math.round(value)));
}

/**
 * Parses the PCF context into a strongly typed ComponentConfig.
 *
 * The user's browser timezone is auto-detected.
 * Admin-configured timezone slots (Timezone1-3) are read from Enum properties.
 * Each slot can have an optional custom label (TimezoneLabel1-3).
 */
export function parseConfig(
  context: ComponentFramework.Context<IInputs>,
  _allTimezoneIds: Set<string>
): ComponentConfig {
  const params = context.parameters;

  const userTimezone = getUserTimezone();
  const adminTimezones = parseAdminTimezones(params);

  const maxUserTimezones = clampInteger(
    params.MaxUserTimezones?.raw,
    DEFAULT_MAX_USER_TIMEZONES,
    MIN_MAX_USER_TIMEZONES,
    MAX_MAX_USER_TIMEZONES
  );

  const displayModeRaw = (params as unknown as Record<string, { raw?: string }>).DisplayMode?.raw;
  const displayMode: DisplayMode = displayModeRaw === 'cards' ? 'cards' : 'table';

  const extParams = params as unknown as Record<string, { raw?: number | null }>;
  const bhStart = clampInteger(extParams.BusinessHoursStart?.raw, DEFAULT_BUSINESS_HOURS_START, 0, 23);
  const bhEndRaw = clampInteger(extParams.BusinessHoursEnd?.raw, DEFAULT_BUSINESS_HOURS_END, 1, 24);
  const businessHoursEnd = bhEndRaw <= bhStart ? bhStart + 1 : bhEndRaw;

  // context.page exists at runtime but is not in the PCF type definitions
  const page = (context as unknown as { page?: { entityTypeName?: string } }).page;
  const localStorageKey = deriveStorageKey(
    page?.entityTypeName,
    params.dateTimeField?.attributes?.LogicalName
  );

  return {
    adminTimezones,
    userTimezone,
    showCurrentTime: true,
    currentTimeRefreshMs: 60000,
    maxUserTimezones,
    allowUserAdd: true,
    allowUserRemoveDefaults: false,
    persistUserTimezones: true,
    localStorageKey,
    displayMode,
    businessHoursStart: bhStart,
    businessHoursEnd,
  };
}
