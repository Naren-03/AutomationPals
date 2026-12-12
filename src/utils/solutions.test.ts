import test from 'node:test';
import assert from 'node:assert/strict';
import { siteConfig } from '../data/siteConfig';
import { filterSolutionsByCategory, resolveSelectedSolution } from './solutions';

test('filterSolutionsByCategory returns all or category-matched items', () => {
  const all = filterSolutionsByCategory(siteConfig.solutions.items, 'All');
  assert.equal(all.length, 6);

  const customerSales = filterSolutionsByCategory(siteConfig.solutions.items, 'Customer & Sales');
  assert.equal(customerSales.length, 3);
  assert.ok(customerSales.every((item) => item.category === 'Customer & Sales'));

  const opsData = filterSolutionsByCategory(siteConfig.solutions.items, 'Operations & Data');
  assert.equal(opsData.length, 3);
  assert.ok(opsData.every((item) => item.category === 'Operations & Data'));
});

test('resolveSelectedSolution falls back cleanly when id is missing or filtered out', () => {
  const opsData = filterSolutionsByCategory(siteConfig.solutions.items, 'Operations & Data');
  const firstFallback = resolveSelectedSolution(opsData, 'lead-generation');
  assert.equal(firstFallback?.id, 'social-media-post-automation');

  const exactMatch = resolveSelectedSolution(opsData, 'document-processing-agent');
  assert.equal(exactMatch?.id, 'document-processing-agent');

  assert.equal(resolveSelectedSolution([], 'anything'), null);
});
