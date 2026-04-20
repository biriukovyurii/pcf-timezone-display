/* eslint-disable */
// Minimal mock of @fluentui/react-components for tests
import * as ReactLib from 'react';

const makeStyles = () => () => ({});
const tokens: Record<string, string> = new Proxy({}, { get: (_t, p) => String(p) });
const mergeClasses = (...args: Array<string | undefined | null | false>) =>
  args.filter(Boolean).join(' ');

function passthrough(name: string) {
  const C = ({ children, ...rest }: { children?: ReactLib.ReactNode; [key: string]: unknown }) =>
    ReactLib.createElement('div', { 'data-component': name, ...rest }, children);
  C.displayName = name;
  return C;
}

module.exports = {
  makeStyles,
  mergeClasses,
  tokens,
  FluentProvider: passthrough('FluentProvider'),
  webLightTheme: {},
  Text: passthrough('Text'),
  Badge: passthrough('Badge'),
  Button: ReactLib.forwardRef(({ children, ...rest }: { children?: ReactLib.ReactNode; [key: string]: unknown }, ref: unknown) =>
    ReactLib.createElement('button', { ref, ...rest }, children)
  ),
  Tooltip: ({ children }: { children?: ReactLib.ReactNode }) => children,
  Combobox: ReactLib.forwardRef(({ children, ...rest }: { children?: ReactLib.ReactNode; [key: string]: unknown }, ref: unknown) =>
    ReactLib.createElement('input', { ref, role: 'combobox', ...rest })
  ),
  Option: ({ children, ...rest }: { children?: ReactLib.ReactNode; [key: string]: unknown }) =>
    ReactLib.createElement('option', rest, children),
  OptionGroup: ({ children, label }: { children?: ReactLib.ReactNode; label?: string }) =>
    ReactLib.createElement('optgroup', { label }, children),
  MessageBar: passthrough('MessageBar'),
  MessageBarBody: passthrough('MessageBarBody'),
  MessageBarTitle: passthrough('MessageBarTitle'),
  MessageBarActions: passthrough('MessageBarActions'),
  Divider: passthrough('Divider'),
};
