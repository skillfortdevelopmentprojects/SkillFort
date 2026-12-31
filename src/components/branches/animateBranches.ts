import { gsap, ScrollTrigger } from '../../lib/scrollTrigger';

/**
 * The entrance: the map swings up flat in step with the scroll, the branch cards turn in one after another,
 * and the pins drop once the map has landed. Afterwards every style is removed, so the map is never tilted while in use.
 */
export function animateBranches(section: HTMLElement) {
  const stage = section.querySelector<HTMLElement>('.branches__stage')!;
  const frame = section.querySelector<HTMLElement>('.branches__frame')!;
  const land = () => {
    frame.dataset.landed = 'true';
  };
  const media = gsap.matchMedia();

  media.add('(prefers-reduced-motion: reduce)', land);
  media.add('(prefers-reduced-motion: no-preference)', () => {
    if (stage.getBoundingClientRect().top < innerHeight * 0.55) {
      // Already in view, for example after a jump down the page.
      land();
      return;
    }
    // On short pages the heading may be on screen from the start. It stays put then.
    if (section.getBoundingClientRect().top > innerHeight * 0.9) gsap.from(section.querySelectorAll('.section-head > *'), {
      y: 34, opacity: 0, duration: 0.8, ease: 'power3.out', stagger: 0.12, clearProps: 'all',
      scrollTrigger: { trigger: section, start: 'top 82%', once: true },
    });
    const list = section.querySelector<HTMLElement>('.branches__list')!;
    if (list.getBoundingClientRect().top > innerHeight * 0.9) gsap.from(list.children, {
      opacity: 0, y: 44, rotationX: -28, transformPerspective: 900, transformOrigin: '50% 100%', duration: 0.85, ease: 'power3.out', stagger: 0.1, clearProps: 'all',
      scrollTrigger: { trigger: list, start: 'top 86%', once: true },
    });
    const swing = gsap.fromTo(
      frame,
      { rotationX: 26, y: 70, scale: 0.9, transformPerspective: 1400, transformOrigin: '50% 100%' },
      { rotationX: 0, y: 0, scale: 1, ease: 'none' },
    );
    ScrollTrigger.create({
      trigger: stage, start: 'top bottom', end: 'top 55%', scrub: 0.5, animation: swing,
      onLeave: (self) => {
        self.kill(true);
        swing.kill();
        gsap.to(frame, { rotationX: 0, y: 0, scale: 1, duration: 0.35, ease: 'power2.out', clearProps: 'all', onComplete: land });
      },
    });
  });
  return () => media.revert();
}
