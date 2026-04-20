/**
 * Core type definitions for the TimezoneDisplay PCF component.
 */

export interface TimezoneEntry {
  ianaId: string;
  source: 'default' | 'user';
  label?: string; // custom label from admin config
}

export interface AdminTimezone {
  ianaId: string;
  label: string; // custom label from admin, or falls back to short display name
}

export type DisplayMode = 'table' | 'cards';

export interface ComponentConfig {
  adminTimezones: AdminTimezone[];
  userTimezone: string;
  showCurrentTime: boolean;
  currentTimeRefreshMs: number;
  maxUserTimezones: number;
  allowUserAdd: boolean;
  allowUserRemoveDefaults: boolean;
  persistUserTimezones: boolean;
  localStorageKey: string;
  displayMode: DisplayMode;
  businessHoursStart: number;
  businessHoursEnd: number;
}

export interface TimezoneListItem {
  ianaId: string;
  displayName: string;
  region: string;
  searchIndex: string;
}

export interface AppProps {
  utcMoment: Date | null;
  config: ComponentConfig;
  allocatedWidth: number;
  allocatedHeight: number;
  fieldDisplayName?: string;
}
