import * as React from 'react';
import { Text, makeStyles, mergeClasses, tokens } from '@fluentui/react-components';
import { formatInTimezone } from '../utils/dateTimeUtils';

const useStyles = makeStyles({
  root: {
    display: 'flex',
    alignItems: 'center',
    minWidth: 0,
    padding: `${tokens.spacingVerticalS} ${tokens.spacingHorizontalS}`,
    borderBottom: `1px solid ${tokens.colorNeutralStroke2}`,
  },
  timeText: {
    overflow: 'hidden',
    textOverflow: 'ellipsis',
    whiteSpace: 'nowrap',
    color: tokens.colorNeutralForeground2,
    fontStyle: 'italic',
  },
});

export interface CurrentTimeCellProps {
  currentTime: Date;
  ianaId: string;
  formatOptions: Intl.DateTimeFormatOptions;
  abbreviated: boolean;
  className?: string;
}

export const CurrentTimeCell: React.FC<CurrentTimeCellProps> = ({
  currentTime,
  ianaId,
  formatOptions,
  abbreviated,
  className,
}) => {
  const styles = useStyles();

  const abbreviatedOptions: Intl.DateTimeFormatOptions = abbreviated
    ? { hour: 'numeric', minute: '2-digit', hour12: true }
    : formatOptions;

  const formatted = formatInTimezone(currentTime, ianaId, abbreviatedOptions);

  return (
    <div className={mergeClasses(styles.root, className)} role="gridcell">
      <Text
        className={styles.timeText}
        aria-label={`Current time: ${formatted}`}
      >
        {formatted}
      </Text>
    </div>
  );
};
