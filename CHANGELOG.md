# Changelog

All notable changes to the Timezone Display component are documented here.

The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/) and the project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [1.1.3]

### Changed

- README now includes screenshots of Cards mode, Table mode, admin configuration, and the end-user "add timezone" flow on a real Dynamics 365 form.

## [1.1.2]

### Added

- Admin-configurable business hours (`BusinessHoursStart` and `BusinessHoursEnd`) drive the day/night theming in Cards mode. Defaults: 9–18.

### Changed

- The end-user timezone picker now shows the same ~50 curated entries as the admin Enum instead of the full 141-zone Windows list.
- The app is wrapped in a `FluentProvider` with `display: contents` so portaled Combobox dropdowns inherit theme styles without affecting the parent layout.

### Fixed

- Remove (X) button on user-added cards is now always visible. Previously styled with `opacity: 0` and no hover mechanism, making it invisible on all devices.
- Cards reserve right padding when removable so the X button doesn't overlap the date text.

## [1.1.0]

### Added

- **Cards** display mode with day/night theming. Admins choose `table` or `cards` via the new `DisplayMode` property.

## [1.0.7]

### Added

- Full UTC offset coverage restored in the admin Enum — every major UTC offset is represented in the ~50-entry curated list.

### Changed

- Admin config Enum trimmed to ~50 common timezones (down from 141). Clean dropdown without needing search.
- Clean display names via resx localization file (e.g. "Eastern Time (US & Canada)" instead of raw IANA IDs).

## [1.0.3]

### Removed

- Auto-included user timezone row. Redundant — the native Dataverse DateTime control already shows the user's local time.

## [1.0.2]

### Changed

- Stripped the redundant `(UTC+HH:MM)` prefix from display names; the offset is shown dynamically alongside each row.
- Responsive date format: compact (no year) under 500px container width.

### Fixed

- Virtual control compatibility: downgraded to the platform-supported React 16.14.0 so the control loads inside Dynamics 365.
- Apostrophe in "Nuku'alofa" timezone name.

## [1.0.0]

Initial release.

### Added

- Multi-timezone display for a bound `DateAndTime` field.
- Admin configures up to 3 default timezone rows via Enum dropdowns with optional custom labels.
- Runtime Combobox picker for end-user-added timezones, persisted per record via `localStorage`.
- Live "Now:" wall-clock time in each zone.
- `+1d` / `-1d` badge when the converted time crosses a date boundary.
- Keyboard navigation (Arrow keys, Delete/Backspace), ARIA roles, screen-reader announcements.
- Works with both `DateTimeUtc` and `UserLocal` Dataverse field behaviors.
- Zero external network calls — bundled IANA timezone list, native `Intl.DateTimeFormat`.
- Virtual control sharing platform React 16.14 and Fluent UI v9.
