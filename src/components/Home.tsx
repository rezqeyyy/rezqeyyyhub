import type { Stamp as StampName } from '../data/site';
import { Hero } from './Hero';
import { Makes } from './Makes';
import { Arrow, Pic, Stamp, Tile, Title } from './ui';
import { Belts } from './Work';

const WAVE = 'Mobile apps ✳ Web apps ✳ AI models ✳ App design ✳ Event graphics ✳ Video ✳ ';
// Four parts. The ground changes colour with each of them.
const SAY: (string | { s: StampName })[][] = [['I', 'draw', { s: 'burst' }, 'the', 'screen,'], ['then', 'I', 'write', { s: 'square' }, 'what', 'happens'], ['when', 'you', 'press', { s: 'play' }, 'it.']];
const TOOLS = ['Python', 'Next.js', 'React', 'TypeScript', 'Flutter', 'Go', 'Laravel', 'PHP', 'PostgreSQL', 'FastAPI', 'XGBoost', 'YOLOv8', 'Figma', 'Illustrator', 'Premiere Pro'];

export function Home() {
  return (
    <main id="main" tabIndex={-1} data-page="home">
      <Hero />

      <div className="wave" data-wave aria-hidden="true">
        <svg viewBox="0 0 1440 230" preserveAspectRatio="xMidYMid slice"><path id="wavepath" d="M-900 150C-600 20-420 20-180 130S240 240 480 130S900 20 1140 130S1560 240 1800 130S2220 20 2460 130" /><text><textPath href="#wavepath">{WAVE.repeat(5)}</textPath></text></svg>
      </div>

      <section className="say" data-say aria-label="How I work">
        <div className="say__in">
          <h2 className="sr-only">I draw the screen, then I write what happens when you press it.</h2>
          <p aria-hidden="true">{SAY.map((part, a) => <span key={a} data-part>{part.map((w, i) => typeof w === 'string' ? <span key={i} className="w" data-w={w}><span>{w}</span></span> : <span key={i} className="w w--s"><Stamp name={w.s} /></span>)}</span>)}</p>
          <div className="prop prop--a"><Pic name="prop-pencil" alt="" sizes="16vw" /></div>
          <div className="prop prop--b"><Pic name="prop-laptop" alt="" sizes="18vw" /></div>
          <div className="prop prop--c"><Pic name="prop-clap" alt="" sizes="16vw" /></div>
        </div>
      </section>

      <section className="band frame sum" aria-label="In numbers">
        <h2><span><b>18</b>projects</span><span><b>5</b>demos</span><span><b>5</b>videos</span></h2>
        <div className="prop prop--sum"><Pic name="prop-cup" alt="Kopi Kap, the coffee cup mascot, waving" sizes="24vw" /></div>
        <p>From a scoliosis app<Stamp name="burst" /> and a health site for pregnant women in Depok<Stamp name="dots" /> to a comic with a wayang hero<Stamp name="spark" />. Many were made in teams, and every teammate is named.</p>
      </section>

      <section className="band frame" aria-labelledby="h-makes">
        <Title id="h-makes" stamp="burst">What I make</Title>
        <Makes />
      </section>

      <div className="tape" aria-label={`Tools I use: ${TOOLS.join(', ')}`} role="img"><div className="tape__in">{[0, 1].map((k) => <span key={k}>{TOOLS.map((t) => <span key={t}>{t}<Stamp name="spark" /></span>)}</span>)}</div></div>

      <section className="band work" aria-labelledby="h-work">
        <div className="wrap split"><Title id="h-work" stamp="burst">My work</Title><Tile href="/work/">See all 18 projects</Tile></div>
        <Belts />
      </section>

      <section className="band frame doors" aria-label="More to see">
        <a href="/labs/"><span><strong>Labs</strong>Five demos you can play with</span><Pic name="asan-ai" alt="" sizes="30vw" /><Arrow /></a>
        <a href="/about/"><span><strong>About</strong>My story, my hobbies and Endang, my cat</span><Pic name="asan-about" alt="" sizes="30vw" /><Arrow /></a>
      </section>
    </main>
  );
}
