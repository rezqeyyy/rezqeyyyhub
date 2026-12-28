'use client';
// IHSG: a random forest you can poke. Forty small trees each ask one or two questions, then vote.
import { useState } from 'react';
import { Tile } from '../ui';

const INPUTS = ['Tokyo', 'Hong Kong', 'Singapore', 'Indonesia fund in New York'];
const rand = (n: number) => { const x = Math.sin(n * 127.1 + 11.7) * 43758.5453; return x - Math.floor(x); };
const TREES = Array.from({ length: 40 }, (_, i) => ({
  a: rand(i) < 0.42 ? 3 : Math.floor(rand(i + 50) * 3), // the New York fund is asked most often
  b: Math.floor(rand(i + 100) * 4),
  at: (rand(i + 150) - 0.5) * 2.4,
  lean: 0.2 + rand(i + 200) * 0.5,
}));
const vote = (v: number[]) => TREES.map((t) => v[t.a] + v[t.b] * t.lean > t.at);

export function Trees() {
  const [v, setV] = useState([0.6, -0.4, 0.3, 0.9]);
  const votes = vote(v), up = votes.filter(Boolean).length;
  const word = up === 20 ? 'The forest is split in half.' : up > 20 ? `${up} of 40 trees say Jakarta opens higher.` : `${40 - up} of 40 trees say Jakarta opens lower.`;
  return (
    <div className="demo">
      <div className="demo__say">
        <h3>Move the markets. The trees vote on how Jakarta opens.</h3>
        <div className="sliders">
          {INPUTS.map((name, i) => (
            <label key={name}><span>{name}</span><output>{v[i] > 0 ? '+' : ''}{v[i].toFixed(1)}%</output>
              <input type="range" min={-3} max={3} step={0.1} value={v[i]} onChange={(e) => setV(v.map((x, k) => (k === i ? +e.target.value : x)))} />
            </label>
          ))}
        </div>
        <p className="demo__out" aria-live="polite">{word}</p>
        <div className="demo__do"><Tile tone="design" onClick={() => setV(v.map(() => Math.round((Math.random() * 6 - 3) * 10) / 10))}>Another morning</Tile></div>
        <p className="demo__note">A toy forest with made-up questions, not the trained model and not financial advice.</p>
      </div>
      <div className="demo__stage trees" role="img" aria-label={word}>
        {votes.map((yes, i) => (
          <span key={i} className={`pt ${yes ? 'on' : ''}`} style={{ '--d': `${(i % 8) * 28 + Math.floor(i / 8) * 34}ms` } as React.CSSProperties}>
            <span className="pt__in">
              <span className="face front"><svg viewBox="0 0 20 20"><path d="M10 17 3 9h4V3h6v6h4z" /></svg></span>
              <span className="face back hit"><svg viewBox="0 0 20 20"><path d="M10 3 3 11h4v6h6v-6h4z" /></svg></span>
            </span>
          </span>
        ))}
      </div>
    </div>
  );
}
