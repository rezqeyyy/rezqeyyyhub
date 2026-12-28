'use client';
// Connects the motion code to the Next.js router. Internal links: fifteen tiles close over the page,
// the route changes underneath, the tiles open. Back and forward skip the tiles.
import { useEffect, useRef } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { mountPage, startScroll, toId, toTop, unmountPage } from '../motion/engine';
import { startBoards } from '../motion/board';
import { closeMenu, startPage } from '../motion/page';
import { cover, open } from '../motion/transition';

let started = false;

export function Motion() {
  const router = useRouter();
  const path = usePathname();
  const going = useRef<string | null>(null);

  useEffect(() => {
    if (started) return;
    started = true;
    startScroll(); startBoards(); startPage(); mountPage();
  }, []);

  useEffect(() => {
    const click = async (e: MouseEvent) => {
      const a = (e.target as Element).closest?.('a');
      if (!a || e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || a.target) return;
      const raw = a.getAttribute('href') ?? '';
      if (raw === '#main' || !/^[/#]/.test(raw)) return;
      e.preventDefault();
      closeMenu();
      const url = new URL(a.href, location.href);
      if (url.pathname === location.pathname) {
        if (url.hash) { toId(url.hash.slice(1)); history.replaceState(history.state, '', url.hash); } else toTop(true);
        return;
      }
      if (going.current !== null) return;
      going.current = url.hash.slice(1);
      router.prefetch(url.pathname);
      await cover();
      unmountPage();
      router.push(url.pathname + url.hash, { scroll: false });
    };
    const over = (e: PointerEvent) => {
      const raw = (e.target as Element).closest?.('a')?.getAttribute('href');
      if (raw?.startsWith('/work/')) router.prefetch(raw);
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
