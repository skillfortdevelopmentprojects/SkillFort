import { useEffect, type RefObject } from 'react';

/**
 * Reveals the children of an element as they scroll into view, in every browser. Only cards still below the screen are
 * hidden, and only once this runs, so a card can never be left invisible.
 */
export function useCardReveal(ref: RefObject<HTMLElement | null>) {
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const cards = [...ref.current!.children].filter((card) => card.getBoundingClientRect().top > innerHeight) as HTMLElement[];
    const show = (card: HTMLElement) => { card.dataset.shown = 'true'; };
    const observer = new IntersectionObserver((entries) => {
      for (const { isIntersecting, target } of entries) {
        if (!isIntersecting) continue;
        show(target as HTMLElement);
        observer.unobserve(target);
      }
      // The large top margin counts cards that a jump down the page went past as arrived.
    }, { rootMargin: '100000px 0px -8% 0px' });
    for (const card of cards) {
      card.dataset.shown = 'false';
      observer.observe(card);
    }
    return () => {
      observer.disconnect();
      cards.forEach(show);
    };
  }, [ref]);
}
