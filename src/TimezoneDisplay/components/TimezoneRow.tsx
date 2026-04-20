import * as React from 'react';
import { makeStyles, mergeClasses, tokens } from '@fluentui/react-components';
import { WeatherSunnyRegular, WeatherMoonRegular } from '@fluentui/react-icons';
import { TimezoneEntry } from '../types';
import { TimezoneLabel } from './TimezoneLabel';
import { ConvertedTimeCell } from './ConvertedTimeCell';
import { CurrentTimeCell } from './CurrentTimeCell';
import { RemoveButton } from './RemoveButton';
import { getDayOffset, getHourInTimezone, getUtcOffsetLabel, isDaytime, stripUtcPrefix } from '../utils/dateTimeUtils';
import { getDisplayName } from '../utils/timezoneList';

const useStyles = makeStyles({
  row: {
    display: 'contents',
    ':hover > *': {
      backgroundColor: '#eef0f3',
    },
    ':focus-within > *': {
      backgroundColor: '#eef0f3',
    },
  },
  cell: {
    display: 'flex',
    alignItems: 'center',
    padding: `${tokens.spacingVerticalS} ${tokens.spacingHorizontalS}`,
    borderBottom: `1px solid ${tokens.colorNeutralStroke2}`,
    transition: 'background-color 100ms ease',
    '@media (prefers-reduced-motion: reduce)': {
      transition: 'none',
    },
  },
  removeCell: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'flex-end',
    padding: `${tokens.spacingVerticalXXS} ${tokens.spacingHorizontalXS}`,
    borderBottom: `1px solid ${tokens.colorNeutralStroke2}`,
    transition: 'background-color 100ms ease',
    '@media (prefers-reduced-motion: reduce)': {
      transition: 'none',
    },
  },
  entranceAnimation: {
    animationName: {
      from: { opacity: '0' },
      to: { opacity: '1' },
    },
    animationDuration: '200ms',
    animationTimingFunction: 'ease-in',
    animationFillMode: 'both',
    '@media (prefers-reduced-motion: reduce)': {
      animationDuration: '0ms',
    },
  },
  zebraBg: {
    backgroundColor: '#f7f8fa',
  },
  userRowBg: {
    backgroundColor: '#e7f1fb',
  },
  userRowFirstCell: {
    boxShadow: 'inset 3px 0 0 #0f6cbd',
  },
  sunIcon: {
    flexShrink: 0,
    fontSize: '16px',
    color: '#d4a017',
  },
  moonIcon: {
    flexShrink: 0,
    fontSize: '16px',
    color: tokens.colorNeutralForeground3,
  },
});

export interface TimezoneRowProps {
  entry: TimezoneEntry;
  utcMoment: Date | null;
  currentTime: Date;
  referenceIanaId: string;
  formatOptions: Intl.DateTimeFormatOptions;
  showCurrentTime: boolean;
  containerWidth: number;
  allowRemoveDefaults: boolean;
  isUserTimezone: boolean;
  rowIndex: number;
  onRemove: (ianaId: string) => void;
  tabIndex: number;
  onKeyDown: (e: React.KeyboardEvent, ianaId: string) => void;
  'aria-rowindex'?: number;
}

const TimezoneRowInner: React.FC<TimezoneRowProps> = ({
  entry,
  utcMoment,
  currentTime,
  referenceIanaId,
  formatOptions,
  showCurrentTime,
  containerWidth,
  allowRemoveDefaults,
  isUserTimezone,
  rowIndex,
  onRemove,
  tabIndex,
  onKeyDown,
  'aria-rowindex': ariaRowIndex,
}) => {
  const styles = useStyles();

  const displayName = stripUtcPrefix(entry.label ?? getDisplayName(entry.ianaId));
  const dayOffset = utcMoment !== null ? getDayOffset(utcMoment, entry.ianaId, referenceIanaId) : 0;

  const showCurrentTimeCol = showCurrentTime && containerWidth >= 400;
  const canRemove = entry.source === 'user' || allowRemoveDefaults;

  // Dynamic UTC offset — reflects actual offset (DST-aware), not static display name
  const utcOffset = getUtcOffsetLabel(entry.ianaId, utcMoment ?? currentTime);

  // Business hours indicator based on the displayed (field) time in this timezone.
  // Falls back to current wall clock when there is no field value.
  const hourSourceTime = utcMoment ?? currentTime;
  const hour = getHourInTimezone(hourSourceTime, entry.ianaId);
  const daytime = isDaytime(hour);
  const businessIcon = daytime
    ? <WeatherSunnyRegular className={styles.sunIcon} />
    : <WeatherMoonRegular className={styles.moonIcon} />;

  // Row background: user timezone > zebra striping
  const bgClass = isUserTimezone
    ? styles.userRowBg
    : rowIndex % 2 === 1
      ? styles.zebraBg
      : undefined;

  const handleRemove = React.useCallback(() => {
    onRemove(entry.ianaId);
  }, [onRemove, entry.ianaId]);

  const handleKeyDown = React.useCallback(
    (e: React.KeyboardEvent) => {
      onKeyDown(e, entry.ianaId);
    },
    [onKeyDown, entry.ianaId]
  );

  const firstCellAccent = isUserTimezone ? styles.userRowFirstCell : undefined;
  const cellClass = mergeClasses(styles.cell, styles.entranceAnimation, bgClass, firstCellAccent);
  const removeCellClass = mergeClasses(styles.removeCell, styles.entranceAnimation, bgClass);
  const timeCellClass = mergeClasses(styles.entranceAnimation, bgClass);

  return (
    <div
      role="row"
      tabIndex={tabIndex}
      onKeyDown={handleKeyDown}
      aria-label={`${displayName} timezone`}
      aria-rowindex={ariaRowIndex}
      className={styles.row}
    >
      <div className={cellClass} role="gridcell">
        <TimezoneLabel
          displayName={displayName}
          icon={businessIcon}
          utcOffsetLabel={utcOffset}
        />
      </div>
      <ConvertedTimeCell
        utcMoment={utcMoment}
        ianaId={entry.ianaId}
        formatOptions={formatOptions}
        dayOffset={dayOffset}
        className={timeCellClass}
      />
      {showCurrentTimeCol && (
        <CurrentTimeCell
          currentTime={currentTime}
          ianaId={entry.ianaId}
          formatOptions={formatOptions}
          abbreviated={containerWidth < 500}
          className={timeCellClass}
        />
      )}
      <div className={removeCellClass} role="gridcell">
        {canRemove && (
          <RemoveButton displayName={displayName} onRemove={handleRemove} />
        )}
      </div>
    </div>
  );
};

export const TimezoneRow = React.memo(TimezoneRowInner, (prev, next) => {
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
    prev.isUserTimezone === next.isUserTimezone &&
    prev.rowIndex === next.rowIndex &&
    prev.tabIndex === next.tabIndex
  );
});

TimezoneRow.displayName = 'TimezoneRow';
