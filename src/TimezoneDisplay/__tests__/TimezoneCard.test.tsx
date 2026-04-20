/**
 * @jest-environment jsdom
 */
import * as React from 'react';
import * as ReactDOMServer from 'react-dom/server';
import { TimezoneCard, TimezoneCardProps } from '../components/TimezoneCard';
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

const baseProps: TimezoneCardProps = {
  entry: makeEntry('America/New_York', 'default'),
  utcMoment: FIXED_DATE,
  currentTime: CURRENT_TIME,
  referenceIanaId: 'UTC',
  formatOptions: { hour: 'numeric', minute: '2-digit', hour12: true },
  showCurrentTime: true,
  containerWidth: 600,
  allowRemoveDefaults: false,
  businessHoursStart: 9,
  businessHoursEnd: 18,
  onRemove: jest.fn(),
  tabIndex: 0,
  onKeyDown: jest.fn(),
};

function renderToHtml(props: Partial<TimezoneCardProps> = {}): string {
  const mergedProps: TimezoneCardProps = { ...baseProps, ...props };
  return ReactDOMServer.renderToStaticMarkup(
    React.createElement(TimezoneCard, mergedProps)
  );
}

describe('TimezoneCard', () => {
  it('renders the timezone display name', () => {
    const html = renderToHtml();
    expect(html).toContain('Eastern Time');
  });

  it('shows a dash when utcMoment is null', () => {
    const html = renderToHtml({ utcMoment: null });
    expect(html).toContain('—');
  });

  it('renders a RemoveButton for user-added cards', () => {
    const html = renderToHtml({
      entry: makeEntry('Europe/London', 'user'),
    });
    expect(html).toContain('Remove');
  });

  it('does NOT render a RemoveButton for default cards when allowRemoveDefaults is false', () => {
    const html = renderToHtml({
      entry: makeEntry('America/New_York', 'default'),
      allowRemoveDefaults: false,
    });
    expect(html).not.toContain('aria-label="Remove');
  });

  it('renders a RemoveButton for default cards when allowRemoveDefaults is true', () => {
    const html = renderToHtml({
      entry: makeEntry('America/New_York', 'default'),
      allowRemoveDefaults: true,
    });
    expect(html).toContain('Remove');
  });

  it('shows the UTC offset label', () => {
    const html = renderToHtml();
    // Should contain something like "GMT-5" or "UTC-5"
    expect(html).toMatch(/[GU][MT][TC]?[+-]/);
  });

  it('shows a DayOffsetBadge when there is a day offset', () => {
    const lateUtc = new Date('2024-01-15T23:30:00Z');
    const html = renderToHtml({
      entry: makeEntry('Asia/Tokyo', 'default'),
      utcMoment: lateUtc,
      referenceIanaId: 'America/New_York',
    });
    expect(html).toContain('+1d');
  });

  it('renders with role="listitem"', () => {
    const html = renderToHtml();
    expect(html).toContain('role="listitem"');
  });
});
