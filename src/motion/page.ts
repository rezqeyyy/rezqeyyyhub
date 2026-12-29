// Page furniture: the sentence that lights up, video stills that cut, menu, current section, copy button.
import { gsap } from 'gsap';
import { lenis, onPage, reduced } from './engine';

// The sentence. On a computer each word flies in while the block stays in view; on phones nothing is pinned
// and the words land as they cross the screen. The ground flips colour with the second part.
function sentence() {
  const box = document.querySelector<HTMLElement>('[data-say]');
  if (!box) return;
  const parts = [...box.querySelectorAll<HTMLElement>('[data-part]')], words = [...box.querySelectorAll<HTMLElement>('.w')];
  if (reduced()) return;
  const ends = parts.map((p) => words.indexOf([...p.querySelectorAll<HTMLElement>('.w')].at(-1)!) + 1);
  const from = words.map((_, i) => [((i * 53) % 90) - 45, ((i * 37) % 70) - 35]);
  let last = -1;
  const read = () => {
    const r = box.getBoundingClientRect(), pinned = innerWidth > 767;
    if (r.top > innerHeight || r.bottom < 0) return;
    const p = Math.max(0, Math.min(1, pinned ? (-r.top + innerHeight * 0.25) / (r.height - innerHeight * 0.95) : (innerHeight * 0.8 - r.top) / (r.height * 0.85)));
    if (Math.abs(p - last) < 0.0005) return;
    last = p;
    const at = p * (words.length + 1.5);
    words.forEach((w, i) => {
      const q = Math.max(0, Math.min(1, (at - i) / 1.5)), e = 1 - (1 - q) ** 3;
      w.style.setProperty('--o', e.toFixed(3));
      w.style.setProperty('--s', (1 + (1 - e) * (pinned ? 1.7 : 0.35)).toFixed(3));
      w.style.setProperty('--x', `${((1 - e) * from[i][0] * (pinned ? 1 : 0)).toFixed(1)}%`);
      w.style.setProperty('--y', `${((1 - e) * from[i][1]).toFixed(1)}%`);
    });
    box.classList.toggle('flip', at > ends[0] + 0.6 && at < ends[1] + 0.6);
    if (pinned) [['--a', 60, -90], ['--b', 95, -110], ['--c', 130, -90]].forEach(([k, a, d]) => box.style.setProperty(k as string, `${((a as number) + p * (d as number)).toFixed(1)}%`));
  };
  gsap.ticker.add(read);
  return () => gsap.ticker.remove(read);
}

// Words travel along the wave; the two rows of covers slide against each other.
function moving() {
  if (reduced()) return;
  const text = document.querySelector<SVGTextPathElement>('[data-wave] textPath'), belts = [...document.querySelectorAll<HTMLElement>('[data-belt]')];
  const one = text ? (text.parentNode as SVGTextElement).getComputedTextLength() / 5 : 0;
  let x = 0;
  const tick = (_: number, delta: number) => {
    if (text && !/still|menu-on/.test(document.documentElement.className)) {
      const r = text.ownerSVGElement!.getBoundingClientRect();
      if (r.top < innerHeight && r.bottom > 0) { x = (x + Math.min(delta, 50) * 0.055) % one; text.setAttribute('startOffset', String(-x)); }
    }
    if (innerWidth > 767) belts.forEach((b) => {
      const r = b.getBoundingClientRect();
      if (r.top < innerHeight && r.bottom > 0) b.style.setProperty('--p', ((innerHeight - r.top) / (innerHeight + r.height)).toFixed(4));
    });
  };
  gsap.ticker.add(tick);
  return () => gsap.ticker.remove(tick);
}

// The things around him drift a little with the pointer.
function pointer() {
  const hero = document.querySelector<HTMLElement>('[data-hero]');
  if (!hero || reduced() || !matchMedia('(hover: hover) and (pointer: fine)').matches) return;
  const at = { x: 0, y: 0 }, set = () => { hero.style.setProperty('--mx', at.x.toFixed(3)); hero.style.setProperty('--my', at.y.toFixed(3)); };
  const move = (e: PointerEvent) => gsap.to(at, { x: (e.clientX / innerWidth - 0.5) * 2, y: (e.clientY / innerHeight - 0.5) * 2, duration: 0.9, ease: 'power3.out', overwrite: true, onUpdate: set });
  hero.addEventListener('pointermove', move);
  return () => { hero.removeEventListener('pointermove', move); gsap.killTweensOf(at); };
}

