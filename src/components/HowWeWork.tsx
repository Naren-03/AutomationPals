import { siteConfig } from '../data/siteConfig';

export function HowWeWork() {
  return (
    <section
      id="how-we-work"
      className="scroll-mt-16 border-y border-brand-border bg-brand-surface py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div>
          <p className="text-sm font-semibold text-brand-kicker">Process</p>
          <h2 className="mt-2 text-balance font-display text-3xl font-bold tracking-tight text-brand-ink sm:text-4xl">
            {siteConfig.howWeWork.sectionTitle}
          </h2>
          <p className="mt-4 w-full text-base leading-relaxed text-brand-body">
            {siteConfig.howWeWork.sectionSubtitle}
          </p>
        </div>

        <ol className="relative mt-14 grid grid-cols-1 gap-8 lg:grid-cols-4 lg:gap-6">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-10 right-10 top-6 hidden h-px bg-brand-border-strong lg:block"
          />

          {siteConfig.howWeWork.steps.map((step, index) => (
            <li key={step.number} className="relative flex gap-5 lg:flex-col lg:gap-0">
              {index < siteConfig.howWeWork.steps.length - 1 && (
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute bottom-[-2rem] left-6 top-12 w-px bg-brand-border-strong lg:hidden"
                />
              )}

              <div className="relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-brand-border bg-brand-elevated font-mono text-sm font-semibold tabular-nums text-brand-kicker shadow-xs">
                {step.number}
              </div>

              <div className="flex-1 rounded-2xl border border-brand-border bg-brand-elevated p-6 lg:mt-6">
                <h3 className="font-display text-lg font-semibold tracking-tight text-brand-ink">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-brand-body">
                  {step.description}
                </p>
                <p className="mt-4 border-t border-brand-border-subtle pt-3 text-xs font-medium text-brand-muted">
                  {step.deliverable}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
