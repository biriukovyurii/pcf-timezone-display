/**
 * Jest setup file — polyfills for jsdom environment.
 * jsdom does not provide TextEncoder/TextDecoder which are required by
 * react-dom/server and other modules.
 */
const { TextEncoder, TextDecoder } = require('util');

if (typeof globalThis.TextEncoder === 'undefined') {
  globalThis.TextEncoder = TextEncoder;
}
if (typeof globalThis.TextDecoder === 'undefined') {
  globalThis.TextDecoder = TextDecoder;
}
