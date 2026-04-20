import * as React from 'react';
import { Text, makeStyles, mergeClasses, tokens } from '@fluentui/react-components';
import { formatInTimezone } from '../utils/dateTimeUtils';
import { DayOffsetBadge } from './DayOffsetBadge';

const useStyles = makeStyles({
  root: {
    display: 'flex',
    alignItems: 'center',
    gap: tokens.spacingHorizontalXS,
    minWidth: 0,
    padding: `${tokens.spacingVerticalS} ${tokens.spacingHorizontalS}`,
    borderBottom: `1px solid ${tokens.colorNeutralStroke2}`,
  },
  timeText: {
    overflow: 'hidden',
    textOverflow: 'ellipsis',
    whiteSpace: 'nowrap',
    color: tokens.colorNeutralForeground1,
  },
  nullText: {
    color: tokens.colorNeutralForeground3,
  },
});

export interface ConvertedTimeCellProps {
  utcMoment: Date | null;
  ianaId: string;
  formatOptions: Intl.DateTimeFormatOptions;
  dayOffset?: number;
  className?: string;
}

export const ConvertedTimeCell: React.FC<ConvertedTimeCellProps> = ({
  utcMoment,
  ianaId,
  formatOptions,
  dayOffset = 0,
  className,
}) => {
  const styles = useStyles();
  const rootClass = mergeClasses(styles.root, className);

  if (utcMoment === null) {
    return (
      <div className={rootClass} role="gridcell">
        <Text className={mergeClasses(styles.timeText, styles.nullText)} aria-label="No date value">
          —
        </Text>
      </div>
    );
  }

  const formatted = formatInTimezone(utcMoment, ianaId, formatOptions);

  return (
    <div className={rootClass} role="gridcell">
      <Text className={styles.timeText} aria-label={`Converted time: ${formatted}`}>{formatted}</Text>
      {dayOffset !== 0 && <DayOffsetBadge offset={dayOffset} />}
    </div>
  );
};
