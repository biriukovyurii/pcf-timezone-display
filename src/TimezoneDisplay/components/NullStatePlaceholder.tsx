import * as React from 'react';
import { Text, makeStyles, mergeClasses, tokens } from '@fluentui/react-components';
import { TimezoneLabel } from './TimezoneLabel';
import { CurrentTimeCell } from './CurrentTimeCell';
import { RemoveButton } from './RemoveButton';
import { getUtcOffsetLabel, stripUtcPrefix } from '../utils/dateTimeUtils';

const useStyles = makeStyles({
  row: {
    display: 'contents',
  },
  labelCell: {
    display: 'flex',
    alignItems: 'center',
    padding: `${tokens.spacingVerticalS} ${tokens.spacingHorizontalS}`,
    borderBottom: `1px solid ${tokens.colorNeutralStroke2}`,
  },
  nullCell: {
    display: 'flex',
    alignItems: 'center',
    padding: `${tokens.spacingVerticalS} ${tokens.spacingHorizontalS}`,
    borderBottom: `1px solid ${tokens.colorNeutralStroke2}`,
  },
  nullText: {
    color: tokens.colorNeutralForeground3,
  },
  removeCell: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'flex-end',
    padding: `${tokens.spacingVerticalXXS} ${tokens.spacingHorizontalXS}`,
    borderBottom: `1px solid ${tokens.colorNeutralStroke2}`,
  },
  zebraBg: {
    backgroundColor: '#f7f8fa',
  },
});

export interface NullStatePlaceholderProps {
  ianaId: string;
  displayName: string;
  showCurrentTime: boolean;
  currentTime: Date;
  formatOptions: Intl.DateTimeFormatOptions;
  containerWidth: number;
  isUserAdded: boolean;
  rowIndex: number;
  onRemove?: () => void;
  'aria-rowindex'?: number;
}

export const NullStatePlaceholder: React.FC<NullStatePlaceholderProps> = ({
  displayName,
  showCurrentTime,
  currentTime,
  ianaId,
  formatOptions,
  containerWidth,
  rowIndex,
  onRemove,
  'aria-rowindex': ariaRowIndex,
}) => {
  const styles = useStyles();
  const showCurrentTimeCol = showCurrentTime && containerWidth >= 400;

  const utcOffset = getUtcOffsetLabel(ianaId, currentTime);
  const bgClass = rowIndex % 2 === 1 ? styles.zebraBg : undefined;
  const labelCellClass = mergeClasses(styles.labelCell, bgClass);
  const nullCellClass = mergeClasses(styles.nullCell, bgClass);
  const removeCellClass = mergeClasses(styles.removeCell, bgClass);

  return (
    <div role="row" aria-rowindex={ariaRowIndex} className={styles.row}>
      <div role="gridcell" className={labelCellClass}>
        <TimezoneLabel displayName={displayName} utcOffsetLabel={utcOffset} />
      </div>
      <div className={nullCellClass} role="gridcell">
        <Text className={styles.nullText} aria-label="No date value">—</Text>
      </div>
      {showCurrentTimeCol && (
        <CurrentTimeCell
          currentTime={currentTime}
          ianaId={ianaId}
          formatOptions={formatOptions}
          abbreviated={containerWidth < 500}
          className={bgClass}
        />
      )}
      <div className={removeCellClass} role="gridcell">
        {onRemove && (
          <RemoveButton displayName={displayName} onRemove={onRemove} />
        )}
      </div>
    </div>
  );
};
