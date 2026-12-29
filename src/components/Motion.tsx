'use client';
// Connects the motion code to the Next.js router. Internal links: a curtain with the running Asan closes,
// the route changes underneath, then it opens. Back and forward skip it.
import { useEffect, useRef } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { mountPage, startScroll, toId, toTop, unmountPage } from '../motion/engine';
import { closeMenu, startPage } from '../motion/page';
import { cover, loader, nameOf, open } from '../motion/transition';
import { titles } from '../data/titles';

let started = false;

export function Motion() {
  const router = useRouter();
  const path = usePathname();
  const going = useRef<string | null>(null);

  useEffect(() => {
    if (started) return;
    started = true;
    startScroll(); startPage(); mountPage(); loader();
  }, []);

  useEffect(() => {
    const click = async (e: MouseEvent) => {
      const a = (e.target as Element).closest?.('a');
      if (!a || e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || a.target) return;
      const raw = a.getAttribute('href') ?? '';
      if ((raw === '#main' && a.className === 'skip-link') || !/^[/#]/.test(raw)) return;
      e.preventDefault();
      closeMenu();
      const url = new URL(a.href, location.href);
      if (url.pathname === location.pathname) {
        if (url.hash && url.hash !== '#main') { toId(url.hash.slice(1)); history.replaceState(history.state, '', url.hash); } else toTop(true);
        return;
      }
      if (going.current !== null) return;
      going.current = url.hash.slice(1);
      router.prefetch(url.pathname);
      await cover(nameOf(url.pathname, titles));
      unmountPage();
      router.push(url.pathname + url.hash, { scroll: false });
    };
    const over = (e: PointerEvent) => {
      const raw = (e.target as Element).closest?.('a')?.getAttribute('href');
      if (raw?.startsWith('/')) router.prefetch(raw);
    };
    document.addEventListener('click', click);
    document.addEventListener('pointerover', over);
    return () => { document.removeEventListener('click', click); document.removeEventListener('pointerover', over); };
  }, [router]);

  const first = useRef(true);
  useEffect(() => {
    if (first.current) { first.current = false; return; }
    const hash = going.current;
    going.current = null;
    unmountPage();
    if (hash !== null) { if (hash) toId(hash, true); else toTop(); }
    mountPage();
    if (hash !== null) { document.getElementById('main')?.focus({ preventScroll: true }); open(); }
  }, [path]);

  return null;
}
