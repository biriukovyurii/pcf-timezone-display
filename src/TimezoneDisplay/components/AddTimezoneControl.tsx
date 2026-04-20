import * as React from 'react';
import {
  Combobox,
  Option,
  makeStyles,
  tokens,
} from '@fluentui/react-components';
import { useTimezoneSearch } from '../hooks/useTimezoneSearch';

const useStyles = makeStyles({
  root: {
    display: 'flex',
    alignItems: 'center',
    gap: tokens.spacingHorizontalS,
    paddingTop: tokens.spacingVerticalS,
  },
  combobox: {
    flex: 1,
    minWidth: '180px',
  },
});

export interface AddTimezoneControlProps {
  onAdd: (ianaId: string) => void;
  activeIds: Set<string>;
  disabled: boolean;
  disabledMessage?: string;
}

const COMBOBOX_ID = 'tzd-add-combobox';

export const AddTimezoneControl: React.FC<AddTimezoneControlProps> = ({
  onAdd,
  activeIds,
  disabled,
  disabledMessage,
}) => {
  const styles = useStyles();
  const comboboxRef = React.useRef<HTMLInputElement>(null);

  const { query, setQuery, filteredTimezones, clearQuery } = useTimezoneSearch();

  const handleOptionSelect = React.useCallback(
    (_e: unknown, data: { optionValue?: string }) => {
      if (data.optionValue) {
        onAdd(data.optionValue);
        clearQuery();
        // Return focus to the Combobox after selection
        setTimeout(() => {
          comboboxRef.current?.focus();
        }, 0);
      }
    },
    [onAdd, clearQuery]
  );

  const placeholder = disabled && disabledMessage
    ? disabledMessage
    : 'Add timezone...';

  return (
    <div className={styles.root}>
      <Combobox
        id={COMBOBOX_ID}
        ref={comboboxRef}
        className={styles.combobox}
        placeholder={placeholder}
        value={query}
        onInput={(e: React.ChangeEvent<HTMLInputElement>) => setQuery(e.target.value)}
        onOptionSelect={handleOptionSelect}
        aria-label="Add timezone"
        size="small"
        disabled={disabled}
        listbox={{ style: { maxHeight: '240px', overflowY: 'auto' as const } }}
      >
        {filteredTimezones.map(tz => (
          <Option
            key={tz.ianaId}
            value={tz.ianaId}
            disabled={activeIds.has(tz.ianaId)}
          >
            {tz.displayName}
          </Option>
        ))}
      </Combobox>
    </div>
  );
};
