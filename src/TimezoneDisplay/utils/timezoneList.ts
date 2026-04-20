import { TimezoneListItem } from '../types';

function buildItem(ianaId: string, displayName: string, region: string, aliases?: string): TimezoneListItem {
  return {
    ianaId,
    displayName,
    region,
    searchIndex: `${ianaId} ${displayName} ${aliases ?? ''}`.toLowerCase(),
  };
}

/**
 * Static list of timezones matching the Windows timezone standard (~141 entries).
 * Each entry uses the Windows display-name format: "(UTC±HH:MM) Region Description".
 * IANA IDs are mapped to the primary representative zone for each Windows entry.
 * The searchIndex is pre-lowercased for efficient filtering without per-render transforms.
 */
export const TIMEZONE_LIST: TimezoneListItem[] = [
  // UTC-12:00
  buildItem('Etc/GMT+12', '(UTC-12:00) International Date Line West', 'Pacific'),

  // UTC-11:00
  buildItem('Pacific/Midway', '(UTC-11:00) Coordinated Universal Time-11', 'Pacific'),

  // UTC-10:00
  buildItem('Pacific/Honolulu', '(UTC-10:00) Hawaii', 'Pacific', 'HST HAST'),
  buildItem('America/Adak', '(UTC-10:00) Aleutian Islands', 'Americas', 'HADT'),

  // UTC-09:30
  buildItem('Pacific/Marquesas', '(UTC-09:30) Marquesas Islands', 'Pacific'),

  // UTC-09:00
  buildItem('Pacific/Gambier', '(UTC-09:00) Coordinated Universal Time-09', 'Pacific'),
  buildItem('America/Anchorage', '(UTC-09:00) Alaska', 'Americas', 'AKST AKDT'),

  // UTC-08:00
  buildItem('America/Los_Angeles', '(UTC-08:00) Pacific Time (US & Canada)', 'Americas', 'PST PDT'),
  buildItem('Pacific/Pitcairn', '(UTC-08:00) Coordinated Universal Time-08', 'Pacific'),
  buildItem('America/Tijuana', '(UTC-08:00) Baja California', 'Americas'),

  // UTC-07:00
  buildItem('America/Denver', '(UTC-07:00) Mountain Time (US & Canada)', 'Americas', 'MST MDT'),
  buildItem('America/Whitehorse', '(UTC-07:00) Yukon', 'Americas'),
  buildItem('America/Phoenix', '(UTC-07:00) Arizona', 'Americas', 'MST'),
  buildItem('America/Mazatlan', '(UTC-07:00) La Paz, Mazatlan', 'Americas'),

  // UTC-06:00
  buildItem('America/Mexico_City', '(UTC-06:00) Guadalajara, Mexico City, Monterrey', 'Americas'),
  buildItem('America/Regina', '(UTC-06:00) Saskatchewan', 'Americas', 'CST'),
  buildItem('Pacific/Easter', '(UTC-06:00) Easter Island', 'Pacific', 'EAST EASST'),
  buildItem('America/Guatemala', '(UTC-06:00) Central America', 'Americas'),
  buildItem('America/Chicago', '(UTC-06:00) Central Time (US & Canada)', 'Americas', 'CST CDT'),

  // UTC-05:00
  buildItem('America/Havana', '(UTC-05:00) Havana', 'Americas'),
  buildItem('America/Indiana/Indianapolis', '(UTC-05:00) Indiana (East)', 'Americas', 'EST EDT'),
  buildItem('America/Grand_Turk', '(UTC-05:00) Turks and Caicos', 'Americas'),
  buildItem('America/Port-au-Prince', '(UTC-05:00) Haiti', 'Americas'),
  buildItem('America/Bogota', '(UTC-05:00) Bogota, Lima, Quito, Rio Branco', 'Americas', 'COT PET'),
  buildItem('America/Cancun', '(UTC-05:00) Chetumal', 'Americas', 'EST'),
  buildItem('America/New_York', '(UTC-05:00) Eastern Time (US & Canada)', 'Americas', 'EST EDT'),

  // UTC-04:00
  buildItem('America/Manaus', '(UTC-04:00) Georgetown, La Paz, Manaus, San Juan', 'Americas'),
  buildItem('America/Santiago', '(UTC-04:00) Santiago', 'Americas', 'CLT CLST'),
  buildItem('America/Cuiaba', '(UTC-04:00) Cuiaba', 'Americas'),
  buildItem('America/Halifax', '(UTC-04:00) Atlantic Time (Canada)', 'Americas', 'AST ADT'),
  buildItem('America/Caracas', '(UTC-04:00) Caracas', 'Americas', 'VET'),

  // UTC-03:30
  buildItem('America/St_Johns', '(UTC-03:30) Newfoundland', 'Americas', 'NST NDT'),

  // UTC-03:00
  buildItem('America/Punta_Arenas', '(UTC-03:00) Punta Arenas', 'Americas'),
  buildItem('America/Montevideo', '(UTC-03:00) Montevideo', 'Americas', 'UYT'),
  buildItem('America/Bahia', '(UTC-03:00) Salvador', 'Americas', 'BRT'),
  buildItem('America/Miquelon', '(UTC-03:00) Saint Pierre and Miquelon', 'Americas', 'PMST PMDT'),
  buildItem('America/Argentina/Buenos_Aires', '(UTC-03:00) City of Buenos Aires', 'Americas', 'ART'),
  buildItem('America/Asuncion', '(UTC-03:00) Asuncion', 'Americas', 'PYT PYST'),
  buildItem('America/Araguaina', '(UTC-03:00) Araguaina', 'Americas'),
  buildItem('America/Fortaleza', '(UTC-03:00) Cayenne, Fortaleza', 'Americas', 'BRT'),
  buildItem('America/Sao_Paulo', '(UTC-03:00) Brasilia', 'Americas', 'BRT BRST'),

  // UTC-02:00
  buildItem('Atlantic/South_Georgia', '(UTC-02:00) Mid-Atlantic - Old', 'Atlantic'),
  buildItem('America/Godthab', '(UTC-02:00) Greenland', 'Americas', 'WGT WGST'),
  buildItem('Atlantic/Stanley', '(UTC-02:00) Coordinated Universal Time-02', 'Atlantic'),

  // UTC-01:00
  buildItem('Atlantic/Cape_Verde', '(UTC-01:00) Cabo Verde Is.', 'Atlantic', 'CVT'),
  buildItem('Atlantic/Azores', '(UTC-01:00) Azores', 'Atlantic', 'AZOT AZOST'),

  // UTC+00:00
  buildItem('Africa/Sao_Tome', '(UTC+00:00) Sao Tome', 'Africa'),
  buildItem('Africa/Monrovia', '(UTC+00:00) Monrovia, Reykjavik', 'Africa', 'GMT'),
  buildItem('UTC', '(UTC) Coordinated Universal Time', 'UTC', 'GMT UTC'),
  buildItem('Europe/London', '(UTC+00:00) Dublin, Edinburgh, Lisbon, London', 'Europe', 'GMT BST WET WEST'),

  // UTC+01:00
  buildItem('Africa/Casablanca', '(UTC+01:00) Casablanca', 'Africa', 'WEST'),
  buildItem('Europe/Warsaw', '(UTC+01:00) Sarajevo, Skopje, Warsaw, Zagreb', 'Europe', 'CET CEST'),
  buildItem('Africa/Lagos', '(UTC+01:00) West Central Africa', 'Africa', 'WAT'),
  buildItem('Europe/Brussels', '(UTC+01:00) Brussels, Copenhagen, Madrid, Paris', 'Europe', 'CET CEST'),
  buildItem('Europe/Berlin', '(UTC+01:00) Amsterdam, Berlin, Bern, Rome, Stockholm, Vienna', 'Europe', 'CET CEST'),
  buildItem('Europe/Prague', '(UTC+01:00) Belgrade, Bratislava, Budapest, Ljubljana, Prague', 'Europe', 'CET CEST'),

  // UTC+02:00
  buildItem('Europe/Kaliningrad', '(UTC+02:00) Kaliningrad', 'Europe', 'EET'),
  buildItem('Africa/Juba', '(UTC+02:00) Juba', 'Africa', 'CAT'),
  buildItem('Asia/Jerusalem', '(UTC+02:00) Jerusalem', 'Asia', 'IST IDT'),
  buildItem('Africa/Windhoek', '(UTC+02:00) Windhoek', 'Africa', 'CAT'),
  buildItem('Africa/Tripoli', '(UTC+02:00) Tripoli', 'Africa', 'EET'),
  buildItem('Africa/Khartoum', '(UTC+02:00) Khartoum', 'Africa', 'CAT'),
  buildItem('Europe/Helsinki', '(UTC+02:00) Helsinki, Kyiv, Riga, Sofia, Tallinn, Vilnius', 'Europe', 'EET EEST'),
  buildItem('Africa/Cairo', '(UTC+02:00) Cairo', 'Africa', 'EET'),
  buildItem('Asia/Beirut', '(UTC+02:00) Beirut', 'Asia', 'EET EEST'),
  buildItem('Europe/Bucharest', '(UTC+02:00) Athens, Bucharest', 'Europe', 'EET EEST'),
  buildItem('Africa/Johannesburg', '(UTC+02:00) Harare, Pretoria', 'Africa', 'SAST'),
  buildItem('Asia/Hebron', '(UTC+02:00) Gaza, Hebron', 'Asia', 'EET EEST'),
  buildItem('Europe/Chisinau', '(UTC+02:00) Chisinau', 'Europe', 'EET EEST'),

  // UTC+03:00
  buildItem('Europe/Moscow', '(UTC+03:00) Moscow, St. Petersburg', 'Europe', 'MSK'),
  buildItem('Europe/Minsk', '(UTC+03:00) Minsk', 'Europe', 'MSK'),
  buildItem('Europe/Volgograd', '(UTC+03:00) Volgograd', 'Europe'),
  buildItem('Africa/Nairobi', '(UTC+03:00) Nairobi', 'Africa', 'EAT'),
  buildItem('Asia/Riyadh', '(UTC+03:00) Kuwait, Riyadh', 'Asia', 'AST'),
  buildItem('Asia/Baghdad', '(UTC+03:00) Baghdad', 'Asia', 'AST'),
  buildItem('Asia/Amman', '(UTC+03:00) Amman', 'Asia', 'AST'),
  buildItem('Europe/Istanbul', '(UTC+03:00) Istanbul', 'Europe', 'TRT'),
  buildItem('Asia/Damascus', '(UTC+03:00) Damascus', 'Asia', 'AST'),

  // UTC+03:30
  buildItem('Asia/Tehran', '(UTC+03:30) Tehran', 'Asia', 'IRST IRDT'),

  // UTC+04:00
  buildItem('Europe/Saratov', '(UTC+04:00) Saratov', 'Europe'),
  buildItem('Indian/Mauritius', '(UTC+04:00) Port Louis', 'Indian Ocean', 'MUT'),
  buildItem('Asia/Yerevan', '(UTC+04:00) Yerevan', 'Asia', 'AMT'),
  buildItem('Asia/Tbilisi', '(UTC+04:00) Tbilisi', 'Asia', 'GET'),
  buildItem('Europe/Astrakhan', '(UTC+04:00) Astrakhan, Ulyanovsk', 'Europe'),
  buildItem('Asia/Dubai', '(UTC+04:00) Abu Dhabi, Muscat', 'Asia', 'GST'),
  buildItem('Europe/Samara', '(UTC+04:00) Izhevsk, Samara', 'Europe'),
  buildItem('Asia/Baku', '(UTC+04:00) Baku', 'Asia', 'AZT'),

  // UTC+04:30
  buildItem('Asia/Kabul', '(UTC+04:30) Kabul', 'Asia', 'AFT'),

  // UTC+05:00
  buildItem('Asia/Yekaterinburg', '(UTC+05:00) Ekaterinburg', 'Asia'),
  buildItem('Asia/Karachi', '(UTC+05:00) Islamabad, Karachi', 'Asia', 'PKT'),
  buildItem('Asia/Tashkent', '(UTC+05:00) Ashgabat, Tashkent', 'Asia', 'UZT TMT'),
  buildItem('Asia/Almaty', '(UTC+05:00) Astana', 'Asia'),

  // UTC+05:30
  buildItem('Asia/Colombo', '(UTC+05:30) Sri Jayawardenepura', 'Asia', 'SLST'),
  buildItem('Asia/Kolkata', '(UTC+05:30) Chennai, Kolkata, Mumbai, New Delhi', 'Asia', 'IST'),

  // UTC+05:45
  buildItem('Asia/Kathmandu', '(UTC+05:45) Kathmandu', 'Asia', 'NPT'),

  // UTC+06:00
  buildItem('Asia/Omsk', '(UTC+06:00) Omsk', 'Asia'),
  buildItem('Asia/Dhaka', '(UTC+06:00) Dhaka', 'Asia', 'BST BDT'),
  buildItem('Asia/Bishkek', '(UTC+06:00) Bishkek', 'Asia', 'KGT'),

  // UTC+06:30
  buildItem('Asia/Yangon', '(UTC+06:30) Yangon (Rangoon)', 'Asia', 'MMT'),

  // UTC+07:00
  buildItem('Asia/Krasnoyarsk', '(UTC+07:00) Krasnoyarsk', 'Asia'),
  buildItem('Asia/Novosibirsk', '(UTC+07:00) Novosibirsk', 'Asia'),
  buildItem('Asia/Tomsk', '(UTC+07:00) Tomsk', 'Asia'),
  buildItem('Asia/Bangkok', '(UTC+07:00) Bangkok, Hanoi, Jakarta', 'Asia', 'ICT WIB'),
  buildItem('Asia/Barnaul', '(UTC+07:00) Barnaul, Gorno-Altaysk', 'Asia'),
  buildItem('Asia/Hovd', '(UTC+07:00) Hovd', 'Asia', 'HOVT'),

  // UTC+08:00
  buildItem('Australia/Perth', '(UTC+08:00) Perth', 'Australia', 'AWST'),
  buildItem('Asia/Taipei', '(UTC+08:00) Taipei', 'Asia', 'CST'),
  buildItem('Asia/Ulaanbaatar', '(UTC+08:00) Ulaanbaatar', 'Asia', 'ULAT'),
  buildItem('Asia/Shanghai', '(UTC+08:00) Beijing, Chongqing, Hong Kong, Urumqi', 'Asia', 'CST China Standard HKT'),
  buildItem('Asia/Irkutsk', '(UTC+08:00) Irkutsk', 'Asia'),
  buildItem('Asia/Singapore', '(UTC+08:00) Kuala Lumpur, Singapore', 'Asia', 'SGT MYT'),

  // UTC+08:45
  buildItem('Australia/Eucla', '(UTC+08:45) Eucla', 'Australia', 'ACWST'),

  // UTC+09:00
  buildItem('Asia/Seoul', '(UTC+09:00) Seoul', 'Asia', 'KST'),
  buildItem('Asia/Yakutsk', '(UTC+09:00) Yakutsk', 'Asia'),
  buildItem('Asia/Pyongyang', '(UTC+09:00) Pyongyang', 'Asia', 'KST'),
  buildItem('Asia/Chita', '(UTC+09:00) Chita', 'Asia'),
  buildItem('Asia/Tokyo', '(UTC+09:00) Osaka, Sapporo, Tokyo', 'Asia', 'JST'),

  // UTC+09:30
  buildItem('Australia/Darwin', '(UTC+09:30) Darwin', 'Australia', 'ACST'),
  buildItem('Australia/Adelaide', '(UTC+09:30) Adelaide', 'Australia', 'ACST ACDT'),

  // UTC+10:00
  buildItem('Australia/Hobart', '(UTC+10:00) Hobart', 'Australia', 'AEST AEDT'),
  buildItem('Asia/Vladivostok', '(UTC+10:00) Vladivostok', 'Asia'),
  buildItem('Pacific/Guam', '(UTC+10:00) Guam, Port Moresby', 'Pacific', 'ChST PGT'),
  buildItem('Australia/Brisbane', '(UTC+10:00) Brisbane', 'Australia', 'AEST'),
  buildItem('Australia/Sydney', '(UTC+10:00) Canberra, Melbourne, Sydney', 'Australia', 'AEST AEDT'),

  // UTC+10:30
  buildItem('Australia/Lord_Howe', '(UTC+10:30) Lord Howe Island', 'Australia', 'LHST LHDT'),

  // UTC+11:00
  buildItem('Pacific/Norfolk', '(UTC+11:00) Norfolk Island', 'Pacific', 'NFT'),
  buildItem('Asia/Sakhalin', '(UTC+11:00) Sakhalin', 'Asia'),
  buildItem('Pacific/Guadalcanal', '(UTC+11:00) Solomon Is., New Caledonia', 'Pacific', 'SBT NCT'),
  buildItem('Pacific/Bougainville', '(UTC+11:00) Bougainville Island', 'Pacific'),
  buildItem('Asia/Srednekolymsk', '(UTC+11:00) Chokurdakh', 'Asia'),
  buildItem('Asia/Magadan', '(UTC+11:00) Magadan', 'Asia'),

  // UTC+12:00
  buildItem('Pacific/Fiji', '(UTC+12:00) Fiji', 'Pacific', 'FJT FJST'),
  buildItem('Asia/Kamchatka', '(UTC+12:00) Petropavlovsk-Kamchatsky - Old', 'Asia', 'PETT'),
  buildItem('Pacific/Tarawa', '(UTC+12:00) Coordinated Universal Time+12', 'Pacific'),
  buildItem('Asia/Anadyr', '(UTC+12:00) Anadyr, Petropavlovsk-Kamchatsky', 'Asia', 'ANAT PETT'),
  buildItem('Pacific/Auckland', '(UTC+12:00) Auckland, Wellington', 'Pacific', 'NZST NZDT'),

  // UTC+12:45
  buildItem('Pacific/Chatham', '(UTC+12:45) Chatham Islands', 'Pacific', 'CHAST CHADT'),

  // UTC+13:00
  buildItem('Pacific/Apia', '(UTC+13:00) Samoa', 'Pacific', 'WST'),
  buildItem('Pacific/Tongatapu', '(UTC+13:00) Nuku\'alofa', 'Pacific', 'TOT'),
  buildItem('Pacific/Fakaofo', '(UTC+13:00) Coordinated Universal Time+13', 'Pacific'),

  // UTC+14:00
  buildItem('Pacific/Kiritimati', '(UTC+14:00) Kiritimati Island', 'Pacific', 'LINT'),
];

