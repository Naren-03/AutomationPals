import { useState } from 'react';
import {
  ArrowRight,
  Check,
  FileSearch,
  Mail,
  MessageCircle,
  PhoneCall,
  Share2,
  UserPlus,
} from 'lucide-react';
import {
  siteConfig,
  type SolutionCategory,
  type SolutionItem,
} from '../data/siteConfig';
import { filterSolutionsByCategory, resolveSelectedSolution } from '../utils/solutions';

const solutionIconMap: Record<SolutionItem['iconKey'], typeof UserPlus> = {
  userPlus: UserPlus,
  phoneCall: PhoneCall,
  messageCircle: MessageCircle,
  share2: Share2,
  fileSearch: FileSearch,
  mail: Mail,
};

export function Solutions() {
  const [selectedCategory, setSelectedCategory] = useState<SolutionCategory>('All');
  const [selectedSolutionId, setSelectedSolutionId] = useState<string>(
    siteConfig.solutions.items[0].id
  );

  const visibleSolutions = filterSolutionsByCategory(siteConfig.solutions.items, selectedCategory);
  const activeSolution = resolveSelectedSolution(visibleSolutions, selectedSolutionId);

  const handleCategoryChange = (category: SolutionCategory) => {
    setSelectedCategory(category);
    const nextList = filterSolutionsByCategory(siteConfig.solutions.items, category);
    const resolved = resolveSelectedSolution(nextList, selectedSolutionId);
    if (resolved) {
      setSelectedSolutionId(resolved.id);
    }
  };

  return (
    <section id="solutions" className="scroll-mt-16 bg-brand-canvas py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-brand-kicker">Example Workflows</p>
            <h2 className="mt-2 text-balance font-display text-3xl font-bold tracking-tight text-brand-ink sm:text-4xl">
              {siteConfig.solutions.sectionTitle}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-brand-body">
              {siteConfig.solutions.sectionSubtitle}
            </p>
          </div>

          {/* Interactive Category Filter Tabs */}
          <div
            role="group"
            aria-label="Filter example solutions by category"
            className="inline-flex w-fit flex-wrap items-center gap-1 rounded-xl border border-brand-border bg-brand-surface p-1"
          >
            {siteConfig.solutions.categories.map((category) => {
              const isSelected = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => handleCategoryChange(category)}
                  aria-pressed={isSelected}
                  className={`min-h-9 shrink-0 whitespace-nowrap rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-accent ${
                    isSelected
                      ? 'bg-brand-elevated text-brand-ink shadow-sm'
                      : 'text-brand-body hover:text-brand-ink'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Example Solutions Grid */}
        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {visibleSolutions.map((solution) => {
            const Icon = solutionIconMap[solution.iconKey];
            const isActive = activeSolution?.id === solution.id;

            return (
              <button
                key={solution.id}
                type="button"
                onClick={() => setSelectedSolutionId(solution.id)}
                aria-pressed={isActive}
                className={`group flex flex-col items-start rounded-2xl border p-6 text-left transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-accent ${
                  isActive
                    ? 'border-brand-accent bg-brand-surface shadow-sm'
                    : 'border-brand-border bg-brand-elevated hover:border-brand-border-strong hover:bg-brand-surface/70'
                }`}
              >
                <div className="flex w-full items-center justify-between gap-3">
                  <span
                    className={`flex h-10 w-10 items-center justify-center rounded-xl transition-colors ${
                      isActive
                        ? 'bg-gradient-to-br from-brand-accent to-brand-accent-end text-white'
                        : 'bg-brand-accent-tint text-brand-kicker group-hover:text-brand-ink'
                    }`}
                  >
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="text-xs font-medium text-brand-muted">
                    Example · {solution.category}
                  </span>
                </div>

                <h3 className="mt-5 font-display text-lg font-semibold tracking-tight text-brand-ink">
                  {solution.title}
                </h3>

                <p className="mt-2 text-sm leading-relaxed text-brand-body">
                  {solution.description}
                </p>

                <span
                  className={`mt-5 inline-flex items-center gap-1.5 text-xs font-semibold ${
                    isActive ? 'text-brand-kicker' : 'text-brand-body group-hover:text-brand-ink'
                  }`}
                >
                  <span>{isActive ? 'Inspecting workflow below' : 'View workflow pattern'}</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </button>
            );
          })}
        </div>

        {/* Example Workflow Blueprint Inspector */}
        {activeSolution && (
          <div
            aria-live="polite"
            className="mt-8 rounded-2xl border border-brand-border bg-brand-surface p-6 sm:p-8"
          >
            <div className="flex flex-col justify-between gap-4 border-b border-brand-border pb-5 sm:flex-row sm:items-start">
              <div className="max-w-3xl">
                <p className="text-xs font-medium text-brand-kicker">
                  Illustrative Agent Blueprint · {activeSolution.category}
                </p>
                <h3 className="mt-1 font-display text-xl font-bold text-brand-ink">
                  {activeSolution.title}
                </h3>
                <p className="mt-1.5 text-sm font-semibold text-brand-ink">
                  {activeSolution.pitchLine}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-brand-body">
                  {activeSolution.overview}
                </p>
              </div>
              <a
                href="#contact"
                className="inline-flex min-h-10 shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-lg border border-brand-border-strong bg-brand-elevated px-4 py-2 text-xs font-semibold text-brand-ink transition-colors hover:bg-brand-canvas focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-accent"
              >
                <span>Adapt this for your team</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
              <div className="rounded-xl border border-brand-border bg-brand-elevated p-4">
                <p className="text-xs font-semibold text-brand-muted">01. Trigger</p>
                <p className="mt-2 text-sm leading-relaxed text-brand-ink">
                  {activeSolution.exampleFlow.trigger}
                </p>
              </div>
              <div className="rounded-xl border border-brand-border bg-brand-elevated p-4">
                <p className="text-xs font-semibold text-brand-kicker">02. AI Agent Action</p>
                <p className="mt-2 text-sm leading-relaxed text-brand-ink">
                  {activeSolution.exampleFlow.agentAction}
                </p>
              </div>
              <div className="rounded-xl border border-brand-border bg-brand-elevated p-4">
                <p className="text-xs font-semibold text-brand-muted">03. Connected Stack</p>
                <p className="mt-2 font-mono text-xs leading-relaxed text-brand-body">
                  {activeSolution.exampleFlow.connectedTools}
                </p>
              </div>
              <div className="rounded-xl border border-brand-border bg-brand-elevated p-4">
                <p className="text-xs font-semibold text-brand-flow-end">04. Output</p>
                <p className="mt-2 text-sm leading-relaxed text-brand-ink">
                  {activeSolution.exampleFlow.output}
                </p>
              </div>
            </div>

            {/* What's Included & Best For */}
            <div className="mt-6 border-t border-brand-border pt-6">
              <h4 className="font-display text-sm font-semibold text-brand-ink">
                What&apos;s Included
              </h4>
              <ul className="mt-4 grid grid-cols-1 gap-x-8 gap-y-4 md:grid-cols-2">
                {activeSolution.included.map((item) => (
                  <li key={item.title} className="flex items-start gap-3">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-brand-accent-tint text-brand-kicker">
                      <Check className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                    <div className="text-sm leading-relaxed">
                      <span className="font-semibold text-brand-ink">{item.title}: </span>
                      <span className="text-brand-body">{item.detail}</span>
                    </div>
                  </li>
                ))}
              </ul>

              <p className="mt-6 border-t border-brand-border-subtle pt-4 text-sm leading-relaxed text-brand-body">
                <span className="font-semibold text-brand-ink">Best For: </span>
                {activeSolution.bestFor}
              </p>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
