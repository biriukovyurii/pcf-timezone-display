import { parseConfig } from '../utils/configUtils';

// Capture the user timezone that Intl will return in the test environment
const TEST_USER_TIMEZONE = Intl.DateTimeFormat().resolvedOptions().timeZone;

// A Set containing known valid IANA IDs used in tests
const KNOWN_IDS = new Set([
  'UTC',
  'America/New_York',
  'Europe/London',
  'Asia/Tokyo',
  'Asia/Kolkata',
  TEST_USER_TIMEZONE,
]);

// Helper to build a PCF context mock with Enum timezone slots
function makeContext(overrides: {
  Timezone1?: string | null;
  TimezoneLabel1?: string | null;
  Timezone2?: string | null;
  TimezoneLabel2?: string | null;
  Timezone3?: string | null;
  TimezoneLabel3?: string | null;
  MaxUserTimezones?: number | null;
  DisplayMode?: string | null;
  entityTypeName?: string;
  dateFieldLogicalName?: string;
} = {}): ComponentFramework.Context<Record<string, unknown>> {
  return {
    parameters: {
      dateTimeField: {
        raw: null,
        attributes: {
          LogicalName: overrides.dateFieldLogicalName ?? 'mydate',
        },
      },
      Timezone1: { raw: overrides.Timezone1 ?? 'none' },
      TimezoneLabel1: { raw: overrides.TimezoneLabel1 ?? null },
      Timezone2: { raw: overrides.Timezone2 ?? 'none' },
      TimezoneLabel2: { raw: overrides.TimezoneLabel2 ?? null },
      Timezone3: { raw: overrides.Timezone3 ?? 'none' },
      TimezoneLabel3: { raw: overrides.TimezoneLabel3 ?? null },
      MaxUserTimezones: { raw: overrides.MaxUserTimezones ?? null },
      DisplayMode: { raw: overrides.DisplayMode ?? null },
    },
    page: {
      entityTypeName: overrides.entityTypeName ?? 'myentity',
    },
    mode: {
      allocatedWidth: 600,
      allocatedHeight: 300,
    },
  } as unknown as ComponentFramework.Context<Record<string, unknown>>;
}

describe('parseConfig — userTimezone auto-detection', () => {
  it('sets userTimezone to the browser timezone', () => {
    const config = parseConfig(makeContext() as never, KNOWN_IDS);
    expect(config.userTimezone).toBe(TEST_USER_TIMEZONE);
  });
});

describe('parseConfig — admin timezone Enum slots', () => {
  it('returns empty adminTimezones when all slots are "none"', () => {
    const config = parseConfig(makeContext() as never, KNOWN_IDS);
    expect(config.adminTimezones).toEqual([]);
  });

  it('parses a single timezone slot', () => {
    const config = parseConfig(
      makeContext({ Timezone1: 'Asia/Tokyo' }) as never,
      KNOWN_IDS
    );
    expect(config.adminTimezones).toHaveLength(1);
    expect(config.adminTimezones[0].ianaId).toBe('Asia/Tokyo');
  });

  it('parses multiple timezone slots', () => {
    const config = parseConfig(
      makeContext({
        Timezone1: 'Europe/London',
        Timezone2: 'Asia/Tokyo',
      }) as never,
      KNOWN_IDS
    );
    expect(config.adminTimezones).toHaveLength(2);
    expect(config.adminTimezones[0].ianaId).toBe('Europe/London');
    expect(config.adminTimezones[1].ianaId).toBe('Asia/Tokyo');
  });

  it('skips slots set to "none"', () => {
    const config = parseConfig(
      makeContext({
        Timezone1: 'none',
        Timezone2: 'Europe/London',
        Timezone3: 'none',
      }) as never,
      KNOWN_IDS
    );
    expect(config.adminTimezones).toHaveLength(1);
    expect(config.adminTimezones[0].ianaId).toBe('Europe/London');
  });

  it('deduplicates identical timezone slots', () => {
    const config = parseConfig(
      makeContext({
        Timezone1: 'Europe/London',
        Timezone2: 'Europe/London',
      }) as never,
      KNOWN_IDS
    );
    expect(config.adminTimezones).toHaveLength(1);
  });

  it('includes admin timezone even if it matches the user timezone (hook deduplicates)', () => {
    const config = parseConfig(
      makeContext({
        Timezone1: TEST_USER_TIMEZONE,
        Timezone2: 'Europe/London',
      }) as never,
      KNOWN_IDS
    );
    const ids = config.adminTimezones.map(a => a.ianaId);
    expect(ids).toContain(TEST_USER_TIMEZONE);
    expect(ids).toContain('Europe/London');
  });
});

