// The page change: the 5, 4, 6 tiles of the name close over the screen, then open on the new page.
import { gsap } from 'gsap';
import { lenis, reduced } from './engine';

const tiles = '#curtain i';
export const cover = () => {
  lenis?.stop();
  return reduced()
    ? gsap.fromTo('#curtain', { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.15 })
    : gsap.timeline().set('#curtain', { autoAlpha: 1 }).fromTo(tiles, { rotateY: -90 }, { rotateY: 0, duration: 0.42, ease: 'power3.out', stagger: { each: 0.018, from: 'random' } });
};
export const open = () => {
  lenis?.start();
  lenis?.resize();
  return reduced()
    ? gsap.to('#curtain', { autoAlpha: 0, duration: 0.15 })
    : gsap.timeline().to(tiles, { rotateY: 90, duration: 0.4, ease: 'power3.in', stagger: { each: 0.018, from: 'random' } }).set('#curtain', { autoAlpha: 0 });
};
