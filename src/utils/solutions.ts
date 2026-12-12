import type { SolutionCategory, SolutionItem } from '../data/siteConfig';

export function filterSolutionsByCategory(
  items: readonly SolutionItem[],
  category: SolutionCategory
): SolutionItem[] {
  if (category === 'All') {
    return [...items];
  }
  return items.filter((item) => item.category === category);
}

export function resolveSelectedSolution(
  items: readonly SolutionItem[],
  selectedId: string | null
): SolutionItem | null {
  if (items.length === 0) {
    return null;
  }
  if (!selectedId) {
    return items[0];
  }
  return items.find((item) => item.id === selectedId) ?? items[0];
}
