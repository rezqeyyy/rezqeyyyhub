// One clock (gsap.ticker) for smooth scroll, letters and reels. Reduced motion gets none of it.
import Lenis from 'lenis';
import { gsap } from 'gsap';

export const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
export const canHover = () => matchMedia('(hover: hover) and (pointer: fine)').matches;
export let lenis: Lenis | null = null;

export function startScroll() {
  if (reduced() || lenis || !canHover()) return; // phones keep their own native scrolling
  lenis = new Lenis({ lerp: 0.12 });
  gsap.ticker.add((t) => lenis?.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);
}
export function toTop(smooth = false) { if (lenis) lenis.scrollTo(0, { immediate: !smooth, force: true }); else scrollTo(0, 0); }
export function toId(id: string, instant = false) {
  const el = document.getElementById(id);
  if (!el) return;
  lenis?.resize(); // the page may just have changed height
  if (lenis) lenis.scrollTo(el, { immediate: instant, force: true, duration: 1.2 });
  else el.scrollIntoView();
}

type Page = () => void | (() => void);
const pages: Page[] = [];
let undo: (() => void)[] = [];
export const onPage = (fn: Page) => pages.push(fn);
export function mountPage() { undo = pages.map((f) => f()).filter((f): f is () => void => typeof f === 'function'); }
export function unmountPage() { undo.splice(0).forEach((f) => f()); }
