import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * Registers GSAP ScrollTrigger reveal animations that replay whenever elements
 * enter from above or below, while ensuring elements already in view after
 * route transitions are immediately visible.
 */
export function registerRepeatableReveals(root: HTMLElement, selector = '.js-scroll-reveal') {
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReduced) return () => {};

  const ctx = gsap.context(() => {
    gsap.utils.toArray<HTMLElement>(selector).forEach((el) => {
      const tween = gsap.fromTo(
        el,
        { y: 36, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.85,
          ease: 'power3.out',
          immediateRender: false,
          scrollTrigger: {
            trigger: el,
            start: 'top 94%',
            end: 'bottom 2%',
            toggleActions: 'play reverse play reverse',
          },
        }
      );

      // Ensure elements already within viewport on route mount/back-navigation reveal immediately
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.94 && rect.bottom > window.innerHeight * 0.02) {
        tween.play(0);
      }
    });
  }, root);

  const refreshTimer = window.setTimeout(() => ScrollTrigger.refresh(), 340);

  return () => {
    window.clearTimeout(refreshTimer);
    ctx.revert();
  };
}
