import * as React from 'react';
import { makeStyles } from '@fluentui/react-components';
import { TimezoneEntry, ComponentConfig } from '../types';
import { TimezoneCard } from './TimezoneCard';

const useStyles = makeStyles({
  list: {
    display: 'flex',
    flexDirection: 'column',
    gap: '8px',
    width: '100%',
  },
});

export interface TimezoneCardListProps {
  activeTimezones: TimezoneEntry[];
  utcMoment: Date | null;
  currentTime: Date;
  config: ComponentConfig;
  formatOptions: Intl.DateTimeFormatOptions;
  containerWidth: number;
  allocatedHeight: number;
  onRemove: (ianaId: string) => void;
}

export const TimezoneCardList: React.FC<TimezoneCardListProps> = ({
  activeTimezones,
  utcMoment,
  currentTime,
  config,
  formatOptions,
  containerWidth,
  allocatedHeight,
  onRemove,
}) => {
  const styles = useStyles();
  const [focusedIndex, setFocusedIndex] = React.useState(0);
  const listRef = React.useRef<HTMLDivElement>(null);
  const isFirstRender = React.useRef(true);
  const prevLengthRef = React.useRef(activeTimezones.length);

  const referenceIanaId = config.userTimezone;
  const maxHeight = allocatedHeight > 0 ? allocatedHeight : 480;

  // Move DOM focus after focusedIndex changes (skip initial render)
  React.useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }
    if (!listRef.current) return;
    const items = listRef.current.querySelectorAll<HTMLElement>('[role="listitem"][tabindex]');
    const target = items[focusedIndex];
    if (target) target.focus();
  }, [focusedIndex]);

  // Focus management after add/remove
  React.useEffect(() => {
    const prevLength = prevLengthRef.current;
    const currLength = activeTimezones.length;
    prevLengthRef.current = currLength;

    if (currLength > prevLength) {
      setFocusedIndex(currLength - 1);
    } else if (currLength < prevLength) {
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
          setFocusedIndex(Math.max(0, Math.min(idx - 1, activeTimezones.length - 2)));
        }
      }
    },
    [activeTimezones, config.allowUserRemoveDefaults, onRemove]
  );

  return (
    <div
      ref={listRef}
      role="list"
      aria-label="Timezone display"
      className={styles.list}
      style={{ maxHeight: `${maxHeight}px`, overflowY: 'auto' }}
    >
      {activeTimezones.map((entry, idx) => (
        <TimezoneCard
          key={entry.ianaId}
          entry={entry}
          utcMoment={utcMoment}
          currentTime={currentTime}
          referenceIanaId={referenceIanaId}
          formatOptions={formatOptions}
          showCurrentTime={config.showCurrentTime}
          containerWidth={containerWidth}
          allowRemoveDefaults={config.allowUserRemoveDefaults}
          businessHoursStart={config.businessHoursStart}
          businessHoursEnd={config.businessHoursEnd}
          onRemove={onRemove}
          tabIndex={focusedIndex === idx ? 0 : -1}
          onKeyDown={handleKeyDown}
        />
      ))}
    </div>
  );
};
