'use client';

import { useCallback, useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { ArrowLeft, ArrowRight, Sparkles, X } from 'lucide-react';
import { cn } from '@/lib/utils';

export type TourStep = {
  /** CSS selector for the element to spotlight. */
  selector: string;
  title: string;
  body: string;
  /** Optional: turn the primary button into a navigation that ends the tour. */
  ctaHref?: string;
  ctaLabel?: string;
};

type Box = { top: number; left: number; width: number; height: number };

const PAD = 10;

export function GuidedTour({
  steps,
  storageKey,
  autoStartParam,
  autoStartFirstVisit = false,
  label = 'Take the tour'
}: {
  steps: TourStep[];
  storageKey: string;
  autoStartParam?: string;
  autoStartFirstVisit?: boolean;
  label?: string;
}) {
  const router = useRouter();
  const [active, setActive] = useState(false);
  const [index, setIndex] = useState(0);
  const [box, setBox] = useState<Box | null>(null);

  const step = steps[index];

  const finish = useCallback(() => {
    setActive(false);
    if (typeof window !== 'undefined') window.localStorage.setItem(storageKey, 'done');
  }, [storageKey]);

  const start = useCallback(() => {
    setIndex(0);
    setActive(true);
  }, []);

  // Measure the current target and reposition the spotlight. Only commit a new
  // box when the values actually change, so repeated scroll/resize events don't
  // churn renders (which would keep the tooltip perpetually "moving").
  const measure = useCallback(() => {
    if (!active || !step) return;
    const el = document.querySelector(step.selector) as HTMLElement | null;
    const rect = el?.getBoundingClientRect();
    if (!rect || rect.width === 0 || rect.height === 0) {
      setBox((prev) => (prev === null ? prev : null));
      return;
    }
    const nextBox = { top: rect.top, left: rect.left, width: rect.width, height: rect.height };
    setBox((prev) =>
      prev && prev.top === nextBox.top && prev.left === nextBox.left && prev.width === nextBox.width && prev.height === nextBox.height
        ? prev
        : nextBox
    );
  }, [active, step]);

  // Scroll the target into view, then measure once it settles. The measure runs
  // inside a timeout (async) so there's no synchronous setState in the effect.
  useEffect(() => {
    if (!active || !step) return;
    const el = document.querySelector(step.selector) as HTMLElement | null;
    el?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    const id = window.setTimeout(measure, 360);
    return () => window.clearTimeout(id);
  }, [active, index, step, measure]);

  // Keep the spotlight glued to the target while scrolling/resizing.
  useEffect(() => {
    if (!active) return;
    const onMove = () => measure();
    window.addEventListener('scroll', onMove, true);
    window.addEventListener('resize', onMove);
    return () => {
      window.removeEventListener('scroll', onMove, true);
      window.removeEventListener('resize', onMove);
    };
  }, [active, measure]);

  const next = useCallback(() => {
    if (step?.ctaHref) {
      finish();
      router.push(step.ctaHref);
      return;
    }
    if (index >= steps.length - 1) {
      finish();
      return;
    }
    setIndex((value) => value + 1);
  }, [index, steps.length, step, finish, router]);

  const back = useCallback(() => setIndex((value) => Math.max(0, value - 1)), []);

  // Keyboard controls.
  useEffect(() => {
    if (!active) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') finish();
      if (event.key === 'ArrowRight') next();
      if (event.key === 'ArrowLeft') back();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [active, finish, next, back]);

  // Auto-start: via URL param (cross-page handoff) or first-ever visit.
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const params = new URLSearchParams(window.location.search);
    const byParam = autoStartParam ? params.get(autoStartParam) === '1' : false;
    const firstVisit = autoStartFirstVisit && !window.localStorage.getItem(storageKey);
    if (!byParam && !firstVisit) return;
    const id = window.setTimeout(() => {
      setIndex(0);
      setActive(true);
      if (byParam && autoStartParam) {
        params.delete(autoStartParam);
        const query = params.toString();
        window.history.replaceState(null, '', window.location.pathname + (query ? `?${query}` : ''));
      }
    }, 1100);
    return () => window.clearTimeout(id);
  }, [autoStartParam, autoStartFirstVisit, storageKey]);

  if (!active) {
    return (
      <button
        className="fixed bottom-4 left-4 z-[90] inline-flex items-center gap-2 rounded-full border border-chad-green/30 bg-chad-black/85 px-4 py-2.5 text-sm font-black text-chad-green shadow-glow backdrop-blur-xl transition hover:scale-[1.03] hover:bg-chad-green hover:text-black"
        onClick={start}
        type="button"
      >
        <Sparkles className="h-4 w-4" />
        {label}
      </button>
    );
  }

  // Position the tooltip near the target, but always clamp it inside the
  // viewport — tall targets (e.g. the hero) would otherwise push it off-screen.
  const vw = typeof window !== 'undefined' ? window.innerWidth : 1280;
  const vh = typeof window !== 'undefined' ? window.innerHeight : 800;
  const TIP_W = 360;
  const TIP_H = 230;
  let tooltipStyle: React.CSSProperties;
  if (box) {
    const below = box.top + box.height + PAD + 12;
    const above = box.top - PAD - 12 - TIP_H;
    let top = below + TIP_H <= vh - 16 ? below : above >= 16 ? above : vh - TIP_H - 16;
    top = Math.min(Math.max(top, 16), Math.max(16, vh - TIP_H - 16));
    const left = Math.min(Math.max(box.left, 16), Math.max(16, vw - TIP_W - 16));
    tooltipStyle = { top, left };
  } else {
    tooltipStyle = { top: '50%', left: '50%', transform: 'translate(-50%, -50%)' };
  }

  const isLast = index >= steps.length - 1;

  return (
    <div className="fixed inset-0 z-[130]" role="dialog" aria-modal aria-label="Guided tour">
      {/* Spotlight: a transparent cutout with a huge shadow dimming everything else. */}
      {box ? (
        <div
          aria-hidden
          className="pointer-events-none absolute rounded-2xl ring-2 ring-chad-green transition-all duration-300"
          style={{
            top: box.top - PAD,
            left: box.left - PAD,
            width: box.width + PAD * 2,
            height: box.height + PAD * 2,
            boxShadow: '0 0 0 9999px rgba(2, 4, 2, 0.78)'
          }}
        />
      ) : (
        <div aria-hidden className="absolute inset-0 bg-chad-black/80" />
      )}

      {/* Tooltip card */}
      <div
        className="absolute z-[140] w-[min(360px,calc(100vw-32px))] rounded-2xl border border-chad-green/25 bg-chad-ink/95 p-5 shadow-card backdrop-blur-xl animate-fadeUp"
        style={tooltipStyle}
      >
        <div className="flex items-center justify-between gap-3">
          <span className="inline-flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.2em] text-chad-green">
            <Sparkles className="h-3.5 w-3.5" />
            Tour · {index + 1}/{steps.length}
          </span>
          <button aria-label="Close tour" className="rounded-full p-1 text-white/45 transition hover:text-white" onClick={finish} type="button">
            <X className="h-4 w-4" />
          </button>
        </div>
        <h3 className="mt-2 text-lg font-black text-white">{step?.title}</h3>
        <p className="mt-1.5 text-sm leading-6 text-white/65">{step?.body}</p>

        <div className="mt-4 flex items-center justify-between gap-3">
          <button
            className={cn('inline-flex items-center gap-1 text-sm font-bold text-white/50 transition hover:text-white', index === 0 && 'pointer-events-none opacity-0')}
            onClick={back}
            type="button"
          >
            <ArrowLeft className="h-4 w-4" />
            Back
          </button>
          <button
            className="inline-flex items-center gap-2 rounded-full bg-chad-green px-4 py-2 text-sm font-black text-black shadow-glow transition hover:scale-[1.03]"
            onClick={next}
            type="button"
          >
            {step?.ctaHref ? step.ctaLabel ?? 'Continue' : isLast ? 'Finish' : 'Next'}
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
