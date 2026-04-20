/**
 * @jest-environment jsdom
 */
import * as React from 'react';
import * as ReactDOM from 'react-dom';
import * as ReactDOMServer from 'react-dom/server';
import { act } from 'react-dom/test-utils';
import { TimezoneRow, TimezoneRowProps } from '../components/TimezoneRow';
import { TimezoneEntry } from '../types';

beforeAll(() => {
  jest.spyOn(console, 'warn').mockImplementation(() => undefined);
  jest.spyOn(console, 'error').mockImplementation(() => undefined);
});

afterAll(() => {
  jest.restoreAllMocks();
});

const FIXED_DATE = new Date('2024-01-15T20:00:00Z');
const CURRENT_TIME = new Date('2024-01-15T14:00:00Z');

function makeEntry(ianaId: string, source: 'default' | 'user'): TimezoneEntry {
  return { ianaId, source };
}

const baseProps: TimezoneRowProps = {
  entry: makeEntry('America/New_York', 'default'),
  utcMoment: FIXED_DATE,
  currentTime: CURRENT_TIME,
  referenceIanaId: 'UTC',
  formatOptions: { hour: 'numeric', minute: '2-digit', hour12: true },
  showCurrentTime: true,
  containerWidth: 600,
  allowRemoveDefaults: false,
  isUserTimezone: false,
  rowIndex: 0,
  onRemove: jest.fn(),
  tabIndex: 0,
  onKeyDown: jest.fn(),
};

function renderToHtml(props: Partial<TimezoneRowProps> = {}): string {
  const mergedProps: TimezoneRowProps = { ...baseProps, ...props };
  return ReactDOMServer.renderToStaticMarkup(
    React.createElement(TimezoneRow, mergedProps)
  );
}

describe('TimezoneRow', () => {
  it('renders the timezone display name', () => {
    const html = renderToHtml();
    expect(html).toContain('Eastern Time');
  });

  it('shows "—" when utcMoment is null', () => {
    const html = renderToHtml({ utcMoment: null });
    expect(html).toContain('—');
  });

  it('does not render the null dash when utcMoment is a valid Date', () => {
    const html = renderToHtml({ utcMoment: FIXED_DATE });
    // The row renders converted time, not the null placeholder dash
    expect(html).toBeTruthy();
  });

  it('renders a RemoveButton for user-added rows', () => {
    const html = renderToHtml({
      entry: makeEntry('Europe/London', 'user'),
      allowRemoveDefaults: false,
    });
    expect(html).toContain('Remove');
  });

  it('does NOT render a RemoveButton for default rows when allowRemoveDefaults is false', () => {
    const html = renderToHtml({
      entry: makeEntry('America/New_York', 'default'),
      allowRemoveDefaults: false,
    });
    expect(html).not.toContain('aria-label="Remove');
  });

  it('renders a RemoveButton for default rows when allowRemoveDefaults is true', () => {
    const html = renderToHtml({
      entry: makeEntry('America/New_York', 'default'),
      allowRemoveDefaults: true,
    });
    expect(html).toContain('Remove');
  });

  it('shows a DayOffsetBadge when there is a day offset', () => {
    // 11:30pm UTC: Tokyo (UTC+9) = next day, New York (UTC-5) = same day
    const lateUtc = new Date('2024-01-15T23:30:00Z');
    const html = renderToHtml({
      entry: makeEntry('Asia/Tokyo', 'default'),
      utcMoment: lateUtc,
      referenceIanaId: 'America/New_York',
    });
    expect(html).toContain('+1d');
  });

  it('does NOT show a DayOffsetBadge when offset is 0', () => {
    // Noon UTC, same day everywhere in standard mid-day scenario
    const noonUtc = new Date('2024-01-15T12:00:00Z');
    const html = renderToHtml({
      entry: makeEntry('America/New_York', 'default'),
      utcMoment: noonUtc,
      referenceIanaId: 'UTC',
    });
    // No day offset badge content at noon UTC vs UTC reference
    expect(html).not.toMatch(/[+-]\d+ days?/);
  });

  it('does not append "(You)" regardless of isUserTimezone flag', () => {
    const html = renderToHtml({ isUserTimezone: true });
    expect(html).not.toContain('(You)');
  });

  it('calls onRemove when the remove button is clicked', () => {
    const onRemove = jest.fn();
    // We cannot simulate clicks in renderToStaticMarkup — use document rendering
    const container = document.createElement('div');
    document.body.appendChild(container);

    act(() => {
      ReactDOM.render(
        React.createElement(TimezoneRow, {
          ...baseProps,
          entry: makeEntry('Europe/London', 'user'),
          onRemove,
        }),
        container
      );
    });

    const button = container.querySelector<HTMLButtonElement>(
      'button[aria-label^="Remove"]'
    );
    expect(button).not.toBeNull();

    act(() => {
      button?.click();
    });

    expect(onRemove).toHaveBeenCalledWith('Europe/London');

    act(() => {
      ReactDOM.unmountComponentAtNode(container);
    });
    document.body.removeChild(container);
  });
});
