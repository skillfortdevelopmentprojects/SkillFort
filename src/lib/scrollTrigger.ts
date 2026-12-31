import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

// Filters, answers that open and late images change the page height, which moves the points where animations start.
let height = 0;
let timer = 0;
new ResizeObserver(() => {
  if (document.body.offsetHeight === height) return;
  height = document.body.offsetHeight;
  clearTimeout(timer);
  timer = window.setTimeout(() => ScrollTrigger.refresh(true), 200);
}).observe(document.body);

export { gsap, ScrollTrigger };
