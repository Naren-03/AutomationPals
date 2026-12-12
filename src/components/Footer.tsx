import { siteConfig } from '../data/siteConfig';

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-brand-border bg-brand-surface">
      <div
        aria-hidden="true"
        className="bg-subtle-grid pointer-events-none absolute inset-0 z-0 [mask-image:linear-gradient(to_bottom,black_75%,transparent_100%)]"
      />
      <div className="relative z-10 mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <a
              href="#home"
              className="inline-flex items-center gap-2.5 font-display text-lg font-bold tracking-tight text-brand-ink"
            >
              <img
                src={siteConfig.brand.logoUrl}
                alt={`${siteConfig.brand.name} logo`}
                referrerPolicy="no-referrer"
                className="h-7 w-7 shrink-0 rounded-md object-cover ring-1 ring-brand-border"
              />
              <span>{siteConfig.brand.name}</span>
            </a>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-brand-body">
              {siteConfig.brand.shortDescription}
            </p>
          </div>

          <div className="md:col-span-4">
            <h2 className="font-display text-xs font-semibold tracking-wide text-brand-ink">
              Navigation
            </h2>
            <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-2.5 text-sm">
              {siteConfig.navigation.links.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-brand-body transition-colors hover:text-brand-ink"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <h2 className="font-display text-xs font-semibold tracking-wide text-brand-ink">
              Connect
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <a
                  href={`mailto:${siteConfig.contact.emailPlaceholder}`}
                  className="text-brand-body transition-colors hover:text-brand-ink"
                >
                  {siteConfig.contact.emailPlaceholder}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col justify-between gap-4 border-t border-brand-border pt-6 text-xs text-brand-muted sm:flex-row sm:items-center">
          <p>
            © {siteConfig.brand.copyrightYear} {siteConfig.brand.name}. All rights reserved.
          </p>
          <p>AI Agents &amp; n8n Workflow Automation</p>
        </div>
      </div>
    </footer>
  );
}
