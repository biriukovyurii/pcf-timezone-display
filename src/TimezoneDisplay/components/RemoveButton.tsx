import * as React from 'react';
import { Button, makeStyles, tokens } from '@fluentui/react-components';
import { DismissRegular } from '@fluentui/react-icons';

const useStyles = makeStyles({
  button: {
    flexShrink: 0,
    color: tokens.colorNeutralForeground3,
    ':hover': {
      color: tokens.colorPaletteRedForeground3,
    },
  },
});

export interface RemoveButtonProps {
  displayName: string;
  onRemove: () => void;
}

export const RemoveButton: React.FC<RemoveButtonProps> = ({ displayName, onRemove }) => {
  const styles = useStyles();

  return (
    <Button
      appearance="subtle"
      icon={<DismissRegular />}
      size="small"
      shape="circular"
      className={styles.button}
      aria-label={`Remove ${displayName}`}
      onClick={onRemove}
    />
  );
};
