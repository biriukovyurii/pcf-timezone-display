import * as React from 'react';
import { Text, makeStyles, tokens } from '@fluentui/react-components';

const useStyles = makeStyles({
  root: {
    display: 'flex',
    alignItems: 'center',
    gap: tokens.spacingHorizontalXS,
    minWidth: 0,
    overflow: 'hidden',
  },
  name: {
    overflow: 'hidden',
    textOverflow: 'ellipsis',
    whiteSpace: 'nowrap',
    flexShrink: 1,
    minWidth: 0,
  },
  offset: {
    flexShrink: 0,
    color: tokens.colorNeutralForeground3,
    whiteSpace: 'nowrap',
  },
});

export interface TimezoneLabelProps {
  displayName: string;
  icon?: React.ReactNode;
  utcOffsetLabel?: string;
}

export const TimezoneLabel: React.FC<TimezoneLabelProps> = ({
  displayName,
  icon,
  utcOffsetLabel,
}) => {
  const styles = useStyles();

  return (
    <div className={styles.root}>
      {icon}
      <Text
        size={300}
        weight="semibold"
        className={styles.name}
      >
        {displayName}
      </Text>
      {utcOffsetLabel && (
        <Text size={200} className={styles.offset}>
          {utcOffsetLabel}
        </Text>
      )}
    </div>
  );
};
