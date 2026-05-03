# Timezone Display

A Power Apps Component Framework (PCF) control that displays a Dataverse DateTime field value across multiple timezones on a model-driven app form.

Admins pick up to three default timezones and set an optional label for each (e.g. "HQ", "Singapore Office"). End users can add more timezones on the fly, which persist per-record across sessions via `localStorage`.

## Features

- Binds to any `DateAndTime` field on a model-driven app form
- Two display modes: a compact **table** or a richer **cards** layout with day/night theming based on admin-configured business hours
- Admins configure up to three default timezone rows (Enum dropdowns) with optional custom labels
- End users can add their own timezones at runtime, up to a configurable limit
- Live "Now:" time in each zone alongside the bound field conversion
- `+1d` / `-1d` badge when the converted time crosses a date boundary
- Full keyboard navigation (Arrow keys to move, Delete/Backspace to remove)
- WCAG 2.1 AA accessible with screen-reader announcements
- Zero external network calls — uses the native `Intl.DateTimeFormat` API
- Works with both `DateTimeUtc` and `UserLocal` Dataverse field behaviors
- Virtual control — shares the platform's React 16.14 and Fluent UI v9 instances

## Screenshots

**Cards mode** — end-user view on a Dynamics 365 form. Day/night theming reflects each zone's local time; the `+1d` badge marks zones where the converted time crosses a date boundary. End users can add their own zones (with the `×` to remove), and additions persist per-record.

![Cards mode on a model-driven form](docs/screenshots/cards-mode-hero.jpg)

**Table mode** — a denser layout for forms where vertical space matters.

![Table mode on a model-driven form](docs/screenshots/table-mode.jpg)

**Admin configuration** — pick the bound DateTime field and up to three default timezones with optional custom labels, all in the standard form designer properties panel.

![Admin configuration in the form designer](docs/screenshots/admin-configuration.jpg)

**Adding a timezone at runtime** — end users pick from a curated list of ~50 IANA zones, organized by UTC offset.

![End user adding a timezone](docs/screenshots/end-user-add-timezone.jpg)

## Installation

1. Download the latest managed solution zip from the [Releases page](https://github.com/biriukovyurii/pcf-timezone-display/releases).
2. Open [make.powerapps.com](https://make.powerapps.com) → **Solutions** → **Import solution**.
3. Upload the zip and follow the import wizard.
4. Open your form in the form designer, select a DateTime field, and under **Components** pick **Timezone Display**.

## Configuration

All configuration is done via the control's properties panel in the form designer. No code changes are needed.

| Property | Type | Default | Description |
|---|---|---|---|
| **Date/Time Field** | DateAndTime | *(required)* | The field to display across timezones. |
| **Timezone 1** | Enum | *None* | First default timezone. Pick from ~50 curated IANA zones covering every major UTC offset. |
| **Timezone 1 Label** | Text | *(empty)* | Optional custom label for the first row (e.g. "HQ"). Leave empty to use the zone's display name. |
| **Timezone 2** | Enum | *None* | Second default timezone. |
| **Timezone 2 Label** | Text | *(empty)* | Optional custom label. |
| **Timezone 3** | Enum | *None* | Third default timezone. |
| **Timezone 3 Label** | Text | *(empty)* | Optional custom label. |
| **Display Mode** | Enum | `table` | `table` (compact rows) or `cards` (larger cards with day/night theming). |
| **Max User Timezones** | Whole number | `5` | Maximum number of timezones an end user can add (range 1–50). |
| **Business Hours Start** | Whole number | `9` | Hour daytime begins, used by card day/night theming (0–23). |
| **Business Hours End** | Whole number | `18` | Hour daytime ends, exclusive (1–24). |

### Example — "Table" mode for a sales team

- Timezone 1: `(UTC-05:00) Eastern Time (US & Canada)`, label: `NY`
- Timezone 2: `(UTC+00:00) Dublin, Edinburgh, Lisbon, London`, label: `London`
- Timezone 3: `(UTC+09:00) Osaka, Sapporo, Tokyo`, label: `Tokyo`
- Display Mode: `table`

### Example — "Cards" mode for a global operations form

- Timezone 1: `UTC`
- Timezone 2: `(UTC+02:00) Jerusalem`
- Timezone 3: `(UTC+05:30) Chennai, Kolkata, Mumbai, New Delhi`
- Display Mode: `cards`
- Business Hours Start: `8`
- Business Hours End: `19`

Cards in the 8:00–19:00 local window render with a light background; outside that range they switch to a dark "night" gradient.

## Browser support

Latest two major versions of Edge, Chrome, Firefox, and Safari. Internet Explorer is not supported.

The control relies on `Intl.DateTimeFormat` with IANA timezone identifiers (native in all supported browsers) and `localStorage` for user timezone persistence. If `localStorage` is blocked (private mode, strict policy), the control still works but user additions don't persist between sessions.

## Development

### Prerequisites

- Node.js 18+
- npm 9+
- [Power Platform CLI](https://learn.microsoft.com/en-us/power-platform/developer/cli/introduction) (`pac`)
- MSBuild (Visual Studio Build Tools 2022 or later) for packaging the solution zip

### Build

```bash
cd src
npm install
npm run build     # production build of the PCF control
npm test          # 62 unit tests
npm run start     # PCF test harness at http://localhost:8181
```

### Packaging the solution zip

```bash
cd Solution
dotnet build YBLabsTimezoneDisplay.cdsproj -p:Configuration=Release
# Output: Solution/bin/Release/YBLabsTimezoneDisplay.zip
```

### Project layout

```
src/TimezoneDisplay/
  index.ts                       PCF lifecycle class
  ControlManifest.Input.xml      Component manifest
  TimezoneDisplayApp.tsx         Root React component
  components/                    UI pieces (Table, Cards, Row, AddTimezone, etc.)
  hooks/                         useCurrentTime, useTimezoneStorage, useTimezoneSearch
  utils/                         Time conversion, config parsing, timezone list
  types/                         Shared TypeScript types
  __tests__/                     Jest unit tests
Solution/                        Dataverse solution wrapper (.cdsproj)
```

### Version bumping

Three places must stay in sync when releasing:

1. `src/TimezoneDisplay/ControlManifest.Input.xml` — `version` attribute on `<control>`
2. `src/package.json` — `version` field
3. `Solution/src/Other/Solution.xml` — `<Version>` element

## License

MIT — see [LICENSE](LICENSE).
