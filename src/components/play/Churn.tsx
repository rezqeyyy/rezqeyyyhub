'use client';
// Keeva: the model gives a risk; people choose the line above which they act.
// Customers are invented (seeded random). The two buttons are Keeva's real limits.
import { useState } from 'react';
import { Tile } from '../ui';

const rand = (n: number) => { const x = Math.sin(n * 78.233 + 3.1) * 43758.5453; return x - Math.floor(x); };
const PEOPLE = Array.from({ length: 40 }, (_, i) => {
  const risk = Math.round(4 + Math.pow(rand(i), 1.35) * 92);
  return { risk, leaves: rand(i + 300) < 1 / (1 + Math.exp(-(risk - 54) / 11)) }; // higher risk leaves more often, never surely
});

export function Churn() {
  const [line, setLine] = useState(70);
  const called = PEOPLE.filter((p) => p.risk >= line);
  const saved = called.filter((p) => p.leaves).length, fine = called.length - saved;
  const gone = PEOPLE.filter((p) => p.leaves && p.risk < line).length;
  return (
    <div className="demo">
      <div className="demo__say">
        <h3>Forty customers. How worried must you be before you call?</h3>
        <div className="sliders">
          <label><span>Call when the risk is at least</span><output>{line}%</output>
            <input type="range" min={5} max={95} step={1} value={line} onChange={(e) => setLine(+e.target.value)} />
          </label>
        </div>
        <ul className="churn__sum" aria-live="polite">
          <li data-k="hit"><strong>{saved}</strong> called in time</li>
          <li data-k="miss"><strong>{fine}</strong> called for nothing</li>
          <li data-k="gone"><strong>{gone}</strong> gone without a word</li>
        </ul>
        <div className="demo__do"><Tile tone="design" onClick={() => setLine(70)}>Only high risk, 70</Tile><Tile tone="design" onClick={() => setLine(40)}>Medium too, 40</Tile></div>
        <p>There is no perfect line. Slide left and you call people who were happy. Slide right and you lose people you could have kept.</p>
        <p className="demo__note">The limits 70 and 40 are Keeva’s own. The customers are invented.</p>
      </div>
      <div className="demo__stage churn" role="img" aria-label={`${called.length} of 40 customers called. ${saved} in time, ${fine} for nothing, ${gone} gone.`}>
        {PEOPLE.map((p, i) => (
          <span key={i} className={`pt ${p.risk >= line ? 'on' : ''}`}>
            <span className="pt__in">
              <span className={`face front ${p.leaves && p.risk < line ? 'gone' : ''}`}><b>{p.risk}</b>{p.leaves && p.risk < line ? 'Gone' : 'Stays'}</span>
              <span className={`face back ${p.leaves ? 'hit' : 'warn'}`}><b>{p.risk}</b>{p.leaves ? 'Kept' : 'Fine'}</span>
            </span>
          </span>
        ))}
      </div>
    </div>
  );
}
