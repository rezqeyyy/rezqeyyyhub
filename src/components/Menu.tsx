'use client';
// The full-screen menu. The big face follows the pointer: 77 pictures, 11 directions sideways and 7 up and down.
// On a touch screen he follows the finger, with a small set of the same pictures.
import { useEffect, useRef } from 'react';
import { pages, site } from '../data/site';
import { Stamp, Tile } from './ui';

const VID = process.env.NEXT_PUBLIC_VID ?? '/vid/';
const COLS = 11, ROWS = 7;

export function Menu() {
  const box = useRef<HTMLElement>(null);
  const view = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const el = box.current!, c = view.current!, pen = c.getContext('2d')!;
    const calm = matchMedia('(prefers-reduced-motion: reduce)').matches, mouse = matchMedia('(hover: hover) and (pointer: fine)').matches;
    const pics = new Map<string, ImageBitmap>();
    const at = { x: 5, y: 3 }, goal = { x: 5, y: 3 };
    let raf = 0, drawn = '', loaded = false;
    const snap = (x: number, y: number) => (mouse ? [Math.round(x), Math.round(y)] : [Math.round(x / 2) * 2 - (Math.round(x / 2) * 2 > 10 ? 2 : 0), Math.round(y / 3) * 3]);
    const load = () => {
      if (loaded) return;
      loaded = true;
      const all: [number, number][] = [];
      for (let y = 0; y < ROWS; y += mouse ? 1 : 3) for (let x = 0; x < COLS; x += mouse ? 1 : 2) all.push([x, y]);
      if (!mouse) all.push([5, 3]);
      all.sort((a, b) => Math.hypot(a[0] - 5, a[1] - 3) - Math.hypot(b[0] - 5, b[1] - 3)); // looking at you comes first
      all.forEach(([x, y]) => { fetch(`${VID}gaze-${y}-${x}.webp`).then((r) => r.blob()).then((b) => createImageBitmap(b)).then((i) => { if (!loaded) return i.close(); pics.set(`${y}-${x}`, i); if (!raf) draw(); }).catch(() => {}); });
    };
    const draw = () => {
      let [x, y] = snap(at.x, at.y);
      if (!mouse && Math.hypot(at.x - 5, at.y - 3) < 0.6) [x, y] = [5, 3];
      let key = `${y}-${x}`;
      if (!pics.has(key)) { // still on its way: use the nearest one that is here
        let best = 99;
        pics.forEach((_, k) => { const [b, a] = k.split('-').map(Number), d = Math.hypot(a - x, b - y); if (d < best) { best = d; key = k; } });
      }
      const pic = pics.get(key);
      if (!pic || key === drawn) return;
      drawn = key;
      if (c.width !== pic.width) { c.width = pic.width; c.height = pic.height; }
      pen.clearRect(0, 0, c.width, c.height); pen.drawImage(pic, 0, 0);
    };
    let last = 0;
    const tick = (t: number) => {
      raf = requestAnimationFrame(tick);
      const k = calm ? 1 : 1 - Math.exp(-Math.min(t - last, 60) / 95); last = t;
      at.x += (goal.x - at.x) * k; at.y += (goal.y - at.y) * k;
      draw();
    };
    const look = (px: number, py: number) => { // measured from between his eyes; full turn at about half a screen away
      const r = c.getBoundingClientRect(), dx = px - (r.left + r.width / 2), dy = py - (r.top + r.height * 0.42);
      goal.x = 5 + 5 * Math.max(-1, Math.min(1, dx / (innerWidth * 0.42)));
      goal.y = 3 + 3 * Math.max(-1, Math.min(1, dy / (innerHeight * 0.42)));
    };
    const open = () => { load(); at.x = goal.x = 5; at.y = goal.y = 3; if (!raf) raf = requestAnimationFrame(tick); };
    const close = () => { // give the memory back, the files stay in the browser's cache
      cancelAnimationFrame(raf); raf = 0; loaded = false; drawn = '';
      pics.forEach((i, k) => { if (k !== '3-5') { i.close(); pics.delete(k); } });
    };
    const move = (e: PointerEvent) => look(e.clientX, e.clientY);
    const away = () => { goal.x = 5; goal.y = 3; };
    const focus = (e: FocusEvent) => { const a = e.target as Element; if (!a.matches(':focus-visible')) return; const r = a.getBoundingClientRect(); look(r.left + r.width / 2, r.top + r.height / 2); };
    const btn = document.querySelector('.top__menu')!;
    btn.addEventListener('pointerenter', load); addEventListener('menu-open', open); addEventListener('menu-close', close);
    addEventListener('pointermove', move, { passive: true }); addEventListener('pointerdown', move, { passive: true }); document.documentElement.addEventListener('pointerleave', away); el.addEventListener('focusin', focus);
    return () => { close(); btn.removeEventListener('pointerenter', load); removeEventListener('menu-open', open); removeEventListener('menu-close', close); removeEventListener('pointermove', move); removeEventListener('pointerdown', move); document.documentElement.removeEventListener('pointerleave', away); el.removeEventListener('focusin', focus); };
  }, []);
  return (
    <nav id="menu" className="menu" aria-label="Menu" hidden ref={box}>
      <ul className="menu__list">{pages.map((p) => <li key={p.id}><a href={`/${p.id}/`} data-nav={p.id}><span>{p.label}</span><Stamp name={p.stamp} /></a></li>)}</ul>
      <div className="menu__face" aria-hidden="true"><canvas ref={view} width={540} height={592} /></div>
      <div className="menu__foot">
        <a className="menu__mail" href={`mailto:${site.email}`}>{site.email}</a>
        <p><span className="menu__dot">Open to internships</span><span>Jakarta and Malaysia</span>{site.socials.map((s) => <a key={s.label} href={s.href}>{s.label}</a>)}</p>
        <Tile href="/inquire/" className="btn--accent">Write to me</Tile>
      </div>
    </nav>
  );
}
