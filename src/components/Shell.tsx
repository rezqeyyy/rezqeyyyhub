// Everything that survives a page change: letters, header, menu, footer, the transition tiles.
import glyphs from '../data/glyphs.json';
import { site } from '../data/site';
import { Contact } from './Contact';
import { Tile } from './ui';

const NAV = [['Demos', 'demos', 'code'], ['Code', 'code', 'code'], ['Design', 'design', 'design'], ['Video', 'video', 'video'], ['About', 'about', 'about']];
const sprite = Object.entries(glyphs).map(([cut, set]) => Object.entries(set).map(([c, d]) => `<path id="${cut}-${c}" d="${d}"/>`).join('')).join('');

export function Shell({ children }: { children: React.ReactNode }) {
  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <svg className="sprite" aria-hidden="true" width="0" height="0"><defs dangerouslySetInnerHTML={{ __html: sprite }} /></svg>
      <header className="top">
        <Tile href="/" className="top__name">{site.name}</Tile>
        <nav className="top__nav" aria-label="Main">
          {NAV.map(([label, id, tone]) => <Tile key={id} href={`/#${id}`} tone={tone} data-nav={id}>{label}</Tile>)}
        </nav>
        <button className="top__menu" type="button" aria-expanded="false" aria-controls="menu">Menu</button>
      </header>
      <nav id="menu" className="menu" aria-label="Menu" hidden>
        {NAV.map(([label, id, tone]) => <a key={id} href={`/#${id}`} data-tone={tone} data-id={id}><span>{label}</span></a>)}
      </nav>
      {children}
      <Contact />
      <div id="curtain" aria-hidden="true">
        {[5, 4, 6].map((n, r) => <div key={n} style={{ '--n': n } as React.CSSProperties} data-tone={['video', 'code', 'design'][r]}>{Array.from({ length: n }, (_, i) => <i key={i} />)}</div>)}
      </div>
      <p className="sr-only" aria-live="polite" id="live" />
    </>
  );
}
