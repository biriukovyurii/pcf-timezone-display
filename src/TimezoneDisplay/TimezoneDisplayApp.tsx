import * as React from 'react';
import { makeStyles, tokens, FluentProvider, webLightTheme } from '@fluentui/react-components';
import { AppProps } from './types';
import { TimezoneTable } from './components/TimezoneTable';
import { TimezoneCardList } from './components/TimezoneCardList';
import { AddTimezoneControl } from './components/AddTimezoneControl';
import { useCurrentTime } from './hooks/useCurrentTime';
import { useTimezoneStorage } from './hooks/useTimezoneStorage';
import { buildDateTimeFormatOptions } from './utils/dateTimeUtils';

const useStyles = makeStyles({
  root: {
    display: 'flex',
    flexDirection: 'column',
    gap: tokens.spacingVerticalS,
    padding: '0',
    fontFamily: tokens.fontFamilyBase,
    minHeight: '40px',
    width: '100%',
    boxSizing: 'border-box',
  },
  srAnnounce: {
    position: 'absolute',
    width: '1px',
    height: '1px',
    margin: '-1px',
    padding: '0',
    overflow: 'hidden',
    clip: 'rect(0,0,0,0)',
    whiteSpace: 'nowrap',
    border: '0',
  },
});

interface ErrorBoundaryState {
  hasError: boolean;
  message: string;
}

class ErrorBoundary extends React.Component<
  { children: React.ReactNode; fallback: React.ReactNode },
  ErrorBoundaryState
> {
  constructor(props: { children: React.ReactNode; fallback: React.ReactNode }) {
    super(props);
    this.state = { hasError: false, message: '' };
  }

  static getDerivedStateFromError(error: unknown): ErrorBoundaryState {
    const message = error instanceof Error ? error.message : String(error);
    return { hasError: true, message };
  }

  render(): React.ReactNode {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

const TimezoneDisplayInner: React.FC<AppProps> = ({
  utcMoment,
  config,
  allocatedWidth,
  allocatedHeight,
  fieldDisplayName,
}) => {
  const styles = useStyles();

  const { timezones, addTimezone, removeTimezone, userTimezoneCount } = useTimezoneStorage({
    userTimezone: config.userTimezone,
    adminTimezones: config.adminTimezones,
    maxUserTimezones: config.maxUserTimezones,
    persistUserTimezones: config.persistUserTimezones,
    localStorageKey: config.localStorageKey,
  });

  const currentTime = useCurrentTime(config.currentTimeRefreshMs, config.showCurrentTime);

  const [announceMessage, setAnnounceMessage] = React.useState('');

  const formatOptions = buildDateTimeFormatOptions(allocatedWidth);

  const limitReached = userTimezoneCount >= config.maxUserTimezones;
  const activeIds = React.useMemo(
    () => new Set(timezones.map(t => t.ianaId)),
    [timezones]
  );

  const handleAdd = React.useCallback(
    (ianaId: string) => {
      const result = addTimezone(ianaId);
      if (result === 'added') {
        const name = ianaId;
        setAnnounceMessage(`Added timezone: ${name}`);
      } else if (result === 'duplicate') {
        setAnnounceMessage(`${ianaId} is already in your list.`);
      } else if (result === 'limit_reached') {
        setAnnounceMessage(`Timezone limit of ${config.maxUserTimezones} reached.`);
      } else if (result === 'invalid') {
        setAnnounceMessage(`${ianaId} is not a valid timezone.`);
      }
    },
    [addTimezone, config.maxUserTimezones]
  );

  const handleRemove = React.useCallback(
    (ianaId: string) => {
      removeTimezone(ianaId);
      setAnnounceMessage(`Removed timezone: ${ianaId}`);
    },
    [removeTimezone]
  );

  return (
    <div className={styles.root}>
      <div
        className={styles.srAnnounce}
        role="status"
        aria-live="polite"
        aria-atomic="true"
      >
        {announceMessage}
      </div>

      {config.displayMode === 'cards' ? (
        <TimezoneCardList
          activeTimezones={timezones}
          utcMoment={utcMoment}
          currentTime={currentTime}
          config={config}
          formatOptions={formatOptions}
          containerWidth={allocatedWidth}
          allocatedHeight={allocatedHeight}
          onRemove={handleRemove}
        />
      ) : (
        <TimezoneTable
          activeTimezones={timezones}
          utcMoment={utcMoment}
          currentTime={currentTime}
          config={config}
          formatOptions={formatOptions}
          containerWidth={allocatedWidth}
          allocatedHeight={allocatedHeight}
          fieldDisplayName={fieldDisplayName}
          onRemove={handleRemove}
        />
      )}

      <AddTimezoneControl
        onAdd={handleAdd}
        activeIds={activeIds}
        disabled={limitReached}
        disabledMessage="Timezone limit reached"
      />
    </div>
  );
};

const errorFallback = (
  <div style={{ padding: '8px', color: '#d13438', borderRadius: '4px', border: '1px solid #d13438', backgroundColor: '#fde7e9' }}>
    <strong>An error occurred rendering the timezone display.</strong>
  </div>
);

export const TimezoneDisplayApp: React.FC<AppProps> = (props) => {
  return (
    <FluentProvider
      theme={webLightTheme}
      style={{ background: 'transparent', display: 'contents' }}
    >
      <ErrorBoundary fallback={errorFallback}>
        <TimezoneDisplayInner {...props} />
      </ErrorBoundary>
    </FluentProvider>
  );
};
