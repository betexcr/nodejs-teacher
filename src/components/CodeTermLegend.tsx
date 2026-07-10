import { collectGlossaryTermIds, NODE_TERM_LABELS } from '../data/nodeTermGlossary';
import { GlossaryTerm } from './GlossaryTerm';

type CodeTermLegendProps = {
  code: string;
};

/** Lists Node terms found in a code sample with the same tooltips as prose. */
export function CodeTermLegend({ code }: CodeTermLegendProps) {
  const ids = collectGlossaryTermIds(code);
  if (ids.length === 0) return null;

  return (
    <div className="glossary-code-terms" aria-label="Node terms in this example">
      <span className="glossary-code-terms-label">Node in this snippet:</span>
      <ul className="glossary-code-terms-list">
        {ids.map((id) => (
          <li key={id}>
            <GlossaryTerm id={id}>{NODE_TERM_LABELS[id]}</GlossaryTerm>
          </li>
        ))}
      </ul>
    </div>
  );
}