describe('parseConfig — custom labels', () => {
  it('uses the custom label when provided', () => {
    const config = parseConfig(
      makeContext({
        Timezone1: 'Asia/Tokyo',
        TimezoneLabel1: 'HQ',
      }) as never,
      KNOWN_IDS
    );
    expect(config.adminTimezones[0].label).toBe('HQ');
  });

  it('falls back to timezone display name when label is empty', () => {
    const config = parseConfig(
      makeContext({
        Timezone1: 'Asia/Tokyo',
        TimezoneLabel1: '',
      }) as never,
      KNOWN_IDS
    );
    // Should be the short display name, not empty
    expect(config.adminTimezones[0].label).toBeTruthy();
    expect(config.adminTimezones[0].label).not.toBe('');
  });

  it('falls back to timezone display name when label is null', () => {
    const config = parseConfig(
      makeContext({
        Timezone1: 'Europe/London',
        TimezoneLabel1: null,
      }) as never,
      KNOWN_IDS
    );
    expect(config.adminTimezones[0].label).toBeTruthy();
  });
});

describe('parseConfig — MaxUserTimezones clamping', () => {
  it('accepts value within range', () => {
    const config = parseConfig(makeContext({ MaxUserTimezones: 15 }) as never, KNOWN_IDS);
    expect(config.maxUserTimezones).toBe(15);
  });

  it('clamps value below 1 to 1', () => {
    const config = parseConfig(makeContext({ MaxUserTimezones: 0 }) as never, KNOWN_IDS);
    expect(config.maxUserTimezones).toBe(1);
  });

  it('clamps value above 50 to 50', () => {
    const config = parseConfig(makeContext({ MaxUserTimezones: 100 }) as never, KNOWN_IDS);
    expect(config.maxUserTimezones).toBe(50);
  });

  it('uses default 5 when value is null', () => {
    const config = parseConfig(makeContext({ MaxUserTimezones: null }) as never, KNOWN_IDS);
    expect(config.maxUserTimezones).toBe(5);
  });
});

describe('parseConfig — hardcoded flags', () => {
  it('showCurrentTime is always true', () => {
    const config = parseConfig(makeContext() as never, KNOWN_IDS);
    expect(config.showCurrentTime).toBe(true);
  });

  it('currentTimeRefreshMs is always 60000', () => {
    const config = parseConfig(makeContext() as never, KNOWN_IDS);
    expect(config.currentTimeRefreshMs).toBe(60000);
  });

  it('allowUserAdd is always true', () => {
    const config = parseConfig(makeContext() as never, KNOWN_IDS);
    expect(config.allowUserAdd).toBe(true);
  });

  it('allowUserRemoveDefaults is always false', () => {
    const config = parseConfig(makeContext() as never, KNOWN_IDS);
    expect(config.allowUserRemoveDefaults).toBe(false);
  });

  it('persistUserTimezones is always true', () => {
    const config = parseConfig(makeContext() as never, KNOWN_IDS);
    expect(config.persistUserTimezones).toBe(true);
  });
});

describe('parseConfig — localStorageKey derivation', () => {
  it('builds key from entity name and field name', () => {
    const config = parseConfig(
      makeContext({ entityTypeName: 'account', dateFieldLogicalName: 'createdon' }) as never,
      KNOWN_IDS
    );
    expect(config.localStorageKey).toBe('tzd__account__createdon');
  });
});

describe('parseConfig — displayMode', () => {
  it('defaults to "table" when not provided', () => {
    const config = parseConfig(makeContext() as never, KNOWN_IDS);
    expect(config.displayMode).toBe('table');
  });

  it('returns "cards" when DisplayMode is "cards"', () => {
    const config = parseConfig(makeContext({ DisplayMode: 'cards' }) as never, KNOWN_IDS);
    expect(config.displayMode).toBe('cards');
  });

  it('falls back to "table" for invalid values', () => {
    const config = parseConfig(makeContext({ DisplayMode: 'invalid' }) as never, KNOWN_IDS);
    expect(config.displayMode).toBe('table');
  });
});
