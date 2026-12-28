// The signature: two-sided letters. A word is the unit: each row has ONE wanted side, worked out
// from scroll, pointer, focus, button and idle, and all its letters are sent there one after another.
// So wherever the scroll stops, every word ends up whole.
import { gsap } from 'gsap';
import { canHover, onPage, reduced } from './engine';

type Cell = { el: HTMLElement; a: number; v: number; to: number; next: number; at: number; same: boolean; k: number; tilt: number; spin: boolean };
type Row = { el: HTMLElement; cells: Cell[]; back: boolean; hover: boolean; peek: boolean; side: boolean; still: boolean; x: number };
type Board = { el: HTMLElement; hero: HTMLElement | null; mode: string; rows: Row[]; seen: boolean; live: boolean; idleAt: number; turn: number };

const pointer = { x: -9999, y: -9999 };
let boards: Board[] = [];
let turned = false; // the "Turn them over" button

const angle = (row: Row, c: Cell) => (row.side || c.same ? 180 : 0);

function build(el: HTMLElement): Board {
  const mode = el.dataset.board!;
  const rows = [...el.querySelectorAll<HTMLElement>('.row')].map((r) => {
    const still = r.dataset.still !== undefined;
    const row: Row = { el: r, cells: [], back: mode === 'enter' && !still, hover: false, peek: false, side: false, still, x: 0 };
    if (mode === 'loop' && el.closest('.case__hero')) row.back = true; // the title above already says the front word
    row.cells = [...r.querySelectorAll<HTMLElement>('.flip')].map((f, k) => ({
      el: f, a: 0, v: 0, to: 0, next: 0, at: 0, same: mode === 'hero' && f.dataset.same !== undefined, k, tilt: 0, spin: false,
    }));
    return row;
  });
  return { el, hero: el.closest<HTMLElement>('[data-hero]'), mode, rows, seen: false, live: false, idleAt: 0, turn: 0 };
}

// Send a whole word to its side. The sweep starts at `x` (0 = left edge, 1 = right edge).
function sweep(row: Row, now: number, step: number, delay = 0) {
  const n = row.cells.length;
  row.cells.forEach((c) => { c.next = angle(row, c); c.at = now + delay + Math.abs((c.k + 0.5) / n - row.x) * n * step; c.spin = false; });
}
// A full turn that lands on the same side, for words that already show what they should.
function ripple(row: Row, now: number, step = 0.06) {
  if (row.cells.some((c) => c.at > now)) return;
  sweep(row, now, step);
  row.cells.forEach((c) => { c.spin = true; });
}

function wake(b: Board, now: number) {
  b.live = true;
  b.el.classList.add('live');
  b.rows.forEach((row, r) => {
    if (b.mode === 'hero') row.cells.forEach((c) => { c.a = c.to = c.next = 180; }); // opens on VIDEO CODE DESIGN
    row.side = b.mode === 'hero' ? false : row.back;
    sweep(row, now, 0.055, b.mode === 'hero' ? 0.35 + r * 0.26 : 0.05);
  });
  b.idleAt = now + (b.mode === 'loop' ? (b.rows[0].back ? 5 : 1.2) + (boards.indexOf(b) % 3) * 1.7 : 5);
}

function idle(b: Board, now: number) {
  if (now < b.idleAt) return;
  if (b.mode === 'loop') { // covers: the whole word turns over, then back
    b.rows.forEach((r) => { r.back = !r.back; });
    b.idleAt = now + 5.1;
    return;
  }
  b.idleAt = now + 6.5;
  const free = b.rows.filter((r) => !r.still && !r.hover);
  const row = free[b.turn++ % Math.max(1, free.length)];
  if (!row) return;
  if (row.side) return ripple(row, now, 0.09);
  row.peek = true; // one word of the name shows its other side for a moment
  gsap.delayedCall(2.2, () => { row.peek = false; });
}

