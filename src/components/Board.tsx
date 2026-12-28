// The signature: rows of two-sided letters. Front and back words must have the same length.
// mode "hero": scroll turns it. "enter": turns over once in view. "loop": turns back and forth.
import type { Tone } from '../data/site';

export type Row = { front: string; back: string; tone: Tone; href?: string; label?: string; still?: boolean };

export const Glyph = ({ ch }: { ch: string }) => (
  <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
    <use className="w" href={`#w-${ch}`} /><use className="n" href={`#n-${ch}`} />
  </svg>
);

export function Board({ rows, mode, className = '' }: { rows: Row[]; mode: 'hero' | 'enter' | 'loop'; className?: string }) {
  return (
    <div className={`board ${className}`} data-board={mode}>
      {rows.map((r) => {
        const cells = [...r.front].map((f, i) => {
          const b = r.back[i];
          const back = !r.still && (mode === 'enter' || (mode === 'hero' && f === b));
          return (
            <span className="cell" key={i}>
              <span className={back ? 'flip is-back' : 'flip'} data-same={f === b ? '' : undefined}>
                <span className="face front"><Glyph ch={f} /></span>
                <span className="face back"><Glyph ch={b} /></span>
              </span>
            </span>
          );
        });
        const props = { className: 'row', 'data-tone': r.tone, 'data-still': r.still ? '' : undefined, style: { '--n': r.front.length } as React.CSSProperties };
        return r.href
          ? <a key={r.front} {...props} href={r.href} aria-label={r.label}>{cells}</a>
          : <div key={r.front} {...props} aria-hidden="true">{cells}</div>;
      })}
    </div>
  );
}
