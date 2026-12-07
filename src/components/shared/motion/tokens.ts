/**
 * The site's motion, in one place, modelled on the Maretinda store. Things arrive
 * quickly and settle softly. CSS uses the same curves (src/app/motion.css).
 */
export const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