// The thick line under a title is drawn when the title comes into view.
function titles() {
  if (reduced()) return;
  const list = [...document.querySelectorAll<HTMLElement>('[data-title]')].filter((t) => t.getBoundingClientRect().top > innerHeight);
  list.forEach((t) => t.classList.add('wait'));
  const io = new IntersectionObserver((es) => es.filter((e) => e.isIntersecting).forEach((e) => { io.unobserve(e.target); e.target.classList.remove('wait'); }), { threshold: 0.6 });
  list.forEach((t) => io.observe(t));
  return () => { io.disconnect(); list.forEach((t) => t.classList.remove('wait')); };
}

// Video stills: the next one opens from the middle, like the picture in his hands.
function reels() {
  const box = document.querySelector<HTMLElement>('.reels');
  if (!box || reduced()) return;
  const items = [...box.querySelectorAll<HTMLElement>('[data-reel]')].map((el, i) => ({
    pic: el.querySelector<HTMLElement>('.reel__pic')!, img: el.querySelector('img')!, src: JSON.parse(el.dataset.reel!) as string[], n: 0, at: 0.8 + i * 0.6,
  }));
  let seen = false, paused = false, clock = 0;
  const io = new IntersectionObserver(([e]) => { seen = e.isIntersecting; });
  io.observe(box);
  const tick = (_: number, delta: number) => {
    if (!seen || paused || document.documentElement.classList.contains('still')) return;
    clock += Math.min(delta, 50) / 1000;
    items.forEach((it) => {
      if (clock < it.at) return;
      it.at += 3.6;
      it.n = (it.n + 1) % it.src.length;
      const top = new Image();
      top.alt = ''; top.src = it.src[it.n];
      top.decode().then(() => {
        it.pic.append(top);
        gsap.fromTo(top, { clipPath: 'inset(0% 50% 0% 50%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.6, ease: 'power3.inOut', onComplete: () => { it.img.src = top.src; it.img.decode().catch(() => {}).then(() => top.remove()); } });
      }).catch(() => {});
    });
  };
  gsap.ticker.add(tick);
  const btn = document.querySelector<HTMLElement>('[data-pause]')!;
  const press = () => {
    paused = !paused;
    btn.setAttribute('aria-pressed', String(paused));
    btn.querySelectorAll('.roll > span').forEach((s) => { s.textContent = paused ? 'Play the cuts' : 'Pause the cuts'; });
  };
  btn.addEventListener('click', press);
  return () => { gsap.ticker.remove(tick); io.disconnect(); btn.removeEventListener('click', press); };
}

function current() { // project pages belong to Work
  const page = document.querySelector<HTMLElement>('main')?.dataset.page, id = document.querySelector('.case') ? 'work' : page;
  document.querySelectorAll<HTMLElement>('[data-nav]').forEach((l) => (l.dataset.nav === id ? l.setAttribute('aria-current', 'page') : l.removeAttribute('aria-current')));
}

export function closeMenu(focus = false) {
  const menu = document.getElementById('menu')!, btn = document.querySelector<HTMLButtonElement>('.top__menu')!;
  if (menu.hidden) return;
  menu.hidden = true; dispatchEvent(new Event('menu-close')); document.documentElement.classList.remove('menu-on'); btn.setAttribute('aria-expanded', 'false'); lenis?.start();
  document.documentElement.style.overflow = '';
  if (focus) btn.focus();
}

function shell() { // once: header and footer survive navigation
  const top = document.querySelector('.top')!;
  addEventListener('scroll', () => {
    top.classList.toggle('solid', scrollY > 40);
  }, { passive: true });
  const menu = document.getElementById('menu')!, btn = document.querySelector<HTMLButtonElement>('.top__menu')!;
  btn.addEventListener('click', () => {
    if (!menu.hidden) return closeMenu();
    menu.hidden = false; dispatchEvent(new Event('menu-open')); document.documentElement.classList.add('menu-on'); btn.setAttribute('aria-expanded', 'true'); lenis?.stop();
    document.documentElement.style.overflow = 'clip';
    if (!reduced()) {
      gsap.fromTo(menu, { clipPath: 'inset(0% 0% 100% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.6, ease: 'power3.inOut', clearProps: 'clipPath' });
      gsap.fromTo('.menu__list a', { yPercent: 110 }, { yPercent: 0, duration: 0.7, stagger: 0.05, delay: 0.2, ease: 'power3.out', clearProps: 'transform' });
      gsap.fromTo('.menu__face', { yPercent: 40 }, { yPercent: 0, duration: 0.8, delay: 0.15, ease: 'back.out(1.3)', clearProps: 'transform' });
    }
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

export function startPage() { shell(); onPage(sentence); onPage(moving); onPage(pointer); onPage(titles); onPage(reels); onPage(current); }
