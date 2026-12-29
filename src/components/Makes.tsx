'use client';
import { useState } from 'react';
import { makes } from '../data/site';
import { Pic, Stamp, Tile } from './ui';

export function Makes() {
  const [on, setOn] = useState(0);
  const m = makes[on];
  return (
    <div className="makes">
      <div className="makes__grid">
        {makes.map((x, i) => (
          <button key={x.id} type="button" className="makes__b" aria-pressed={i === on} aria-controls="makes-panel" onClick={() => setOn(i)}><Stamp name={x.icon} /><span>{x.title}</span></button>
        ))}
      </div>
      <div className="makes__panel" id="makes-panel" key={m.id} aria-live="polite">
        <span className="makes__icon"><Stamp name={m.icon} /></span>
        <h3>{m.title}</h3>
        <p>{m.text}</p>
        <ul>{m.tools.map((t) => <li key={t}>{t}</li>)}</ul>
        <Tile href={m.pick ? '#work' : '#video'} className="btn--ink" onClick={() => m.pick && dispatchEvent(new CustomEvent('pick', { detail: m.pick }))}>{m.go}</Tile>
        <Pic name={`asan-${m.pose}`} alt={m.alt} sizes="(max-width: 767px) 60vw, 26vw" />
      </div>
    </div>
  );
}
