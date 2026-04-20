import * as React from 'react';
import { makeStyles, tokens } from '@fluentui/react-components';
import { TimezoneEntry, ComponentConfig } from '../types';
import { TimezoneRow } from './TimezoneRow';
import { NullStatePlaceholder } from './NullStatePlaceholder';
import { getDisplayName } from '../utils/timezoneList';
import { stripUtcPrefix } from '../utils/dateTimeUtils';

const useStyles = makeStyles({
  grid: {
    display: 'grid',
    width: '100%',
  },
  gridWithCurrentTime: {
    gridTemplateColumns: '1fr auto auto auto',
  },
  gridNoCurrentTime: {
    gridTemplateColumns: '1fr auto auto',
  },
  headerRow: {
    display: 'contents',
  },
  headerCell: {
    padding: `${tokens.spacingVerticalXS} ${tokens.spacingHorizontalS}`,
    color: tokens.colorNeutralForeground3,
    fontSize: tokens.fontSizeBase200,
    fontWeight: tokens.fontWeightSemibold,
    textAlign: 'left' as const,
    borderBottom: `2px solid ${tokens.colorNeutralStroke1}`,
    whiteSpace: 'nowrap' as const,
  },
});

export interface TimezoneTableProps {
  activeTimezones: TimezoneEntry[];
  utcMoment: Date | null;
  currentTime: Date;
  config: ComponentConfig;
  formatOptions: Intl.DateTimeFormatOptions;
  containerWidth: number;
  allocatedHeight: number;
  fieldDisplayName?: string;
  onRemove: (ianaId: string) => void;
}

export const TimezoneTable: React.FC<TimezoneTableProps> = ({
  activeTimezones,
  utcMoment,
  currentTime,
  config,
  formatOptions,
  containerWidth,
  allocatedHeight,
  fieldDisplayName,
  onRemove,
}) => {
  const styles = useStyles();
  const [focusedIndex, setFocusedIndex] = React.useState(0);
  const gridRef = React.useRef<HTMLDivElement>(null);
  const isFirstRender = React.useRef(true);
  const prevLengthRef = React.useRef(activeTimezones.length);

  const showCurrentTimeCol = config.showCurrentTime && containerWidth >= 400;

  const gridClass = showCurrentTimeCol
    ? `${styles.grid} ${styles.gridWithCurrentTime}`
    : `${styles.grid} ${styles.gridNoCurrentTime}`;

  const referenceIanaId = config.userTimezone;
  const recordTimeHeader = fieldDisplayName?.trim() ? fieldDisplayName : 'Record Time';

  // Derive maxHeight for scroll containment
  const maxHeight = allocatedHeight > 0 ? allocatedHeight : 480;

  // Move DOM focus to the newly focused row element (skip on initial render)
  React.useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }
    if (!gridRef.current) return;
    const rows = gridRef.current.querySelectorAll<HTMLElement>('[role="row"][tabindex]');
    const target = rows[focusedIndex];
    if (target) target.focus();
  }, [focusedIndex]);

  // Focus management after add/remove
  React.useEffect(() => {
    const prevLength = prevLengthRef.current;
    const currLength = activeTimezones.length;
    prevLengthRef.current = currLength;

    if (currLength > prevLength) {
      // Item added — focus last row
      setFocusedIndex(currLength - 1);
    } else if (currLength < prevLength) {
      // Item removed — clamp focusedIndex to valid range
      setFocusedIndex(prev => Math.max(0, Math.min(prev, currLength - 1)));
    }
  }, [activeTimezones.length]);

  const handleKeyDown = React.useCallback(
    (e: React.KeyboardEvent, ianaId: string) => {
      const idx = activeTimezones.findIndex(tz => tz.ianaId === ianaId);
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        setFocusedIndex(Math.min(idx + 1, activeTimezones.length - 1));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setFocusedIndex(Math.max(idx - 1, 0));
      } else if (e.key === 'Delete' || e.key === 'Backspace') {
        const entry = activeTimezones[idx];
        if (entry && (entry.source === 'user' || config.allowUserRemoveDefaults)) {
          e.preventDefault();
          onRemove(entry.ianaId);
          // Move focus to previous row, or next if first, or stay at 0
          setFocusedIndex(Math.max(0, Math.min(idx - 1, activeTimezones.length - 2)));
        }
      }
    },
    [activeTimezones, config.allowUserRemoveDefaults, onRemove]
  );

  return (
    <div
      ref={gridRef}
      role="grid"
      aria-label="Timezone display"
      aria-rowcount={activeTimezones.length + 1}
      className={gridClass}
      style={{ maxHeight: `${maxHeight}px`, overflowY: 'auto' }}
    >
      <div role="row" aria-rowindex={1} className={styles.headerRow}>
        <div role="columnheader" className={styles.headerCell}>Timezone</div>
        <div role="columnheader" className={styles.headerCell}>{recordTimeHeader}</div>
        {showCurrentTimeCol && (
          <div role="columnheader" className={styles.headerCell}>Now</div>
        )}
        <div role="columnheader" className={styles.headerCell} aria-label="Actions"></div>
      </div>

      {activeTimezones.map((entry, idx) => {
        const displayName = stripUtcPrefix(entry.label ?? getDisplayName(entry.ianaId));

        if (utcMoment === null) {
          return (
            <NullStatePlaceholder
              key={entry.ianaId}
              ianaId={entry.ianaId}
              displayName={displayName}
              showCurrentTime={config.showCurrentTime}
              currentTime={currentTime}
              formatOptions={formatOptions}
              containerWidth={containerWidth}
              isUserAdded={entry.source === 'user'}
              rowIndex={idx}
              onRemove={
                entry.source === 'user' || config.allowUserRemoveDefaults
                  ? () => onRemove(entry.ianaId)
                  : undefined
              }
              aria-rowindex={idx + 2}
            />
          );
        }

        return (
          <TimezoneRow
            key={entry.ianaId}
            entry={entry}
            utcMoment={utcMoment}
            currentTime={currentTime}
            referenceIanaId={referenceIanaId}
            formatOptions={formatOptions}
            showCurrentTime={config.showCurrentTime}
            containerWidth={containerWidth}
            allowRemoveDefaults={config.allowUserRemoveDefaults}
            isUserTimezone={entry.ianaId === config.userTimezone}
            rowIndex={idx}
            onRemove={onRemove}
            tabIndex={focusedIndex === idx ? 0 : -1}
            onKeyDown={handleKeyDown}
            aria-rowindex={idx + 2}
          />
        );
      })}
    </div>
  );
};
