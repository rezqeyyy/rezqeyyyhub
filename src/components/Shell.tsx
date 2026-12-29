// Everything that survives a page change: loader, header, menu, footer and the curtain between pages.
import { Contact } from './Contact';
import { Face } from './Face';
import { Menu } from './Menu';
import { Tile } from './ui';

const RUN = `${process.env.NEXT_PUBLIC_VID ?? '/vid/'}run.webp`;

export function Shell({ children }: { children: React.ReactNode }) {
  return (
    <>
      <div id="loader" aria-hidden="true"><img src={RUN} alt="" width={760} height={460} /><div className="loader__row"><strong>asan<span>masika</span></strong><i><i id="loader-bar" /></i></div></div>
      <a className="skip-link" href="#main">Skip to content</a>
      <header className="top"><div className="top__in">
        <Face />
        <a href="/" className="top__name" aria-label="Asan Masika, front page">asan<b>.</b><span>masika</span></a>
        <Tile href="/inquire/" className="btn--accent top__cta">Write to me</Tile>
        <button className="top__menu" type="button" aria-expanded="false" aria-controls="menu"><span className="sr-only">Menu</span><i /><i /></button>
      </div></header>
      <Menu />
      {children}
      <Contact />
      <div id="curtain" aria-hidden="true"><strong id="curtain-name" /><img src={RUN} alt="" width={760} height={460} loading="lazy" /></div>
    </>
  );
}
