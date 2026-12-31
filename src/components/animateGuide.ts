import { gsap } from '../lib/scrollTrigger';

/**
 * The panel tilts up in step with the scroll, the compass spins into place and the cards are dealt out from it.
 * The cubes and the ball keep drifting at their own depth while the section passes by.
 */
export function animateGuide(section: HTMLElement) {
  const media = gsap.matchMedia();
  media.add('(prefers-reduced-motion: no-preference)', () => {
    const panel = section.querySelector<HTMLElement>('.guide__panel')!;
    gsap.fromTo(panel, { '--scroll': 1 }, { '--scroll': -1, ease: 'none', scrollTrigger: { trigger: section, start: 'top bottom', end: 'bottom top', scrub: 0.6 } });

    // Already in view, for example after a jump down the page: nothing should vanish and come back.
    if (section.getBoundingClientRect().top < innerHeight) return;

    gsap.from(panel, {
      rotationX: 14, y: 70, scale: 0.95, transformPerspective: 1500, transformOrigin: '50% 100%', ease: 'none',
      scrollTrigger: { trigger: section, start: 'top bottom', end: 'top 58%', scrub: 0.5 },
    });

    const compass = section.querySelector<HTMLElement>('.compass')!;
    const wide = innerWidth >= 1180;
    const start = { trigger: section, start: 'top 72%', once: true };
    gsap.from(section.querySelectorAll('.guide__copy > *'), { y: 32, opacity: 0, duration: 0.8, ease: 'power3.out', stagger: 0.1, clearProps: 'all', scrollTrigger: start });
    gsap.from(compass, { scale: 0.6, rotation: -120, opacity: 0, duration: 1.2, ease: 'back.out(1.4)', clearProps: 'all', scrollTrigger: start });
    // On phones the cards are far below the heading, so they wait for their own turn.
    const list = section.querySelector<HTMLElement>('.guide__paths')!;
    gsap.from(list.children, {
      // Wide screens deal the left column to the left of the compass and the right column to the right.
      x: (index) => (wide ? (index % 2 ? -150 : 150) : 0),
      y: wide ? 0 : 44,
      rotationY: (index) => (wide ? (index % 2 ? -50 : 50) : 0),
      rotationX: wide ? 0 : -30,
      transformPerspective: 900, scale: 0.85, opacity: 0, duration: 0.9, ease: 'power3.out', stagger: 0.08, delay: wide ? 0.2 : 0, clearProps: 'all',
      scrollTrigger: wide ? start : { trigger: list, start: 'top 90%', once: true },
    });
  });
  return () => media.revert();
}
