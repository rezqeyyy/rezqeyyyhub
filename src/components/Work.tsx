'use client';
// Two rows of covers that slide against each other while you scroll, then a filter and the full list.
import { useEffect, useState } from 'react';
import { groups, projects, type Pick } from '../data/site';
import { Arrow, Cover } from './ui';

const by = (slugs: string[]) => slugs.map((s) => projects.find((p) => p.slug === s)!);
const ONE = by(['appsco', 'midsorathic', 'keeva', 'kopi-kap', 'real-or-ai', 'delisa']);
const TWO = by(['ihsg', 'jmun', 'petopia', 'edunexa', 'canvas', 'ranu-charcoal', 'trash-tracker', 'mindful']);
const FILTERS: [Pick, string][] = [['all', 'All'], ['ai', 'AI'], ['mobile', 'Mobile'], ['web', 'Web'], ['interface', 'App design'], ['graphics', 'Graphics']];
const all = [...projects].sort((a, b) => Number(b.year ?? 0) - Number(a.year ?? 0));

export function Work() {
  const [pick, setPick] = useState<Pick>('all');
  useEffect(() => { // the buttons in "What I make" also set the filter
    const set = (e: Event) => setPick((e as CustomEvent<Pick>).detail);
    addEventListener('pick', set);
    return () => removeEventListener('pick', set);
  }, []);
  const list = pick === 'all' ? all : all.filter((p) => groups[pick].includes(p.slug));
  return (
    <>
      {[ONE, TWO].map((row, r) => ( // the list below holds the same links, so these stay out of the tab order
        <div className={`belt belt--${r}`} key={r} data-belt={r ? 1 : -1} aria-hidden="true">
          <div className="belt__in">
            {row.map((p) => (
              <a key={p.slug} className="card" href={`/work/${p.slug}/`} tabIndex={-1}>
                <Cover p={p} sizes={r ? '(max-width: 767px) 70vw, 32vw' : '(max-width: 767px) 84vw, 48vw'} />
                <span className="card__over"><strong>{p.title}</strong><span>{p.line}</span><em>{p.kind}</em></span><span className="card__go"><Arrow /></span>
              </a>
            ))}
          </div>
        </div>
      ))}
      <div className="wrap" id="projects">
        <div className="filter" role="group" aria-label="Show projects">
          {FILTERS.map(([k, label]) => <button key={k} type="button" className="chip" aria-pressed={pick === k} onClick={() => setPick(k)}>{label}<small>{k === 'all' ? all.length : groups[k].length}</small></button>)}
        </div>
        <p className="sr-only" aria-live="polite">{list.length} projects</p>
        <ul className="list" key={pick}>
          {list.map((p) => (
            <li key={p.slug}><a href={`/work/${p.slug}/`}><strong>{p.title}</strong><span>{p.kind}</span><small>{p.year}</small><Arrow /><i aria-hidden="true"><Cover p={p} sizes="18vw" /></i></a></li>
          ))}
        </ul>
      </div>
    </>
  );
}
