import {
  AudioLines,
  Code2,
  Cpu,
  Database,
  Layers,
  Mail,
  Mic,
  Network,
  Phone,
  PhoneCall,
  Webhook,
  Workflow,
} from 'lucide-react';
import { siteConfig, type TechStackItem } from '../data/siteConfig';

const techIconMap: Record<TechStackItem['iconKey'], typeof Workflow> = {
  workflow: Workflow,
  code: Code2,
  cpu: Cpu,
  audioLines: AudioLines,
  mic: Mic,
  phone: Phone,
  phoneCall: PhoneCall,
  network: Network,
  webhook: Webhook,
  mail: Mail,
  database: Database,
  layers: Layers,
};

export function TechStack() {
  return (
    <section id="tech-stack" className="scroll-mt-16 bg-brand-canvas py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div>
          <p className="text-sm font-semibold text-brand-kicker">Infrastructure &amp; Tools</p>
          <h2 className="mt-2 text-balance font-display text-3xl font-bold tracking-tight text-brand-ink sm:text-4xl">
            {siteConfig.techStack.sectionTitle}
          </h2>
          <p className="mt-4 w-full text-base leading-relaxed text-brand-body">
            {siteConfig.techStack.sectionSubtitle}
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {siteConfig.techStack.items.map((tech) => {
            const Icon = techIconMap[tech.iconKey];
            return (
              <div
                key={tech.id}
                className="flex items-start gap-3.5 rounded-xl border border-brand-border bg-brand-surface/70 p-5 transition-colors duration-150 hover:border-brand-accent-soft hover:bg-brand-elevated"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-brand-border bg-brand-accent-tint text-brand-kicker">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <h3 className="font-display text-sm font-semibold text-brand-ink">
                    {tech.name}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-brand-body">
                    {tech.role}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
