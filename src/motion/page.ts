// Page furniture: cards that turn in, video stills that cut, menu, current section, copy button.
import { gsap } from 'gsap';
import { lenis, onPage, reduced } from './engine';

function cards() {
  if (reduced()) return;
  const list = [...document.querySelectorAll<HTMLElement>('.card')].filter((c) => c.getBoundingClientRect().top > innerHeight);
  list.forEach((c) => c.classList.add('pre'));
  const io = new IntersectionObserver((es) => es.filter((e) => e.isIntersecting).forEach((e, i) => {
    io.unobserve(e.target);
    gsap.delayedCall(i * 0.07, () => e.target.classList.remove('pre'));
  }), { rootMargin: '0px 0px -12% 0px' });
  list.forEach((c) => io.observe(c));
  return () => io.disconnect();
}

// Case pages: the back panel opens like a card, then the steps turn over one by one.
function panels() {
  if (reduced()) return;
  const list = [...document.querySelectorAll<HTMLElement>('.sides, .flow')].filter((c) => c.getBoundingClientRect().top > innerHeight * 0.8);
  list.forEach((c) => c.classList.add('pre'));
  document.querySelectorAll<HTMLElement>('.flow .turn').forEach((t, i) => { t.style.transitionDelay = `${i * 0.16}s`; });
  const io = new IntersectionObserver((es) => es.filter((e) => e.isIntersecting).forEach((e) => { io.unobserve(e.target); e.target.classList.remove('pre'); }), { threshold: 0.3 });
  list.forEach((c) => io.observe(c));
  return () => io.disconnect();
}

function reels() {
  const box = document.querySelector<HTMLElement>('.reels');
  if (!box || reduced()) return;
  const items = [...box.querySelectorAll<HTMLElement>('[data-reel]')].map((el, i) => ({
    turn: el.querySelector<HTMLElement>('.turn')!, faces: [...el.querySelectorAll('img')], src: JSON.parse(el.dataset.reel!) as string[], n: 0, at: 1.2 + i * 0.55,
  }));
  let seen = false, paused = false, clock = 0;
  const io = new IntersectionObserver(([e]) => { seen = e.isIntersecting; });
  io.observe(box);
  const tick = (_: number, delta: number) => {
    if (!seen || paused) return;
    clock += Math.min(delta, 50) / 1000;
    items.forEach((it) => {
      if (clock < it.at) return;
      it.at += 3.6;
      it.n++;
      it.turn.style.transform = `rotateY(${it.n * 180}deg)`;
      const hidden = it.faces[(it.n + 1) % 2]; // the face now turning away gets the still after next
      gsap.delayedCall(0.9, () => { hidden.src = it.src[(it.n + 1) % it.src.length]; });
    });
  };
  gsap.ticker.add(tick);
  const btn = document.querySelector<HTMLElement>('[data-pause]');
  btn?.addEventListener('click', () => {
    paused = !paused;
    btn.setAttribute('aria-pressed', String(paused));
    btn.querySelectorAll('.tile__in > span').forEach((s) => { s.textContent = paused ? 'Play the cuts' : 'Pause the cuts'; });
  });
  return () => { gsap.ticker.remove(tick); io.disconnect(); };
}

function current() {
  const links = [...document.querySelectorAll<HTMLElement>('[data-nav]')];
  const set = (id: string | null) => links.forEach((l) => (l.dataset.nav === id ? l.setAttribute('aria-current', 'true') : l.removeAttribute('aria-current')));
  set(document.querySelector<HTMLElement>('.case')?.dataset.tone ?? null); // case pages mark their section
  const io = new IntersectionObserver((es) => es.forEach((e) => {
    if (e.isIntersecting) set(e.target.id);
    else if (links.some((l) => l.dataset.nav === e.target.id && l.hasAttribute('aria-current'))) set(null);
  }), { rootMargin: '-50% 0px -49% 0px' });
  document.querySelectorAll('.band[id]').forEach((s) => io.observe(s));
  return () => io.disconnect();
}

export function closeMenu(focus = false) {
  const menu = document.getElementById('menu')!, btn = document.querySelector<HTMLButtonElement>('.top__menu')!;
  if (menu.hidden) return;
  menu.hidden = true; btn.textContent = 'Menu'; btn.setAttribute('aria-expanded', 'false'); lenis?.start();
  document.documentElement.style.overflow = '';
  if (focus) btn.focus();
}

function shell() { // once: header and footer survive navigation
  const top = document.querySelector('.top')!;
  let last = 0;
  addEventListener('scroll', () => { // step aside on the way down, come back on the way up
    if (Math.abs(scrollY - last) < 6) return;
    top.classList.toggle('away', scrollY > last && scrollY > 200 && !!document.getElementById('menu')!.hidden);
    top.classList.toggle('solid', scrollY > 200);
    last = scrollY;
  }, { passive: true });
  const menu = document.getElementById('menu')!, btn = document.querySelector<HTMLButtonElement>('.top__menu')!;
  btn.addEventListener('click', () => {
    if (!menu.hidden) return closeMenu();
    menu.hidden = false; btn.textContent = 'Close'; btn.setAttribute('aria-expanded', 'true'); lenis?.stop();
    document.documentElement.style.overflow = 'clip';
    if (!reduced()) gsap.fromTo(menu.children, { rotateX: -90, transformOrigin: '50% 0%' }, { rotateX: 0, duration: 0.6, stagger: 0.06, ease: 'back.out(1.3)' });
  });
  addEventListener('keydown', (e) => {
    if (menu.hidden) return;
    if (e.key === 'Escape') closeMenu(true);
    if (e.key === 'Tab') { // keep focus between the button and the links
      const loop = [btn, ...menu.querySelectorAll<HTMLElement>('a')];
      const i = loop.indexOf(document.activeElement as HTMLElement);
      e.preventDefault();
      loop[(i + (e.shiftKey ? -1 : 1) + loop.length) % loop.length].focus();
    }
  });
}

export function startPage() { shell(); onPage(cards); onPage(panels); onPage(reels); onPage(current); }