/**
 * Curated subset matching the admin Enum dropdown in the manifest (~50 entries).
 * These are the same IANA IDs the admin can choose from in form editor, so the
 * user's Combobox shows the same shortlist instead of all 141 Windows zones.
 */
const CURATED_TIMEZONE_IDS: ReadonlySet<string> = new Set([
  'Etc/GMT+12',
  'Pacific/Midway',
  'Pacific/Honolulu',
  'America/Anchorage',
  'America/Los_Angeles',
  'America/Denver',
  'America/Phoenix',
  'America/Chicago',
  'America/Mexico_City',
  'America/New_York',
  'America/Bogota',
  'America/Halifax',
  'America/Santiago',
  'America/St_Johns',
  'America/Sao_Paulo',
  'America/Argentina/Buenos_Aires',
  'America/Godthab',
  'Atlantic/Azores',
  'UTC',
  'Europe/London',
  'Africa/Lagos',
  'Europe/Berlin',
  'Europe/Brussels',
  'Europe/Warsaw',
  'Europe/Helsinki',
  'Europe/Bucharest',
  'Asia/Jerusalem',
  'Africa/Cairo',
  'Africa/Johannesburg',
  'Europe/Istanbul',
  'Europe/Moscow',
  'Asia/Riyadh',
  'Africa/Nairobi',
  'Asia/Tehran',
  'Asia/Dubai',
  'Asia/Karachi',
  'Asia/Kolkata',
  'Asia/Dhaka',
  'Asia/Bangkok',
  'Asia/Shanghai',
  'Asia/Singapore',
  'Australia/Perth',
  'Asia/Tokyo',
  'Asia/Seoul',
  'Australia/Adelaide',
  'Australia/Sydney',
  'Pacific/Guadalcanal',
  'Pacific/Auckland',
  'Pacific/Apia',
  'Pacific/Kiritimati',
]);