function readScroll(b: Board) {
  if (!b.hero) return;
  const r = b.hero.getBoundingClientRect();
  const p = -r.top / Math.max(1, r.height - innerHeight);
  b.rows.forEach((row, i) => {
    const at = 0.1 + i * 0.2;
    // Turns at `at`, turns back a little earlier, so a small wobble of the page never flickers it.
    row.back = turned || p > (row.back ? at - 0.05 : at);
  });
}

function tick(_t: number, delta: number) {
  const now = gsap.ticker.time;
  const dt = Math.min(delta / 1000, 0.033);
  const active = boards.filter((b) => b.seen);
  const boxes = active.map((b) => { readScroll(b); return b.el.getBoundingClientRect(); }); // read the page first, write after
  for (const [i, b] of active.entries()) {
    if (!b.live) wake(b, now);
    idle(b, now);
    const box = boxes[i];
    const near = pointer.y > box.top - 80 && pointer.y < box.bottom + 80;
    const px = (pointer.x - box.left) / box.width;
    for (const row of b.rows) {
      const side = row.back || row.hover || row.peek;
      if (side !== row.side) { row.side = side; if (!row.hover) row.x = 0; sweep(row, now, b.mode === 'loop' ? 0.09 : 0.055); }
      for (const c of row.cells) {
        if (now >= c.at) { c.to = c.next; if (c.spin) { c.spin = false; c.a -= 360; } }
        c.v += ((c.to - c.a) * 95 - c.v * 13.5) * dt;
        c.a += c.v * dt;
        const want = near ? gsap.utils.clamp(-14, 14, (px - (c.k + 0.5) / row.cells.length) * 26) : 0;
        c.tilt += (want - c.tilt) * 0.08;
        c.el.style.transform = `rotateY(${(c.a + c.tilt + Math.sin(now * 0.9 + c.k * 0.55) * 4).toFixed(2)}deg)`;
      }
    }
  }
}

function hover(row: Row, on: boolean, clientX?: number) {
  const r = row.el.getBoundingClientRect();
  row.x = clientX === undefined ? 0 : gsap.utils.clamp(0, 1, (clientX - r.left) / r.width);
  if (on && row.side) ripple(row, gsap.ticker.time);
  row.hover = on;
}

function turnAll(e: Event) {
  const btn = (e.target as Element).closest<HTMLElement>('[data-turn-all]');
  if (!btn) return;
  turned = !turned;
  document.querySelector('[data-board="hero"]')?.classList.toggle('all-back', turned); // reduced motion path
  btn.querySelectorAll('.tile__in > span').forEach((s) => { s.textContent = turned ? 'Turn them back' : 'Turn them over'; });
}

export function startBoards() {
  document.addEventListener('click', turnAll);
  onPage(() => {
    turned = false;
    if (reduced()) return;
    boards = [...document.querySelectorAll<HTMLElement>('[data-board]')].map(build);
    const io = new IntersectionObserver((es) => es.forEach((e) => {
      const b = boards.find((x) => x.el === e.target);
      if (b) { b.seen = e.isIntersecting; if (!b.seen) b.rows.forEach((r) => { r.hover = false; }); }
    }), { rootMargin: '-6% 0px' });
    const off = new AbortController(); // the footer board survives page changes: drop its listeners too
    boards.forEach((b) => {
      io.observe(b.el);
      if (b.mode === 'loop') return;
      b.rows.forEach((row) => {
        if (row.still) return;
        const target = row.el.closest('a') ?? row.el;
        const opt = { signal: off.signal };
        if (canHover()) {
          target.addEventListener('pointerenter', (e) => hover(row, true, (e as PointerEvent).clientX), opt);
          target.addEventListener('pointerleave', (e) => hover(row, false, (e as PointerEvent).clientX), opt);
        }
        target.addEventListener('focus', () => target.matches(':focus-visible') && hover(row, true), opt);
        target.addEventListener('blur', () => hover(row, false), opt);
      });
    });
    return () => { off.abort(); io.disconnect(); boards = []; };
  });
  if (reduced()) return;
  if (canHover()) addEventListener('pointermove', (e) => { pointer.x = e.clientX; pointer.y = e.clientY; }, { passive: true });
  gsap.ticker.add(tick);
}
