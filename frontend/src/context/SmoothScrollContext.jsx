import { createContext, useCallback, useContext, useEffect, useRef } from 'react';
import Lenis from 'lenis';
import { MOTION_CONFIG } from '../config/motionConfig';

const SmoothScrollContext = createContext({
  scrollToTop: () => window.scrollTo(0, 0),
  pauseScroll: () => {},
  resumeScroll: () => {},
});

export function SmoothScrollProvider({ children }) {
  const lenisRef = useRef(null);

  useEffect(() => {
    if (!MOTION_CONFIG.enableSmoothScroll) return undefined;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return undefined;

    const lenis = new Lenis({
      lerp: MOTION_CONFIG.lerp,
      duration: MOTION_CONFIG.duration,
      smoothWheel: true,
      syncTouch: false,
    });

    lenisRef.current = lenis;
    let rafId = 0;

    function raf(time) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }

    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  const scrollToTop = useCallback((options = {}) => {
    const smooth = Boolean(options?.smooth);
    if (lenisRef.current) {
      lenisRef.current.scrollTo(0, { immediate: !smooth });
    } else {
      window.scrollTo({ top: 0, behavior: smooth ? 'smooth' : 'auto' });
    }
  }, []);

  const pauseScroll = useCallback(() => {
    lenisRef.current?.stop();
  }, []);

  const resumeScroll = useCallback(() => {
    lenisRef.current?.start();
  }, []);

  return (
    <SmoothScrollContext.Provider value={{ scrollToTop, pauseScroll, resumeScroll }}>
      {children}
    </SmoothScrollContext.Provider>
  );
}

export function useSmoothScroll() {
  return useContext(SmoothScrollContext);
}
