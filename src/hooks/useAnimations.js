import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function prefersReducedMotion() {
  if (typeof window === 'undefined') return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/**
 * Runs a GSAP animation setup inside gsap.context() scoped to containerRef,
 * automatically respecting prefers-reduced-motion and cleaning up on unmount.
 */
export function useGsapContext(containerRef, setupFn, deps = []) {
  useEffect(() => {
    if (!containerRef?.current || prefersReducedMotion()) return undefined;

    const ctx = gsap.context(() => {
      setupFn(gsap, ScrollTrigger);
    }, containerRef);

    return () => ctx.revert();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}
