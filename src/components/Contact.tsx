'use client';
import { useState } from 'react';
import { site } from '../data/site';
import { Actor } from './Actor';
import { Stamp, Tile, Title } from './ui';

const [user, host] = site.email.split('@');
export function Contact() {
  const [name, setName] = useState('');
  const nice = name.trim();
  const mail = `mailto:${site.email}?subject=${encodeURIComponent(nice ? `Hi Asan, I’m ${nice}` : 'Hi Asan')}`;
  const [said, setSaid] = useState('Copy email');
  const copy = async () => {
    try { await navigator.clipboard.writeText(site.email); setSaid('Copied!'); } catch { setSaid('Select it above'); }
    setTimeout(() => setSaid('Copy email'), 2200);
  };
  return (
    <footer className="foot" id="contact">
      <div className="foot__say">
        <Title id="h-contact">Say halo</Title>
        <a className="foot__mail" href={mail} aria-label={site.email}>{user}<b>@</b><br />{host.split('.')[0]}<b>.{host.split('.')[1]}</b></a>
        <p className="foot__open">I’m open to</p>
        <ul className="foot__chips"><li>AI internships</li><li>Software engineering internships</li><li>Good questions</li></ul>
        <label className="foot__name"><span>And you are?</span><input id="visitor" type="text" value={name} maxLength={14} autoComplete="given-name" autoCapitalize="words" spellCheck={false} onChange={(e) => setName(e.target.value)} /></label>
        <div className="row"><Tile href="/inquire/" className="btn--accent">Write me a letter</Tile><Tile onClick={copy}>{said}</Tile></div>
      </div>
      <div className="foot__fig">
        <p className="bubble" aria-live="polite">Halo{nice ? `, ${nice}` : ''}!<Stamp name="spark" /></p>
        <Actor name="wave" alt="Cartoon Asan waving, with Kopi Kap standing on his other hand" sizes="(max-width: 767px) 90vw, 42vw" />
      </div>
      <div className="foot__row">
        <p>© 2026 {site.name}</p><p>Jakarta and Malaysia</p>
        <ul>{site.socials.map((s) => <li key={s.label}><a className="link" href={s.href}>{s.label}</a></li>)}<li><a className="link" href="#main">Back to top</a></li></ul>
      </div>
      <p className="sr-only" aria-live="polite">{said === 'Copy email' ? '' : said}</p>
    </footer>
  );
}
