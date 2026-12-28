'use client';
// DeLISA: the real rule from its code (SkriningHelpers::recalcPreEklampsia), without the forms.
// One high factor, or two moderate ones, means the woman is marked at risk.
import { useState } from 'react';
import { Tile } from '../ui';

const MODERATE = ['First pregnancy', 'Aged 35 or over', 'New partner since last pregnancy', 'IVF or fertility treatment', 'Ten years since last pregnancy', 'Mother or sister had it', 'BMI over 30 before pregnancy'];
const HIGH = ['Had preeclampsia before', 'Expecting twins or more', 'Diabetes in pregnancy', 'Blood pressure from 130/90', 'Kidney disease', 'Autoimmune disease, lupus', 'Antiphospholipid syndrome'];
const ALL = [...MODERATE.map((text) => ({ text, high: false })), ...HIGH.map((text) => ({ text, high: true }))];

export function Screening() {
  const [on, setOn] = useState<number[]>([0]);
  const high = on.filter((i) => ALL[i].high).length, moderate = on.length - high;
  const risk = high >= 1 || moderate >= 2;
  return (
    <div className="demo">
      <div className="demo__say">
        <h3>Turn over what applies. The rule does the rest.</h3>
        <ul className="churn__sum screen__sum">
          <li data-k="miss"><strong>{moderate}</strong> moderate, 2 is enough</li>
          <li data-k="gone"><strong>{high}</strong> high, 1 is enough</li>
        </ul>
        <p className="demo__out" aria-live="polite">{risk ? 'At risk. She gets a follow-up.' : 'Not at risk by this rule. She keeps her normal check-ups.'}</p>
        <div className="demo__do"><Tile tone="design" onClick={() => setOn([])} disabled={!on.length}>Clear</Tile></div>
        <p className="demo__note">This is DeLISA’s real rule, shown to explain the app. It is not medical advice and can’t rule anything out. If you are pregnant and worried, talk to a midwife or doctor.</p>
      </div>
      <div className="demo__stage screen" role="group" aria-label="Fourteen risk factors">
        {ALL.map((f, i) => {
          const yes = on.includes(i);
          return (
            <button key={f.text} type="button" className={`pt ${yes ? 'on' : ''}`} aria-pressed={yes}
              onClick={() => setOn(yes ? on.filter((x) => x !== i) : [...on, i])}>
              <span className="sr-only">{f.text}, {f.high ? 'high' : 'moderate'} risk</span>
              <span className="pt__in" aria-hidden="true">
                <span className="face front"><span>{f.text}</span><small>{f.high ? 'High' : 'Moderate'}</small></span>
                <span className={`face back ${f.high ? 'hot' : 'warn'}`}><span>{f.text}</span><small>Yes</small></span>
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
