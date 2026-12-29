'use client';
// Two rows of covers that move on their own in opposite directions, and the full grid with its filter.
import { useEffect, useState } from 'react';
import { groups, projects, type Pick } from '../data/site';
import { Arrow, Cover, css } from './ui';

const by = (slugs: string[]) => slugs.map((s) => projects.find((p) => p.slug === s)!);
const ONE = by(['appsco', 'midsorathic', 'keeva', 'kopi-kap', 'real-or-ai', 'delisa']);
const TWO = by(['ihsg', 'jmun', 'petopia', 'edunexa', 'canvas', 'ranu-charcoal', 'trash-tracker', 'mindful']);
const FILTERS: [Pick, string][] = [['all', 'All'], ['ai', 'AI'], ['mobile', 'Mobile'], ['web', 'Web'], ['interface', 'App design'], ['graphics', 'Graphics']];
const FIRST = ['appsco', 'midsorathic', 'keeva', 'kopi-kap', 'real-or-ai', 'delisa', 'ihsg', 'jmun', 'canvas', 'petopia', 'mindful', 'trash-tracker', 'edunexa', 'ranu-charcoal', 'kaula-barber', 'echappee', 'sikompen', 'robbert'];
const all = by(FIRST);

export function Belts() {
  return (
    <>
      {[ONE, TWO].map((row, r) => ( // the Work page holds the same links, so these stay out of the tab order
        <div className={`belt belt--${r}`} key={r} data-belt={r ? 1 : -1} aria-hidden="true">
          <div className="belt__in">{[0, 1].map((copy) => <div className="belt__set" key={copy}>
            {row.map((p) => (
              <a key={p.slug} className="card" href={`/work/${p.slug}/`} tabIndex={-1} draggable={false}>
                <Cover p={p} sizes={r ? '(max-width: 767px) 70vw, 32vw' : '(max-width: 767px) 84vw, 48vw'} />
                <span className="card__over"><strong>{p.title}</strong><span>{p.line}</span><em>{p.kind}</em></span><span className="card__go"><Arrow /></span>
              </a>
            ))}
          </div>)}</div>
        </div>
      ))}
    </>
  );
}

/** Which filter to open the Work page with. Set by links elsewhere, read once. */
export const wanted: { pick: Pick } = { pick: 'all' };

export function WorkGrid() {
  const [pick, setPick] = useState<Pick>('all');
  useEffect(() => { setPick(wanted.pick); wanted.pick = 'all'; }, []);
  const list = pick === 'all' ? all : all.filter((p) => groups[pick].includes(p.slug));
  return (
    <>
      <div className="filter" role="group" aria-label="Show projects">
        {FILTERS.map(([k, label]) => <button key={k} type="button" className="chip" aria-pressed={pick === k} onClick={() => setPick(k)}>{label}<small>{k === 'all' ? all.length : groups[k].length}</small></button>)}
      </div>
      <p className="sr-only" aria-live="polite">{list.length} projects</p>
      <ul className="grid" key={pick}>
        {list.map((p, i) => (
          <li key={p.slug} style={css({ '--i': i })}><a className="job" href={`/work/${p.slug}/`}>
            <span className="job__pic"><Cover p={p} sizes="(max-width: 767px) 92vw, 48vw" eager={i < 2} /><span className="card__go"><Arrow /></span></span>
            <span className="job__name"><strong>{p.title}</strong><small>{p.year}</small></span><span className="job__line">{p.line}</span>
          </a></li>
        ))}
      </ul>
    </>
  );
}
