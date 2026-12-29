// The first load: Asan chases his coffee while a bar fills with what has really arrived.
// Between pages: a yellow curtain, the same chase across it, and the name of the next page.
import { gsap } from 'gsap';
import { lenis, reduced } from './engine';

const $ = (id: string) => document.getElementById(id)!;

export function loader() {
  const box = $('loader');
  if (reduced() || getComputedStyle(box).display === 'none') return;
  lenis?.stop();
  const start = performance.now(), bar = $('loader-bar'), seen = { p: 0 };
  const wait: Promise<unknown>[] = [document.fonts.ready, ...[...document.querySelectorAll<HTMLImageElement>('main img[loading="eager"], #loader img')].map((i) => i.decode().catch(() => {})), new Promise((r) => (document.readyState === 'complete' ? r(0) : addEventListener('load', r, { once: true })))];
  let done = 0;
  const to = (p: number) => gsap.to(seen, { p, duration: 0.5, ease: 'power2.out', overwrite: true, onUpdate: () => { bar.style.transform = `scaleX(${seen.p})`; } });
  to(0.25);
  wait.forEach((w) => w.then(() => { done++; to(0.25 + 0.75 * (done / wait.length)); }));
  const leave = () => {
    lenis?.start();
    gsap.timeline({ onComplete: () => { box.style.display = 'none'; } })
      .to('#loader img', { x: '70vw', duration: 0.6, ease: 'power2.in' })
      .to(box, { clipPath: 'inset(0% 0% 0% 100%)', duration: 0.55, ease: 'power3.inOut' }, 0.2);
  };
  Promise.race([Promise.all(wait), new Promise((r) => setTimeout(r, 2400))]).then(() => setTimeout(leave, Math.max(250, 1300 - (performance.now() - start))));
}

export const cover = (name = '') => {
  lenis?.stop();
  $('curtain-name').textContent = name;
  if (reduced()) return gsap.fromTo('#curtain', { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.15 });
  return gsap.timeline()
    .set('#curtain', { autoAlpha: 1 })
    .fromTo('#curtain', { clipPath: 'inset(0% 100% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.5, ease: 'power3.inOut' })
    .fromTo('#curtain img', { x: '-75vw' }, { x: '0vw', duration: 0.75, ease: 'power2.out' }, 0.05);
};
export const open = () => {
  lenis?.start();
  lenis?.resize();
  if (reduced()) return gsap.to('#curtain', { autoAlpha: 0, duration: 0.15 });
  return gsap.timeline()
    .to('#curtain img', { x: '80vw', duration: 0.6, ease: 'power2.in' })
    .to('#curtain', { clipPath: 'inset(0% 0% 0% 100%)', duration: 0.5, ease: 'power3.inOut' }, 0.2)
    .set('#curtain', { autoAlpha: 0 });
};
/** The word on the curtain: the page name, or the project title. */
export const nameOf = (path: string, titles: Record<string, string>) => titles[path.split('/').filter(Boolean).at(-1) ?? ''] ?? 'Asan';
