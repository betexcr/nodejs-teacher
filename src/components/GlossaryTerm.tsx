import { useCallback, useId, useRef, useState } from 'react';
import {
  NODE_TERM_LABELS,
  NODE_TERM_TIPS,
  type GlossaryTermId,
} from '../data/nodeTermGlossary';

type GlossaryTermProps = {
  id: GlossaryTermId;
  /** Matched text from source (e.g. pathlib, f-string). */
  children: string;
};

const TUTORIAL_TIP_ESTIMATE_PX = 100;
const VIEWPORT_PAD_PX = 12;

export function GlossaryTerm({ id, children }: GlossaryTermProps) {
  const tipId = useId();
  const termRef = useRef<HTMLSpanElement>(null);
  const [tipPlacement, setTipPlacement] = useState<'above' | 'below'>('below');

  const syncTipPlacement = useCallback(() => {
    const el = termRef.current;
    if (!el?.closest('.basics-tutorial-dialog')) return;

    const rect = el.getBoundingClientRect();
    const spaceAbove = rect.top - VIEWPORT_PAD_PX;
    const spaceBelow = window.innerHeight - rect.bottom - VIEWPORT_PAD_PX;

    if (spaceAbove >= TUTORIAL_TIP_ESTIMATE_PX && spaceAbove > spaceBelow) {
      setTipPlacement('above');
    } else {
      setTipPlacement('below');
    }
  }, []);

  return (
    <span
      ref={termRef}
      className={`glossary-term glossary-term--tip-${tipPlacement}`}
      onMouseEnter={syncTipPlacement}
      onFocus={syncTipPlacement}
    >
      <button
        type="button"
        className="glossary-term-trigger"
        aria-describedby={tipId}
        aria-label={`${NODE_TERM_LABELS[id]}: ${NODE_TERM_TIPS[id]}`}
      >
        {children}
      </button>
      <span id={tipId} role="tooltip" className="glossary-term-tip">
        <strong>{NODE_TERM_LABELS[id]}</strong>
        <span>{NODE_TERM_TIPS[id]}</span>
      </span>
    </span>
  );
}
