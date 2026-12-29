'use client';
// The full-screen menu. The big face turns to whatever you point at: twelve pictures, from looking up to looking down.
import { useEffect, useRef, useState } from 'react';
import { pages, site } from '../data/site';
import { Stamp, Tile } from './ui';

const VID = process.env.NEXT_PUBLIC_VID ?? '/vid/';
const N = 11, FRONT = 11; // 0 looks up left, 10 looks down left, 11 looks at you

export function Menu() {
  const box = useRef<HTMLElement>(null);
  const [load, setLoad] = useState(false);
  useEffect(() => {
    const el = box.current!, calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
    let at = 5, goal = 5, timer = 0;
    const show = (i: number) => el.querySelectorAll<HTMLElement>('.menu__face img').forEach((m, k) => { m.style.visibility = k === i ? 'visible' : 'hidden'; });
    const step = () => { if (at !== goal) { at += Math.sign(goal - at); show(at); } };
    const open = () => { setLoad(true); at = goal = 5; show(FRONT); clearInterval(timer); if (!calm) timer = window.setInterval(step, 34); };
    const close = () => clearInterval(timer);
    const to = (y: number) => { const r = el.getBoundingClientRect(); goal = Math.max(0, Math.min(N - 1, Math.round(((y - r.top) / r.height) * N - 0.5))); if (calm) { at = goal; show(at); } };
    const move = (e: PointerEvent) => to(e.clientY);
    const focus = (e: FocusEvent) => { const r = (e.target as Element).getBoundingClientRect(); to(r.top + r.height / 2); };
    const near = () => setLoad(true);
    const btn = document.querySelector('.top__menu')!;
    btn.addEventListener('pointerenter', near); addEventListener('menu-open', open); addEventListener('menu-close', close);
    el.addEventListener('pointermove', move); el.addEventListener('focusin', focus);
    return () => { clearInterval(timer); btn.removeEventListener('pointerenter', near); removeEventListener('menu-open', open); removeEventListener('menu-close', close); el.removeEventListener('pointermove', move); el.removeEventListener('focusin', focus); };
  }, []);
  return (
    <nav id="menu" className="menu" aria-label="Menu" hidden ref={box}>
      <ul className="menu__list">{pages.map((p) => <li key={p.id}><a href={`/${p.id}/`} data-nav={p.id}><span>{p.label}</span><Stamp name={p.stamp} /></a></li>)}</ul>
      <div className="menu__face" aria-hidden="true">{load && Array.from({ length: N + 1 }, (_, i) => <img key={i} src={`${VID}bust-${i}.webp`} alt="" width={820} height={900} style={{ visibility: i === FRONT ? 'visible' : 'hidden' }} />)}</div>
      <div className="menu__foot">
        <a className="menu__mail" href={`mailto:${site.email}`}>{site.email}</a>
        <p><span className="menu__dot">Open to internships</span><span>Jakarta and Malaysia</span>{site.socials.map((s) => <a key={s.label} href={s.href}>{s.label}</a>)}</p>
        <Tile href="/inquire/" className="btn--accent">Write to me</Tile>
      </div>
    </nav>
  );
}
