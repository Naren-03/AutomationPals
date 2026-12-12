import { Bot, FileText, Headset, PhoneCall, Sparkles, Workflow } from 'lucide-react';
import { siteConfig, type ServiceItem } from '../data/siteConfig';

const serviceIconMap: Record<ServiceItem['iconKey'], typeof Bot> = {
  bot: Bot,
  phoneCall: PhoneCall,
  workflow: Workflow,
  headset: Headset,
  fileText: FileText,
  sparkles: Sparkles,
};

export function Services() {
  return (
    <section id="services" className="scroll-mt-16 border-y border-brand-border bg-brand-surface py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div>
          <p className="text-sm font-semibold text-brand-kicker">Services</p>
          <h2 className="mt-2 text-balance font-display text-3xl font-bold tracking-tight text-brand-ink sm:text-4xl">
            {siteConfig.services.sectionTitle}
          </h2>
          <p className="mt-4 w-full text-base leading-relaxed text-brand-body">
            {siteConfig.services.sectionSubtitle}
          </p>
        </div>

        {/* 6 Service Cards */}
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {siteConfig.services.items.map((service) => {
            const Icon = serviceIconMap[service.iconKey];
            return (
              <article
                key={service.id}
                className="flex flex-col justify-between rounded-2xl border border-brand-border bg-brand-elevated p-6 transition-all duration-150 hover:-translate-y-0.5 hover:border-brand-accent-soft hover:shadow-md"
              >
                <div>
                  <div className="flex items-center justify-between gap-4">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-accent-tint text-brand-kicker">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span className="font-mono text-xs font-medium tabular-nums text-brand-muted">
                      {service.number}
                    </span>
                  </div>

                  <h3 className="mt-5 font-display text-lg font-semibold tracking-tight text-brand-ink">
                    {service.title}
                  </h3>

                  <p className="mt-2.5 text-sm leading-relaxed text-brand-body">
                    {service.description}
                  </p>
                </div>

                <p className="mt-6 border-t border-brand-border-subtle pt-4 text-xs font-medium text-brand-muted">
                  {service.capabilitySummary}
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
