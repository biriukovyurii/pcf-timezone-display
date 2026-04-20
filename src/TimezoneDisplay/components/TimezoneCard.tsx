import * as React from 'react';
import { makeStyles, mergeClasses, tokens } from '@fluentui/react-components';
import { WeatherSunnyRegular, WeatherMoonRegular } from '@fluentui/react-icons';
import { TimezoneEntry } from '../types';
import { RemoveButton } from './RemoveButton';
import { DayOffsetBadge } from './DayOffsetBadge';
import {
  getDayOffset,
  getHourInTimezone,
  getUtcOffsetLabel,
  isDaytime,
  formatInTimezone,
  stripUtcPrefix,
} from '../utils/dateTimeUtils';
import { getDisplayName } from '../utils/timezoneList';

const useStyles = makeStyles({
  card: {
    display: 'flex',
    alignItems: 'center',
    borderRadius: '8px',
    padding: '12px 16px',
    position: 'relative',
    transition: 'box-shadow 150ms ease',
    border: '1px solid #e0e0e0',
    backgroundColor: '#ffffff',
    gap: '16px',
    minHeight: '56px',
    ':hover': {
      boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
    },
    ':focus': {
      outlineOffset: '-2px',
    },
    '@media (prefers-reduced-motion: reduce)': {
      transition: 'none',
    },
  },
  cardRemovable: {
    paddingRight: '44px',
  },
  nightCard: {
    backgroundImage: 'linear-gradient(135deg, #1b2a4a 0%, #243b6a 100%)',
    borderTopColor: '#2d4a7a',
    borderRightColor: '#2d4a7a',
    borderBottomColor: '#2d4a7a',
    borderLeftColor: '#2d4a7a',
    color: '#e8edf5',
  },
  userAccent: {
    borderLeft: '3px solid #0f6cbd',
  },
  leftSection: {
    display: 'flex',
    flexDirection: 'column',
    minWidth: '120px',
    flexShrink: 0,
    gap: '2px',
  },
  cityRow: {
    display: 'flex',
    alignItems: 'center',
    gap: '6px',
  },
  cityName: {
    fontSize: '14px',
    fontWeight: tokens.fontWeightSemibold,
    whiteSpace: 'nowrap',
    overflow: 'hidden',
    textOverflow: 'ellipsis',
  },
  offsetLabel: {
    fontSize: '11px',
    color: '#8a8a8a',
  },
  nightOffsetLabel: {
    color: '#7a8da8',
  },
  sunIcon: {
    flexShrink: 0,
    fontSize: '14px',
    color: '#d4a017',
  },
  moonIcon: {
    flexShrink: 0,
    fontSize: '14px',
    color: '#99a8c2',
  },
  centerSection: {
    display: 'flex',
    alignItems: 'baseline',
    gap: '6px',
    flexShrink: 0,
  },
  timeDisplay: {
    fontSize: '28px',
    fontWeight: tokens.fontWeightRegular,
    letterSpacing: '-0.5px',
    lineHeight: '1.1',
    fontVariantNumeric: 'tabular-nums',
  },
  ampm: {
    fontSize: '13px',
    fontWeight: tokens.fontWeightRegular,
    letterSpacing: '0',
  },
  nullTime: {
    color: '#bbb',
  },
  nightNullTime: {
    color: '#556b8a',
  },
  rightSection: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'flex-end',
    marginLeft: 'auto',
    gap: '2px',
    flexShrink: 0,
  },
  dateText: {
    fontSize: '12px',
    color: '#8a8a8a',
    whiteSpace: 'nowrap',
  },
  nightDateText: {
    color: '#7a8da8',
  },
  currentTime: {
    fontSize: '11px',
    color: '#999',
  },
  nightCurrentTime: {
    color: '#6a7f9e',
  },
  removeWrap: {
    position: 'absolute',
    top: '6px',
    right: '6px',
  },
  entranceAnimation: {
    animationName: {
      from: { opacity: '0', transform: 'translateY(4px)' },
      to: { opacity: '1', transform: 'translateY(0)' },
    },
    animationDuration: '200ms',
    animationTimingFunction: 'ease-out',
    animationFillMode: 'both',
    '@media (prefers-reduced-motion: reduce)': {
      animationDuration: '0ms',
    },
  },
  // Narrow layout: stack vertically inside card
  narrowCard: {
    flexDirection: 'column',
    alignItems: 'flex-start',
    gap: '6px',
    padding: '12px 14px',
  },
  narrowRightSection: {
    marginLeft: '0',
    alignItems: 'flex-start',
    flexDirection: 'row',
    gap: '8px',
  },
});

export interface TimezoneCardProps {
  entry: TimezoneEntry;
  utcMoment: Date | null;
  currentTime: Date;
  referenceIanaId: string;
  formatOptions: Intl.DateTimeFormatOptions;
  showCurrentTime: boolean;
  containerWidth: number;
  allowRemoveDefaults: boolean;
  businessHoursStart: number;
  businessHoursEnd: number;
  onRemove: (ianaId: string) => void;
  tabIndex: number;
  onKeyDown: (e: React.KeyboardEvent, ianaId: string) => void;
}