/** Curated list used by the user-facing Combobox — matches admin Enum options. */
export const CURATED_TIMEZONE_LIST: TimezoneListItem[] = TIMEZONE_LIST.filter(tz =>
  CURATED_TIMEZONE_IDS.has(tz.ianaId)
);

/** Pre-built map from ianaId to display name for O(1) lookup */
export const TIMEZONE_DISPLAY_NAME_MAP: ReadonlyMap<string, string> = new Map(
  TIMEZONE_LIST.map(tz => [tz.ianaId, tz.displayName])
);

/** Pre-built map from ianaId to region for grouping */
export const TIMEZONE_REGION_MAP: ReadonlyMap<string, string> = new Map(
  TIMEZONE_LIST.map(tz => [tz.ianaId, tz.region])
);

export function getDisplayName(ianaId: string): string {
  return TIMEZONE_DISPLAY_NAME_MAP.get(ianaId) ?? ianaId;
}

/**
 * Returns the display name without the leading "(UTC±HH:MM) " prefix.
 * E.g., "(UTC-05:00) Eastern Time (US & Canada)" → "Eastern Time (US & Canada)"
 */
export function getShortDisplayName(ianaId: string): string {
  const full = getDisplayName(ianaId);
  return full.replace(/^\(UTC[^)]*\)\s*/, '');
}
