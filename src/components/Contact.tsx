'use client';
// The footer board: EMAIL, ASAN, and a third row that spells the visitor's own name.
import { useState } from 'react';
import { site } from '../data/site';
import { Board, Glyph } from './Board';
import { Tile } from './ui';

const MAX = 9;

export function Contact() {
  const [name, setName] = useState('');
  const letters = name.normalize('NFD').toUpperCase().replace(/[^A-Z]/g, '').slice(0, MAX);
  const word = letters || 'YOU';
  const nice = name.trim();
  const subject = nice ? `Hi Asan, I’m ${nice}` : 'Hi Asan';
  const mail = `mailto:${site.email}?subject=${encodeURIComponent(subject)}`;
  const [said, setSaid] = useState('Copy address');
  const copy = async () => {
    try { await navigator.clipboard.writeText(site.email); setSaid('Copied'); } catch { setSaid('Select it on the left'); }
    setTimeout(() => setSaid('Copy address'), 2200);
  };
  return (
    <footer className="foot" id="contact">
      <div className="foot__say">
        <h2>Put your name under mine and write to me.</h2>
        <p>I’m looking for an internship in AI or software engineering. If you have one, or a question about any of this, I read every mail.</p>
        <label className="foot__name"><span>Your name</span>
          <input id="visitor" type="text" value={name} maxLength={14} autoComplete="given-name" autoCapitalize="words" spellCheck={false} onChange={(e) => setName(e.target.value)} />
        </label>
      </div>
      <a className="foot__board" href={mail} aria-label={`Email me at ${site.email}`}>
        <Board mode="enter" rows={[{ front: 'RIZQI', back: 'EMAIL', tone: 'about' }, { front: 'ASAN', back: 'CODE', tone: 'code', still: true }]} />
        <span className="you" data-tone="video" style={{ '--n': word.length } as React.CSSProperties} aria-hidden="true">
          {[...word].map((ch, i) => <span className="you__cell" key={`${i}${ch}`}><Glyph ch={ch} /></span>)}
        </span>
      </a>
      <div className="foot__row">
        <a className="link foot__mail" href={mail}>{site.email}</a>
        <Tile tone="about" onClick={copy}>{said}</Tile>
        <ul>{site.socials.map((s) => <li key={s.label}><a className="link" href={s.href}>{s.label}</a></li>)}</ul>
        <p className="foot__small">© 2026 {site.name}. Set in Archivo, built with Next.js and GSAP.</p>
      </div>
      <p className="sr-only" aria-live="polite">{said === 'Copy address' ? '' : said}</p>
    </footer>
  );
}
