'use client';
import { useEffect, useState } from 'react';
import { site } from '../data/site';
import { Actor } from './Actor';
import { Arrow, Pic, Stamp, Tile } from './ui';

const WORDS = ['move', 'work', 'think', 'talk'];

export function Hero() {
  const [w, setW] = useState(0);
  const [still, setStill] = useState(false);
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const t = setInterval(() => { if (!document.hidden && !document.documentElement.classList.contains('still')) setW((x) => (x + 1) % WORDS.length); }, 2400);
    return () => clearInterval(t);
  }, []);
  const pause = () => { document.documentElement.classList.toggle('still', !still); setStill(!still); };
  return (
    <section className="hero frame" data-hero aria-label="Introduction">
      <div className="prop prop--laptop" data-depth="-26"><Pic name="prop-laptop" alt="" sizes="20vw" /></div>
      <div className="hero__say">
        <p className="hero__name"><strong>{site.name}</strong> <span>Informatics student</span></p>
        <h1>
          <span className="sr-only">I code it. I design it. I make it move, work, think and talk.</span>
          <span aria-hidden="true">
            <span className="l">I code it<b>.</b><Stamp name="square" /></span>
            <span className="l">I design it<b>.</b><Stamp name="burst" /></span>
            <span className="l">I make it <span className="swap" key={w}>{WORDS[w]}</span><b className="dot">.</b><Stamp name="play" /></span>
          </span>
        </h1>
        <p className="hero__intro">From Jakarta<Stamp name="ball" />, studying in Malaysia<Stamp name="pin" />. I build apps, train AI models<Stamp name="spark" /> and cut video<Stamp name="play" />.</p>
        <div className="row">
          <a className="btn btn--full" href="/work/"><span className="roll"><span>See my work</span><span aria-hidden="true">See my work</span></span><Arrow /></a>
          <Tile href="/labs/">Play with a demo</Tile>
        </div>
      </div>
      <div className="hero__fig" data-depth="14"><Actor name="hero" eager alt="A 3D cartoon of Asan jumping: black swept-back hair, sunglasses on his head, white shirt, flying yellow tie" sizes="(max-width: 767px) 100vw, 54vw" /></div>
      <div className="prop prop--cup" data-depth="34"><Pic name="prop-cup" alt="" sizes="16vw" /></div>
      <div className="prop prop--pencil" data-depth="-18"><Pic name="prop-pencil" alt="" sizes="12vw" /></div>
      <a className="badge" href="/inquire/" aria-label="Open to internships, AI and software">
        <svg viewBox="0 0 200 200" aria-hidden="true">
          <defs><path id="ring" d="M100 100m-80 0a80 80 0 1 1 160 0a80 80 0 1 1-160 0" /></defs>
          <circle className="badge__bg" cx="100" cy="100" r="99" /><g className="badge__ring"><text><textPath href="#ring" textLength="494">{'Open to internships \uE000 AI and software \uE000 '}</textPath></text></g>
          <path className="badge__mid" d="M100 48l26 7 19 19 7 26-7 26-19 19-26 7-26-7-19-19-7-26 7-26 19-19z" /><path className="badge__arrow" d="M84 116l32-32M90 84h26v26" />
        </svg>
      </a>
      <button type="button" className="pause" aria-pressed={still} onClick={pause} aria-label={still ? 'Start the motion' : 'Stop the motion'}>
        <svg viewBox="0 0 20 20" aria-hidden="true"><path d={still ? 'M5 3l12 7-12 7z' : 'M4 3h4v14H4zM12 3h4v14h-4z'} /></svg>
      </button>
    </section>
  );
}