const TimezoneCardInner: React.FC<TimezoneCardProps> = ({
  entry,
  utcMoment,
  currentTime,
  referenceIanaId,
  formatOptions,
  showCurrentTime,
  containerWidth,
  allowRemoveDefaults,
  businessHoursStart,
  businessHoursEnd,
  onRemove,
  tabIndex,
  onKeyDown,
}) => {
  const styles = useStyles();

  const displayName = stripUtcPrefix(entry.label ?? getDisplayName(entry.ianaId));
  const dayOffset = utcMoment !== null ? getDayOffset(utcMoment, entry.ianaId, referenceIanaId) : 0;

  const hourSourceTime = utcMoment ?? currentTime;
  const hour = getHourInTimezone(hourSourceTime, entry.ianaId);
  const daytime = isDaytime(hour, businessHoursStart, businessHoursEnd);
  const utcOffset = getUtcOffsetLabel(entry.ianaId, hourSourceTime);
  const canRemove = entry.source === 'user' || allowRemoveDefaults;

  const handleRemove = React.useCallback(() => {
    onRemove(entry.ianaId);
  }, [onRemove, entry.ianaId]);

  const handleKeyDown = React.useCallback(
    (e: React.KeyboardEvent) => {
      onKeyDown(e, entry.ianaId);
    },
    [onKeyDown, entry.ianaId]
  );

  // Format time parts for large display
  const timeFormatOpts: Intl.DateTimeFormatOptions = {
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
  };
  const dateFormatOpts: Intl.DateTimeFormatOptions = {
    month: 'short',
    day: 'numeric',
    ...(containerWidth >= 500 ? { year: 'numeric' as const } : {}),
  };

  let timeStr = '';
  let ampmStr = '';
  let dateStr = '';
  if (utcMoment !== null) {
    const fullTime = formatInTimezone(utcMoment, entry.ianaId, timeFormatOpts);
    // Split "3:00 PM" into time + ampm
    const match = /^([\d:]+)\s*(AM|PM)$/i.exec(fullTime);
    if (match) {
      timeStr = match[1];
      ampmStr = match[2];
    } else {
      timeStr = fullTime;
    }
    dateStr = formatInTimezone(utcMoment, entry.ianaId, dateFormatOpts);
  }

  const currentTimeStr = showCurrentTime
    ? formatInTimezone(currentTime, entry.ianaId, timeFormatOpts)
    : '';

  const cardClass = mergeClasses(
    styles.card,
    styles.entranceAnimation,
    !daytime && styles.nightCard,
    canRemove && styles.cardRemovable
  );

  const icon = daytime
    ? <WeatherSunnyRegular className={styles.sunIcon} />
    : <WeatherMoonRegular className={styles.moonIcon} />;

  return (
    <div
      role="listitem"
      tabIndex={tabIndex}
      onKeyDown={handleKeyDown}
      aria-label={`${displayName} timezone`}
      className={cardClass}
    >
      {/* Left: city + icon + offset */}
      <div className={styles.leftSection}>
        <div className={styles.cityRow}>
          {icon}
          <span className={styles.cityName}>{displayName}</span>
        </div>
        <span className={mergeClasses(styles.offsetLabel, !daytime && styles.nightOffsetLabel)}>
          {utcOffset}
        </span>
      </div>

      {/* Center: large time */}
      <div className={styles.centerSection}>
        {utcMoment === null ? (
          <span className={mergeClasses(styles.timeDisplay, styles.nullTime, !daytime && styles.nightNullTime)}>
            &mdash;
          </span>
        ) : (
          <>
            <span className={styles.timeDisplay}>
              {timeStr}
              {ampmStr && <span className={styles.ampm}> {ampmStr}</span>}
            </span>
            {dayOffset !== 0 && <DayOffsetBadge offset={dayOffset} />}
          </>
        )}
      </div>

      {/* Right: date + current time */}
      <div className={styles.rightSection}>
        {dateStr && (
          <span className={mergeClasses(styles.dateText, !daytime && styles.nightDateText)}>
            {dateStr}
          </span>
        )}
        {showCurrentTime && currentTimeStr && (
          <span className={mergeClasses(styles.currentTime, !daytime && styles.nightCurrentTime)}>
            Now: {currentTimeStr}
          </span>
        )}
      </div>

      {/* Remove button */}
      {canRemove && (
        <div className={styles.removeWrap}>
          <RemoveButton displayName={displayName} onRemove={handleRemove} />
        </div>
      )}
    </div>
  );
};

export const TimezoneCard = React.memo(TimezoneCardInner, (prev, next) => {
  return (
    prev.entry.ianaId === next.entry.ianaId &&
    prev.entry.source === next.entry.source &&
    prev.entry.label === next.entry.label &&
    prev.utcMoment?.getTime() === next.utcMoment?.getTime() &&
    prev.currentTime.getTime() === next.currentTime.getTime() &&
    prev.referenceIanaId === next.referenceIanaId &&
    prev.showCurrentTime === next.showCurrentTime &&
    prev.containerWidth === next.containerWidth &&
    prev.allowRemoveDefaults === next.allowRemoveDefaults &&
    prev.businessHoursStart === next.businessHoursStart &&
    prev.businessHoursEnd === next.businessHoursEnd &&
    prev.tabIndex === next.tabIndex
  );
});

TimezoneCard.displayName = 'TimezoneCard';
