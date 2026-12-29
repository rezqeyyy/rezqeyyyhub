// Everything that survives a page change: header, menu, footer, the transition shape.
import type { Stamp as StampName } from '../data/site';
import { Contact } from './Contact';
import { Face } from './Face';
import { Stamp, Tile } from './ui';

const NAV: [string, string, StampName][] = [['Work', '/#work', 'square'], ['Demos', '/#demos', 'play'], ['Video', '/#video', 'half'], ['About', '/#about', 'spark'], ['Contact', '#contact', 'ball']];

export function Shell({ children }: { children: React.ReactNode }) {
  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <header className="top"><div className="top__in">
        <Face />
        <a href="/" className="top__name" aria-label="Asan Masika, front page">asan<b>.</b><span>masika</span></a>
        <nav className="top__nav" aria-label="Main">{NAV.slice(0, 4).map(([l, h]) => <a key={l} href={h} data-nav={h.slice(2)}>{l}</a>)}</nav>
        <Tile href="#contact" className="btn--accent top__cta">Write to me</Tile>
        <button className="top__menu" type="button" aria-expanded="false" aria-controls="menu"><span className="sr-only">Menu</span><i /><i /></button>
      </div></header>
      <nav id="menu" className="menu" aria-label="Menu" hidden>{NAV.map(([l, h, s]) => <a key={l} href={h}><span>{l}</span><Stamp name={s} /></a>)}</nav>
      {children}
      <Contact />
      <div id="curtain" aria-hidden="true" />
    </>
  );
}
