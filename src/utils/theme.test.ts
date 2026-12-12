import test from 'node:test';
import assert from 'node:assert/strict';
import { parseStoredTheme, toggleThemeMode } from './theme';

test('parseStoredTheme defaults to dark and recognizes light', () => {
  assert.equal(parseStoredTheme(null), 'dark');
  assert.equal(parseStoredTheme(undefined), 'dark');
  assert.equal(parseStoredTheme('invalid'), 'dark');
  assert.equal(parseStoredTheme('light'), 'light');
  assert.equal(parseStoredTheme('dark'), 'dark');
});

test('toggleThemeMode switches cleanly between light and dark', () => {
  assert.equal(toggleThemeMode('light'), 'dark');
  assert.equal(toggleThemeMode('dark'), 'light');
});
