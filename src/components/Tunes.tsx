'use client';
// Asan's two favourite songs in the official Spotify player. Coming in through an "About" link starts one of them,
// and the next visit starts the other one. A browser may refuse sound until you touch the page. On a phone the Spotify
// player then comes to the bottom of the screen, because only a press on the player itself is sure to start it.
import { useEffect, useRef, useState } from 'react';
import { offline } from '../data/site';
import { Arrow } from './ui';

type Update = { data: { isPaused: boolean; position: number; duration: number } };
type Player = { play(): void; togglePlay(): void; loadUri(uri: string): void; destroy(): void; addListener(name: string, fn: (e: Update) => void): void };
type Api = { createController(el: HTMLElement, o: { uri: string; width: string; height: number }, done: (p: Player) => void): void };
declare global { interface Window { onSpotifyIframeApiReady?: (api: Api) => void } }

const songs = offline.songs;
let api: Promise<Api> | undefined, turn = -1, quiet = false; // quiet: the visitor stopped the music, so leave it off
const getApi = () => (api ??= new Promise<Api>((yes, no) => {
  window.onSpotifyIframeApiReady = yes;
  const s = document.createElement('script');
  s.src = 'https://open.spotify.com/embed/iframe-api/v1'; s.async = true; s.onerror = () => { api = undefined; no(new Error('Spotify did not load')); };
  document.body.append(s);
}));
/** The song after the last one, also when the page was reloaded in between. */
const next = () => {
  if (turn < 0) try { turn = Number(localStorage.getItem('song') ?? -1); } catch { /* private window */ }
  turn = (turn + 1) % songs.length;
  try { localStorage.setItem('song', String(turn)); } catch { /* private window */ }
  return turn;
};
const Bars = ({ on }: { on: boolean }) => <i className={`bars${on ? ' on' : ''}`} aria-hidden="true"><i /><i /><i /></i>;

export function Tunes() {
  const box = useRef<HTMLDivElement>(null), player = useRef<Player | null>(null);
  const [at, setAt] = useState(0), [on, setOn] = useState(false), [state, setState] = useState<'wait' | 'ready' | 'off'>('wait'), [near, setNear] = useState(false), [ask, setAsk] = useState(false);
  const live = useRef({ on: false, at: 0, ending: false, heard: false });

  const choose = (i: number) => { live.current.at = i; live.current.ending = false; setAt(i); player.current?.loadUri(songs[i].uri); player.current?.play(); };
  useEffect(() => {
    let dead = false, wait = 0;
    const first = next(), slot = document.createElement('div');
    live.current.at = first; setAt(first); box.current!.append(slot);
    getApi().then((a) => {
      if (dead) return;
      // Spotify marks its frame as lazy, so it would wait until you scroll down to it. Load it right away instead.
      const wake = () => box.current?.querySelector('iframe')?.setAttribute('loading', 'eager');
      a.createController(slot, { uri: songs[first].uri, width: '100%', height: 152 }, (p) => {
        if (dead) return p.destroy();
        player.current = p;
        wake();
        p.addListener('ready', () => {
          setState('ready'); box.current?.querySelector('iframe')?.setAttribute('title', 'Spotify player');
          if (!quiet && navigator.userActivation?.hasBeenActive !== false) p.play();
          if (!quiet && matchMedia('(pointer: coarse)').matches) wait = window.setTimeout(() => setAsk(!live.current.heard), 2000);
        });
        p.addListener('playback_update', ({ data }) => {
          live.current.on = !data.isPaused; setOn(!data.isPaused);
          if (!data.isPaused && data.position > 0 && !live.current.heard) { live.current.heard = true; setAsk(false); }
          const end = data.duration > 0 && data.position >= data.duration - 400; // one song ends, the other begins
          if (end && !live.current.ending) { choose((live.current.at + 1) % songs.length); live.current.ending = true; }
          else if (data.position > 1000 && !end) live.current.ending = false;
        });
      });
      wake();
    }).catch(() => { if (!dead) setState('off'); });
    const again = (e: MouseEvent) => { // About pressed while About is open
      if ((e.target as Element).closest?.('a[href="/about/"]') && !quiet) choose(next());
    };
    document.addEventListener('click', again);
    const host = box.current, seat = host!.parentElement!, io = new IntersectionObserver(([e]) => setNear(e.isIntersecting)); io.observe(seat); // the round button steps aside when the player itself is on screen
    return () => { dead = true; clearTimeout(wait); io.disconnect(); document.removeEventListener('click', again); try { player.current?.destroy(); } catch { /* already gone */ } player.current = null; live.current.on = live.current.heard = false; host?.replaceChildren(); };
  }, []);

  const press = () => {
    quiet = live.current.on;
    player.current?.togglePlay();
    if (quiet) return;
    setTimeout(() => { if (player.current && !live.current.on) box.current?.scrollIntoView({ behavior: 'smooth', block: 'center' }); }, 2500); // some phones only accept a press on the player itself
  };
  return (
    <>
      <ul className="songs">
        {songs.map((s, i) => (
          <li key={s.uri}>{state === 'off'
            ? <a href={s.href}><Bars on={false} /><span><strong>{s.title}</strong>{s.by}</span><Arrow /></a>
            : <button type="button" aria-pressed={i === at} disabled={state === 'wait'} onClick={() => { quiet = false; if (i === live.current.at) { quiet = live.current.on; player.current?.togglePlay(); } else choose(i); }}><Bars on={on && i === at} /><span><strong>{s.title}</strong>{s.by}</span></button>}</li>
        ))}
      </ul>
      <div className="songs__seat" hidden={state === 'off'}>
        <div className={ask && !near ? 'songs__box songs__box--ask' : 'songs__box'} ref={box} />
        {ask && !near && <div className="nudge"><span>Press play for music</span><button type="button" onClick={() => { quiet = true; setAsk(false); }}>No thanks</button></div>}
      </div>
      {state === 'ready' && !near && !ask && <button type="button" className="now" onClick={press} aria-label={`${on ? 'Pause' : 'Play'} ${songs[at].title} by ${songs[at].by}`}><Bars on={on} /><span>{songs[at].title}</span><svg viewBox="0 0 20 20" aria-hidden="true"><path d={on ? 'M4 3h4v14H4zM12 3h4v14h-4z' : 'M5 3l12 7-12 7z'} /></svg></button>}
    </>
  );
}
