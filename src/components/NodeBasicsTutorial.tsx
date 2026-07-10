import {
  useCallback,
  useEffect,
  useEffectEvent,
  useLayoutEffect,
  useRef,
  useState,
  type CSSProperties,
  type Dispatch,
  type SetStateAction,
} from 'react';
import { createPortal } from 'react-dom';
import { NODE_BASICS_TOPIC_COUNT } from '../data/nodeBasicsTopics';
import { nodeBasicsTutorialSteps, tutorialTargetId } from '../data/nodeBasicsTutorialSteps';
import { useMainScrollRef } from '../context/MainScrollContext';
import { formatNodeBasicsProse } from '../utils/formatNodeBasicsProse';

type SpotlightRect = {
  top: number;
  left: number;
  width: number;
  height: number;
};

type NodeBasicsTutorialProps = {
  open: boolean;
  stepIndex: number;
  setStepIndex: Dispatch<SetStateAction<number>>;
  onClose: () => void;
};

const TOTAL = nodeBasicsTutorialSteps.length;

export function NodeBasicsTutorial({ open, stepIndex, setStepIndex, onClose }: NodeBasicsTutorialProps) {
  const mainRef = useMainScrollRef();
  const [spotlight, setSpotlight] = useState<SpotlightRect | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const activeTargetRef = useRef<Element | null>(null);

  const step = nodeBasicsTutorialSteps[stepIndex];

  const clearActiveTarget = useCallback(() => {
    activeTargetRef.current?.classList.remove('basics-tutorial-target--active');
    activeTargetRef.current = null;
  }, []);

  const measureSpotlight = useCallback(() => {
    const id = tutorialTargetId(step);
    const el = document.querySelector(`[data-tutorial-target="${id}"]`);
    if (!el) {
      clearActiveTarget();
      setSpotlight(null);
      return;
    }

    if (activeTargetRef.current !== el) {
      clearActiveTarget();
      el.classList.add('basics-tutorial-target--active');
      activeTargetRef.current = el;
    }

    const pad = 10;
    const r = el.getBoundingClientRect();
    setSpotlight({
      top: Math.max(8, r.top - pad),
      left: Math.max(8, r.left - pad),
      width: r.width + pad * 2,
      height: r.height + pad * 2,
    });
  }, [step, clearActiveTarget]);

  const onMeasureSpotlight = useEffectEvent(measureSpotlight);

  useLayoutEffect(() => {
    if (!open) return;

    const id = tutorialTargetId(step);
    const el = document.querySelector(`[data-tutorial-target="${id}"]`);
    el?.scrollIntoView({ behavior: 'smooth', block: 'center', inline: 'nearest' });

    measureSpotlight();
    const t1 = window.setTimeout(measureSpotlight, 120);
    const t2 = window.setTimeout(measureSpotlight, 450);

    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
    };
  }, [open, stepIndex, step, measureSpotlight]);

  useEffect(() => {
    if (!open) return;

    const onResize = () => onMeasureSpotlight();
    window.addEventListener('resize', onResize);
    const scroller = mainRef?.current;
    scroller?.addEventListener('scroll', onResize, { passive: true });
    return () => {
      window.removeEventListener('resize', onResize);
      scroller?.removeEventListener('scroll', onResize);
    };
  }, [open, mainRef]);

  useEffect(() => {
    if (!open) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight' || e.key === 'Enter') {
        if (stepIndex < TOTAL - 1) {
          e.preventDefault();
          setStepIndex((i) => i + 1);
        }
        return;
      }
      if (e.key === 'ArrowLeft') {
        if (stepIndex > 0) {
          e.preventDefault();
          setStepIndex((i) => i - 1);
        }
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, stepIndex, setStepIndex]);

  useLayoutEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) {
      dialog.showModal();
    }
  }, [open]);

  useEffect(() => {
    if (open) return;
    clearActiveTarget();
    setSpotlight(null);
  }, [open, clearActiveTarget]);

  const goNext = () => {
    if (stepIndex < TOTAL - 1) setStepIndex((i) => i + 1);
    else onClose();
  };

  const goPrev = () => {
    if (stepIndex > 0) setStepIndex((i) => i - 1);
  };

  if (!open) return null;

  const spotlightStyle: CSSProperties | undefined = spotlight
    ? {
        top: spotlight.top,
        left: spotlight.left,
        width: spotlight.width,
        height: spotlight.height,
      }
    : undefined;

  const topicLabel =
    step.topicIndex != null
      ? `Lesson ${step.topicIndex + 1} of ${NODE_BASICS_TOPIC_COUNT}`
      : step.focus === 'welcome'
        ? 'Intro'
        : 'Done';

  return createPortal(
    <div className="basics-tutorial-root" aria-hidden={false}>
      <div className="basics-tutorial-backdrop" onClick={onClose} aria-hidden />

      {spotlight && (
        <div className="basics-tutorial-spotlight" style={spotlightStyle} aria-hidden />
      )}

      <dialog
        ref={dialogRef}
        className="basics-tutorial-dialog"
        aria-labelledby="node-basics-tutorial-title"
        aria-describedby="node-basics-tutorial-body"
        onClose={onClose}
      >
        <div className="basics-tutorial-progress" aria-hidden>
          <div
            className="basics-tutorial-progress-fill"
            style={{ width: `${((stepIndex + 1) / TOTAL) * 100}%` }}
          />
        </div>

        <p className="basics-tutorial-step-label">
          Step {stepIndex + 1} of {TOTAL} · {topicLabel}
        </p>

        <h2 id="node-basics-tutorial-title" className="basics-tutorial-title">
          {step.title}
        </h2>

        <p id="node-basics-tutorial-body" className="basics-tutorial-body">
          {formatNodeBasicsProse(step.body, `tutorial-${step.id}`)}
        </p>

        {step.tip && (
          <p className="basics-tutorial-tip">
            <span className="basics-tutorial-tip-label">Tip</span>
            {formatNodeBasicsProse(step.tip, `tutorial-tip-${step.id}`)}
          </p>
        )}

        <div className="basics-tutorial-actions">
          <button
            type="button"
            className="basics-tutorial-btn basics-tutorial-btn--ghost"
            onClick={onClose}
          >
            Exit
          </button>
          <div className="basics-tutorial-actions-main">
            <button
              type="button"
              className="basics-tutorial-btn basics-tutorial-btn--ghost"
              onClick={goPrev}
              disabled={stepIndex === 0}
            >
              Back
            </button>
            <button
              type="button"
              className="basics-tutorial-btn basics-tutorial-btn--primary"
              onClick={goNext}
            >
              {stepIndex < TOTAL - 1 ? 'Next' : 'Finish'}
            </button>
          </div>
        </div>

        <p className="basics-tutorial-hint">Arrow keys · Enter for next · Esc to exit</p>
      </dialog>
    </div>,
    document.body,
  );
}
