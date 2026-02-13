/**
 * Polyfills must be imported before any other imports.
 * Required for Aptos Keyless crypto (EphemeralKeyPair, etc.)
 * Required for Aptos Connect SDK (Event/EventTarget in React Native)
 */
import 'event-target-polyfill';
import 'react-native-get-random-values';
import 'fast-text-encoding';

import 'expo-router/entry';
