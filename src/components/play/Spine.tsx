'use client';
// AppSco: bend a spine of 17 tiles (12 thoracic, 5 lumbar) and watch the angle doctors measure.
import { useRef, useState } from 'react';
import { Tile } from '../ui';

const N = 17, LIMIT = 10;

export function Spine() {
  const [bend, setBend] = useState(9);
  const [double, setDouble] = useState(false);
  const stage = useRef<HTMLDivElement>(null);
  const turns = double ? 2 : 1;
  // Side shift of each vertebra; its tilt is the slope of that curve.
  const x = (i: number) => Math.sin((i / (N - 1)) * Math.PI * turns) * bend;
  const step = 5.4; // vertical distance in the same unit as bend
  const tilt = Array.from({ length: N }, (_, i) => (Math.atan2(x(Math.min(N - 1, i + 1)) - x(Math.max(0, i - 1)), step * (i === 0 || i === N - 1 ? 1 : 2)) * 180) / Math.PI);
  const angle = Math.round(Math.max(...tilt) - Math.min(...tilt));
  const over = angle >= LIMIT;
  const move = (e: React.PointerEvent) => {
    if (e.type === 'pointermove' && !e.buttons) return;
    const r = stage.current!.getBoundingClientRect();
    setBend(Math.max(-20, Math.min(20, Math.round(((e.clientX - r.left) / r.width - 0.5) * 80) / 2)));
  };
  return (
    <div className="demo">
      <div className="demo__say">
        <h3>Bend the spine and watch the angle.</h3>
        <p className="spine__deg"><strong>{angle}°</strong></p>
        <p className="demo__out" aria-live="polite">{over ? 'From 10 degrees on an X-ray, doctors call it scoliosis.' : 'Under 10 degrees. Hardly any back is perfectly straight.'}</p>
        <div className="sliders">
          <label><span>Bend</span><output>{bend > 0 ? 'right' : bend < 0 ? 'left' : 'straight'}</output>
            <input type="range" min={-20} max={20} step={0.5} value={bend} onChange={(e) => setBend(+e.target.value)} aria-valuetext={`${angle} degrees`} />
          </label>
        </div>
        <div className="demo__do">
          <Tile tone="design" onClick={() => setDouble(!double)}>{double ? 'Make it a C' : 'Make it an S'}</Tile>
          <Tile tone="design" onClick={() => setBend(0)}>Straighten</Tile>
        </div>
        <p className="demo__note">A drawing, not a test. AppSco doesn’t measure this angle: it reads a photo of the back and estimates the risk. Only a doctor can diagnose.</p>
      </div>
      <div className="demo__stage spine" ref={stage} onPointerDown={(e) => { e.currentTarget.setPointerCapture(e.pointerId); move(e); }} onPointerMove={move} aria-hidden="true">
        {tilt.map((t, i) => (
          <span key={i} className={`pt ${over ? 'on' : ''}`} style={{ '--d': `${i * 26}ms`, width: `${17 + i * 0.75}%`, translate: `${(x(i) * 1.35).toFixed(2)}cqi 0`, rotate: `${(-t).toFixed(2)}deg` } as React.CSSProperties}>
            <span className="pt__in"><span className="face front" /><span className="face back hot" /></span>
          </span>
        ))}
      </div>
    </div>
  );
}
