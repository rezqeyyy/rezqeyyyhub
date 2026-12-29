// The page change: the shape of the next page grows from the middle, then closes to the centre line.
import { gsap } from 'gsap';
import { lenis, reduced } from './engine';

const el = '#curtain';
const GROW: Record<string, [string, string]> = {
  code: ['inset(50% 50% 50% 50%)', 'inset(0% 0% 0% 0%)'],
  design: ['circle(0% at 50% 50%)', 'circle(75% at 50% 50%)'],
  video: ['polygon(50% 50%, 50% 50%, 50% 50%)', 'polygon(-60% -140%, 260% 50%, -60% 240%)'],
};
export const cover = (tone = 'design') => {
  lenis?.stop();
  const [from, to] = GROW[tone] ?? GROW.design;
  document.querySelector<HTMLElement>(el)!.dataset.tone = tone;
  return reduced()
    ? gsap.fromTo(el, { autoAlpha: 0, clipPath: 'none' }, { autoAlpha: 1, duration: 0.15 })
    : gsap.fromTo(el, { autoAlpha: 1, clipPath: from }, { clipPath: to, duration: 0.55, ease: 'power3.inOut' });
};
export const open = () => {
  lenis?.start();
  lenis?.resize();
  return reduced()
    ? gsap.to(el, { autoAlpha: 0, duration: 0.15 })
    : gsap.timeline().set(el, { clipPath: 'inset(0% 0% 0% 0%)' }).to(el, { clipPath: 'inset(0% 50% 0% 50%)', duration: 0.55, ease: 'power3.inOut' }).set(el, { autoAlpha: 0 });
};
