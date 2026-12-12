import { useState } from 'react';
import { ArrowRight, Bot, GitBranch, Layers, Webhook } from 'lucide-react';
import { siteConfig, type HeroNodeItem } from '../data/siteConfig';

const nodeIcons: Record<HeroNodeItem['id'], typeof Webhook> = {
  trigger: Webhook,
  agent: Bot,
  router: GitBranch,
  actions: Layers,
};

export function Hero() {
  const [activeNodeId, setActiveNodeId] = useState<string>('agent');
  const activeNode =
    siteConfig.hero.nodes.find((node) => node.id === activeNodeId) ?? siteConfig.hero.nodes[1];

  return (
    <section
      id="home"
      className="relative scroll-mt-16 overflow-hidden bg-brand-canvas pb-16 pt-10 sm:pb-24 sm:pt-14 lg:pb-28 lg:pt-18"
    >
      {/* Faint theme-aware architectural grid pattern */}
      <div
        aria-hidden="true"
        className="bg-subtle-grid pointer-events-none absolute inset-0 z-0 [mask-image:linear-gradient(to_bottom,black_70%,transparent_100%)]"
      />

      {/* Subtle architectural background wash */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 z-0 h-[520px]"
        style={{
          background:
            'radial-gradient(ellipse 75% 60% at 70% 20%, color-mix(in srgb, var(--color-brand-accent) 12%, transparent), color-mix(in srgb, var(--color-brand-accent-end) 6%, transparent) 45%, transparent 75%)',
        }}
      />

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Core Proposition */}
          <div className="lg:col-span-6">
            <p className="text-sm font-semibold text-brand-kicker">
              {siteConfig.hero.kicker}
            </p>

            <h1 className="mt-5 text-balance font-display text-[clamp(2.25rem,4.1vw,3.5rem)] font-bold leading-[1.08] tracking-tight text-brand-ink">
              {siteConfig.hero.headline}
            </h1>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-brand-body sm:text-lg">
              {siteConfig.hero.description}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#contact"
                className="inline-flex min-h-11 items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-gradient-to-r from-brand-accent to-brand-accent-end px-6 py-3 text-sm font-semibold text-white shadow-sm transition-all duration-150 hover:from-brand-accent-hover hover:to-brand-accent-end-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-accent"
              >
                <span>{siteConfig.hero.primaryCta}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href="#solutions"
                className="inline-flex min-h-11 items-center justify-center whitespace-nowrap rounded-lg border border-brand-border-strong bg-brand-elevated px-6 py-3 text-sm font-semibold text-brand-ink transition-colors duration-150 hover:bg-brand-surface focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-accent"
              >
                {siteConfig.hero.secondaryCta}
              </a>
            </div>

            <ul className="mt-10 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-brand-border pt-6 text-xs font-medium text-brand-muted">
              <li>n8n Orchestration</li>
              <li aria-hidden="true" className="hidden sm:list-item">·</li>
              <li>Custom AI Agents</li>
              <li aria-hidden="true" className="hidden sm:list-item">·</li>
              <li>API &amp; Tool Integrations</li>
            </ul>
          </div>

          {/* Right Column: Bespoke Interactive AI + n8n Workflow Architecture Illustration */}
          <div className="lg:col-span-6">
            <div
              aria-label="Interactive AI agent and n8n automation workflow diagram"
              className="overflow-hidden rounded-2xl border border-brand-border bg-brand-elevated shadow-sm"
            >
              {/* Header Strip */}
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-brand-border bg-brand-surface px-5 py-3.5 sm:px-6">
                <span className="font-display text-sm font-semibold text-brand-ink">
                  Connected Automation Architecture
                </span>
                <span className="text-xs text-brand-muted">Select a node to inspect</span>
              </div>

              {/* Spacious Node Graph Canvas */}
              <div
                className="relative bg-brand-surface/50 p-5 sm:p-6"
                style={{
                  backgroundImage: 'radial-gradient(var(--color-brand-grid-dot) 1px, transparent 1px)',
                  backgroundSize: '18px 18px',
                }}
              >
                <svg
                  viewBox="0 0 480 180"
                  preserveAspectRatio="none"
                  className="pointer-events-none absolute inset-0 hidden h-full w-full sm:block"
                  aria-hidden="true"
                >
                  <defs>
                    <linearGradient id="flowAccent" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="var(--color-brand-flow-start)" />
                      <stop offset="100%" stopColor="var(--color-brand-flow-end)" />
                    </linearGradient>
                  </defs>

                  <path
                    d="M 190 52 C 225 52, 255 52, 290 52"
                    fill="none"
                    stroke="var(--color-brand-connector)"
                    strokeWidth="2"
                  />
                  <path
                    d="M 190 52 C 225 52, 255 52, 290 52"
                    fill="none"
                    stroke="url(#flowAccent)"
                    strokeWidth="2"
                    className="animate-flow-dash"
                  />

                  <path
                    d="M 340 76 C 340 105, 140 82, 140 112"
                    fill="none"
                    stroke="var(--color-brand-connector)"
                    strokeWidth="2"
                  />
                  <path
                    d="M 340 76 C 340 105, 140 82, 140 112"
                    fill="none"
                    stroke="url(#flowAccent)"
                    strokeWidth="2"
                    className="animate-flow-dash"
                  />

                  <path
                    d="M 190 132 C 225 132, 255 132, 290 132"
                    fill="none"
                    stroke="var(--color-brand-connector)"
                    strokeWidth="2"
                  />
                  <path
                    d="M 190 132 C 225 132, 255 132, 290 132"
                    fill="none"
                    stroke="var(--color-brand-muted)"
                    strokeWidth="2"
                    className="animate-flow-dash"
                  />
                </svg>

                <div className="relative z-10 grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-x-8 sm:gap-y-7">
                  {siteConfig.hero.nodes.map((node, index) => (
                    <WorkflowNodeButton
                      key={node.id}
                      stepIndex={`0${index + 1}`}
                      node={node}
                      isActive={activeNode.id === node.id}
                      onSelect={() => setActiveNodeId(node.id)}
                    />
                  ))}
                </div>
              </div>

              {/* Hairline-separated Node Inspector */}
              <div className="border-t border-brand-border bg-brand-elevated px-5 py-4 sm:px-6 sm:py-5">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h2 className="font-display text-sm font-semibold text-brand-ink">
                    {activeNode.label}
                  </h2>
                  <span className="text-xs font-medium text-brand-kicker">{activeNode.kind}</span>
                </div>
                <p className="mt-1.5 text-sm leading-relaxed text-brand-body">{activeNode.summary}</p>
                <p className="mt-2 font-mono text-xs text-brand-muted">{activeNode.tools}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

interface WorkflowNodeButtonProps {
  stepIndex: string;
  node: HeroNodeItem;
  isActive: boolean;
  onSelect: () => void;
}

function WorkflowNodeButton({ stepIndex, node, isActive, onSelect }: WorkflowNodeButtonProps) {
  const Icon = nodeIcons[node.id] ?? Bot;

  return (
    <button
      type="button"
      onClick={onSelect}
      aria-pressed={isActive}
      className={`flex min-h-14 w-full items-center gap-3 rounded-xl border px-3.5 py-3 text-left transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-accent ${
        isActive
          ? 'border-brand-accent bg-gradient-to-br from-brand-accent to-brand-accent-end text-white shadow-sm'
          : 'border-brand-border bg-brand-elevated text-brand-ink hover:border-brand-accent-soft hover:bg-brand-surface'
      }`}
    >
      <span
        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${
          isActive ? 'bg-white/15 text-white' : 'bg-brand-accent-tint text-brand-kicker'
        }`}
      >
        <Icon className="h-4 w-4" aria-hidden="true" />
      </span>
      <span className="min-w-0 flex-1">
        <span className="flex items-center justify-between gap-2">
          <span className="font-display text-xs font-semibold leading-snug">
            {node.label}
          </span>
          <span
            className={`font-mono text-[10px] tabular-nums ${
              isActive ? 'text-white/85' : 'text-brand-muted'
            }`}
          >
            {stepIndex}
          </span>
        </span>
        <span
          className={`mt-0.5 block text-[11px] leading-snug ${
            isActive ? 'text-white/90' : 'text-brand-muted'
          }`}
        >
          {node.kind}
        </span>
      </span>
    </button>
  );
}
