import { useEffect, useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Services } from './components/Services';
import { Solutions } from './components/Solutions';
import { HowWeWork } from './components/HowWeWork';
import { TechStack } from './components/TechStack';
import { About } from './components/About';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import {
  parseStoredTheme,
  THEME_STORAGE_KEY,
  type ThemeMode,
} from './utils/theme';

export default function App() {
  const [theme, setTheme] = useState<ThemeMode>(() => {
    try {
      return parseStoredTheme(localStorage.getItem(THEME_STORAGE_KEY));
    } catch {
      return 'dark';
    }
  });

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // Ignore storage failures in restricted contexts
    }
  }, [theme]);

  return (
    <div className="min-h-screen bg-brand-canvas text-brand-ink transition-colors duration-150 selection:bg-brand-accent-tint selection:text-brand-ink">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-brand-ink focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-brand-canvas"
      >
        Skip to main content
      </a>

      <Navbar theme={theme} onThemeChange={setTheme} />

      <main id="main-content">
        <Hero />
        <Services />
        <Solutions />
        <HowWeWork />
        <TechStack />
        <About />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}
