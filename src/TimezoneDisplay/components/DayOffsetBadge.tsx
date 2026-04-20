import * as React from 'react';
import { Text, makeStyles, tokens } from '@fluentui/react-components';

const useStyles = makeStyles({
  label: {
    flexShrink: 0,
    color: tokens.colorNeutralForeground2,
    fontSize: tokens.fontSizeBase200,
    fontWeight: tokens.fontWeightSemibold,
    whiteSpace: 'nowrap',
  },
});

export interface DayOffsetBadgeProps {
  offset: number;
}

export const DayOffsetBadge: React.FC<DayOffsetBadgeProps> = ({ offset }) => {
  const styles = useStyles();

  if (offset === 0) return null;

  const sign = offset > 0 ? '+' : '';
  const label = `${sign}${offset}d`;

  return (
    <Text
      size={200}
      className={styles.label}
      aria-label={`${Math.abs(offset)} ${Math.abs(offset) === 1 ? 'day' : 'days'} ${offset > 0 ? 'ahead' : 'behind'}`}
    >
      {label}
    </Text>
  );
};
