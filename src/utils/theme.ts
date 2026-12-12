export type ThemeMode = 'light' | 'dark';

export const THEME_STORAGE_KEY = 'automationpals-theme-mode';

export function parseStoredTheme(raw: string | null | undefined): ThemeMode {
  return raw === 'light' ? 'light' : 'dark';
}

export function toggleThemeMode(current: ThemeMode): ThemeMode {
  return current === 'light' ? 'dark' : 'light';
}
