'use client';
import { useState } from 'react';
import type { Demo } from '../../data/site';
import { Tile } from '../ui';
import { Churn } from './Churn';
import { Screening } from './Screening';
import { Spine } from './Spine';
import { Spot } from './Spot';
import { Trees } from './Trees';

const DEMOS = { spot: Spot, trees: Trees, spine: Spine, churn: Churn, screening: Screening };
export function Play({ demo }: { demo: Demo }) { const D = DEMOS[demo]; return <D />; }

const TABS: { id: Demo; slug: string; title: string; text: string }[] = [
  { id: 'spot', slug: 'real-or-ai', title: 'Real or AI', text: 'Find the fake parts' },
  { id: 'trees', slug: 'ihsg', title: 'IHSG', text: 'Guess the opening' },
  { id: 'spine', slug: 'appsco', title: 'AppSco', text: 'Bend a spine' },
  { id: 'churn', slug: 'keeva', title: 'Keeva', text: 'Keep customers' },
  { id: 'screening', slug: 'delisa', title: 'DeLISA', text: 'Check the rule' },
];

/** Home: one tab under each letter of DEMOS. */
export function PlayTabs() {
  const [on, setOn] = useState(0);
  const keys = (e: React.KeyboardEvent) => {
    const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
    if (!d) return;
    e.preventDefault();
    const n = (on + d + TABS.length) % TABS.length;
    setOn(n); document.getElementById(`tab-${n}`)?.focus();
  };
  const tab = TABS[on];
  return (
    <>
      <div className="tabs" role="tablist" aria-label="Playable ideas" onKeyDown={keys}>
        {TABS.map((t, i) => (
          <button key={t.id} id={`tab-${i}`} type="button" role="tab" aria-selected={i === on} aria-controls="play-panel" tabIndex={i === on ? 0 : -1} className="tab" onClick={() => setOn(i)}>
            <span className="tab__in">
              <span className="tab__f"><strong>{t.title}</strong><span>{t.text}</span></span>
              <span className="tab__b" aria-hidden="true"><strong>{t.title}</strong><span>{t.text}</span></span>
            </span>
          </button>
        ))}
      </div>
      <div className="panel" id="play-panel" role="tabpanel" aria-labelledby={`tab-${on}`}>
        <Play key={tab.id} demo={tab.id} />
        <Tile href={`/work/${tab.slug}/`} tone="code" className="panel__go">{`Read about ${tab.title}`}</Tile>
      </div>
    </>
  );
}
