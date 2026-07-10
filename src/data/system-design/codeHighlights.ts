import type { SolutionHighlight } from '../../lib/solutionHighlights';

/** Per-problem tooltips for fenced code in system-design markdown (Node stacks). */
const bySlug: Record<string, SolutionHighlight[]> = {};

export function getSystemDesignHighlights(slug: string): SolutionHighlight[] {
  return bySlug[slug] ?? [];
}
