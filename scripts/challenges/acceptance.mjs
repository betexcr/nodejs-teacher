/**
 * Beginner-friendly acceptance criteria per Node.js challenge.
 * Keys: {difficulty}/{slug}
 */

const a = (summary, detail) => ({ summary, detail });

/** @type {Record<string, { summary: string; detail: string }[]>} */
const CHALLENGE_ACCEPTANCE = {};

export function getAcceptanceCriteria(difficulty, slug) {
  return CHALLENGE_ACCEPTANCE[`${difficulty}/${slug}`];
}
