import type { ReactNode } from 'react';
import { GlossaryTerm } from '../components/GlossaryTerm';
import { findNodeTermMatches } from '../data/nodeTermGlossary';

/** Wrap Node vocabulary in tooltip highlights for beginner-friendly definitions. */
export function explainGlossaryTerms(
  text: string,
  keyPrefix = 'nt',
  interactive = true,
): ReactNode[] {
  const matches = findNodeTermMatches(text);
  if (matches.length === 0) return [text];

  const nodes: ReactNode[] = [];
  let last = 0;

  matches.forEach((match, i) => {
    if (match.start > last) {
      nodes.push(text.slice(last, match.start));
    }
    if (interactive) {
      nodes.push(
        <GlossaryTerm key={`${keyPrefix}-${match.start}-${match.id}-${i}`} id={match.id}>
          {match.text}
        </GlossaryTerm>,
      );
    } else {
      nodes.push(
        <span key={`${keyPrefix}-${match.start}-${match.id}-${i}`} className="glossary-term-static">
          {match.text}
        </span>,
      );
    }
    last = match.end;
  });

  if (last < text.length) {
    nodes.push(text.slice(last));
  }

  return nodes;
}

export const explainNodeTerms = explainGlossaryTerms;
