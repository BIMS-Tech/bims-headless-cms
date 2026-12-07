'use client';

import { useEffect, useRef } from 'react';

import { prefersReducedMotion } from './tokens';

const DURATION = 1400;
const easeOutExpo = (t: number) => (t >= 1 ? 1 : 1 - Math.pow(2, -10 * t));

/**
 * A stat such as "50+" or "100%" that counts up from zero the first time it
 * scrolls into view. The server sends the final value, so it is right before
 * (and without) the animation, and the box is sized by that final value so the
 * layout does not shift while the digits change.
 *
 * Already on screen at load, it stays put unless `play` is set: use `play` only
 * where something else hides it at first (a hero's `rise-in`), otherwise the
 * reader sees the final number jump back to zero.
 */
export function CountUp({ value, play = false }: { value: string; play?: boolean }) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    const match = value.match(/^(\D*)(\d+)(.*)$/);
    if (!el || !match || prefersReducedMotion() || !('IntersectionObserver' in window)) return;
    if (!play && el.getBoundingClientRect().top < window.innerHeight) return;

    const [, prefix, digits, suffix] = match;
    const target = Number(digits);
    let frame = 0;

    el.textContent = `${prefix}0${suffix}`;
    const seen = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      seen.disconnect();
      const start = performance.now();
      const tick = (now: number) => {
        const t = Math.min(1, (now - start) / DURATION);
        el.textContent = `${prefix}${Math.round(easeOutExpo(t) * target)}${suffix}`;
        if (t < 1) frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    });
    seen.observe(el);

    return () => {
      seen.disconnect();
      cancelAnimationFrame(frame);
      el.textContent = value;
    };
  }, [value, play]);

  return (
    <span className="relative inline-block tabular-nums">
      <span aria-hidden="true" className="invisible">
        {value}
      </span>
      <span ref={ref} aria-hidden="true" className="absolute inset-0 text-center">
        {value}
      </span>
      <span className="sr-only">{value}</span>
    </span>
  );
}
