'use client';
// Real or AI: find the tiles that were altered. Three tiles of Asan's own poster are mirrored.
import { useState } from 'react';
import { imgUrl, Tile } from '../ui';

const COLS = 6, ROWS = 4, COUNT = 3;
// Tiles where a mirror is visible (busy parts of the drawing).
const GOOD = [1, 2, 3, 7, 8, 9, 10, 13, 14, 15, 16, 19, 20, 21];

export function Spot() {
  const [bad, setBad] = useState([2, 9, 14]);
  const [open, setOpen] = useState<number[]>([]);
  const found = bad.filter((b) => open.includes(b)).length;
  const done = found === COUNT;
  const again = () => {
    const pool = [...GOOD].sort(() => Math.random() - 0.5);
    setOpen([]); setBad(pool.slice(0, COUNT));
  };
  const src = `url(${imgUrl('play-spot', 760)})`;
  return (
    <div className="demo">
      <div className="demo__say">
        <h3>Three tiles in this picture were tampered with. Find them.</h3>
        <p>Look for a line that doesn’t meet its neighbour. Real or AI does the same kind of search: it doesn’t only say yes or no, it shows you where.</p>
        <p className="demo__out" aria-live="polite">{done ? `All three, in ${open.length} turns.` : open.length ? `${found} of 3 found, ${open.length} turned.` : 'Turn over a tile to check it.'}</p>
        <div className="demo__do">
          <Tile onClick={again} tone="design">Shuffle</Tile>
          <Tile onClick={() => setOpen((o) => [...new Set([...o, ...bad])])} tone="design" disabled={done}>Show me</Tile>
        </div>
        <p className="demo__note">A toy with mirrored tiles, made for this page. The real detector is a neural network.</p>
      </div>
      <div className="demo__stage spot" role="group" aria-label="The picture in 24 tiles">
        {Array.from({ length: COLS * ROWS }, (_, i) => {
          const c = i % COLS, r = Math.floor(i / COLS), isBad = bad.includes(i), isOpen = open.includes(i);
          return (
            <button key={i} type="button" className={`pt ${isOpen ? 'on' : ''}`} aria-pressed={isOpen}
              aria-label={`Row ${r + 1}, tile ${c + 1}${isOpen ? (isBad ? ': tampered' : ': real') : ''}`}
              onClick={() => !isOpen && setOpen([...open, i])}>
              <span className="pt__in">
                <span className="face front" style={{ backgroundImage: src, backgroundSize: `${COLS * 100}% ${ROWS * 100}%`, backgroundPosition: `${(c / (COLS - 1)) * 100}% ${(r / (ROWS - 1)) * 100}%`, transform: isBad ? 'scaleX(-1)' : undefined }} />
                <span className={`face back ${isBad ? 'hit' : 'miss'}`}>{isOpen && (isBad ? 'Tampered' : 'Real')}</span>
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
