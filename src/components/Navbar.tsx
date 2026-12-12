import { useState } from 'react';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import { toggleThemeMode, type ThemeMode } from '../utils/theme';

interface NavbarProps {
  theme: ThemeMode;
  onThemeChange: (next: ThemeMode) => void;
}

export function Navbar({ theme, onThemeChange }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = () => {
    setMobileMenuOpen(false);
  };

  const isDark = theme === 'dark';

  return (
    <header className="sticky top-0 z-50 border-b border-brand-border bg-brand-canvas/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-6 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="#home"
          className="inline-flex shrink-0 items-center gap-2.5 whitespace-nowrap font-display text-lg font-bold tracking-tight text-brand-ink focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-accent"
        >
          <img
            src={siteConfig.brand.logoUrl}
            alt={`${siteConfig.brand.name} logo`}
            referrerPolicy="no-referrer"
            className="h-8 w-8 shrink-0 rounded-lg object-cover ring-1 ring-brand-border"
          />
          <span>{siteConfig.brand.name}</span>
        </a>

        {/* Zone 2: Concise single-line navigation links */}
        <nav aria-label="Primary navigation" className="hidden items-center gap-6 lg:flex">
          {siteConfig.navigation.links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="shrink-0 whitespace-nowrap text-sm font-medium text-brand-body transition-colors duration-150 hover:text-brand-ink hover:underline hover:decoration-brand-accent/60 hover:underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-accent"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Theme Toggle Switch + Primary Action + Mobile Menu Trigger */}
        <div className="flex shrink-0 items-center gap-2.5 sm:gap-3">
          <button
            type="button"
            role="switch"
            aria-checked={isDark}
            aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
            onClick={() => onThemeChange(toggleThemeMode(theme))}
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-brand-border bg-brand-surface text-brand-ink transition-colors duration-150 hover:border-brand-border-strong hover:bg-brand-elevated focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-accent"
          >
            {isDark ? (
              <Moon className="h-4 w-4 text-brand-kicker" aria-hidden="true" />
            ) : (
              <Sun className="h-4 w-4 text-brand-kicker" aria-hidden="true" />
            )}
          </button>

          <a
            href={siteConfig.navigation.ctaHref}
            className="hidden shrink-0 whitespace-nowrap rounded-lg bg-gradient-to-r from-brand-accent to-brand-accent-end px-4 py-2 text-sm font-semibold text-white shadow-sm transition-all duration-150 hover:from-brand-accent-hover hover:to-brand-accent-end-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-accent sm:inline-flex"
          >
            {siteConfig.navigation.ctaLabel}
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-brand-border bg-brand-elevated text-brand-body transition-colors hover:bg-brand-surface hover:text-brand-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-accent lg:hidden"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Panel */}
      {mobileMenuOpen && (
        <div
          id="mobile-navigation"
          className="border-t border-brand-border bg-brand-canvas px-4 py-4 shadow-lg sm:px-6 lg:hidden"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            {siteConfig.navigation.links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={handleNavClick}
                className="flex min-h-11 items-center rounded-lg px-3 text-base font-medium text-brand-body transition-colors hover:bg-brand-surface hover:text-brand-ink"
              >
                {link.label}
              </a>
            ))}
            <div className="mt-3 border-t border-brand-border-subtle pt-3">
              <a
                href={siteConfig.navigation.ctaHref}
                onClick={handleNavClick}
                className="flex min-h-11 w-full items-center justify-center rounded-lg bg-gradient-to-r from-brand-accent to-brand-accent-end px-4 py-2.5 text-sm font-semibold text-white shadow-sm"
              >
                {siteConfig.navigation.ctaLabel}
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
