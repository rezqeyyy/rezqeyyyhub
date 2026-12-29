import { projects, TABS, type Stamp as StampName } from '../data/site';
import { Hero } from './Hero';
import { Makes } from './Makes';
import { Arrow, Cover, Pic, Stamp, Tile, Title } from './ui';
import { Belts } from './Work';

// \uE000 is the petal shape in public/fonts/marks.woff2. An ordinary star sign turns into a green emoji on an iPhone.
const WAVE = ['Mobile apps', 'Web apps', 'AI models', 'App design', 'Event graphics', 'Video'].map((w) => `${w} \uE000 `).join('');
// Four parts. The ground changes colour with each of them.
const SAY: (string | { s: StampName })[][] = [['I', 'draw', { s: 'burst' }, 'the', 'screen,'], ['then', 'I', 'write', { s: 'square' }, 'what', 'happens'], ['when', 'you', 'press', { s: 'play' }, 'it.']];
const SOME = ['appsco', 'keeva', 'real-or-ai', 'delisa', 'midsorathic', 'ihsg'].map((x) => projects.find((p) => p.slug === x)!);
const FOR = [['City of Depok', 'Health screening'], ['Politeknik Negeri Jakarta', 'Campus web app'], ['JMUN 2025', 'Conference graphics'], ['MAN 13 Jakarta', 'Event identity'], ['KMIPN VI', 'Coffee brand and mascot']];
const TOOLS = ['Python', 'Next.js', 'React', 'TypeScript', 'Flutter', 'Go', 'Laravel', 'PHP', 'PostgreSQL', 'FastAPI', 'XGBoost', 'YOLOv8', 'Figma', 'Illustrator', 'Premiere Pro'];

// The front page only teases. Every part links to the page that tells the rest.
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

      <section className="band frame intro" aria-labelledby="h-intro">
        <Title id="h-intro" stamp="dots">Comics, then code</Title>
        <div className="intro__pic"><Pic name="asan-about" alt="Cartoon Asan giving a thumbs up" sizes="(max-width: 767px) 92vw, 36vw" /></div>
        <div className="bio">
          <p><Stamp name="spark" className="stamp--lead" />Hi, I’m Asan. I drew a comic hero for my school’s yearly <span className="nb">event<Stamp name="burst" />,</span> and somewhere along the way I started writing code.</p>
          <p>Now I study in Jakarta and Malaysia<Stamp name="pin" />, and most of my time goes into AI models<Stamp name="square" />.</p>
          <div className="row"><Tile href="/about/" className="btn--full">Read my story</Tile></div>
        </div>
      </section>

      <section className="band frame sum" aria-label="In numbers">
        <h2><span><b>18</b>projects</span><span><b>5</b>demos</span><span><b>5</b>videos</span></h2>
        <div className="prop prop--sum"><Pic name="prop-cup" alt="Kopi Kap, the coffee cup mascot, waving" sizes="24vw" /></div>
        <p>Some alone<Stamp name="ball" />, many in teams<Stamp name="dots" />.</p>
      </section>

      <section className="band frame band--first forwhom" aria-label="Who I made things for">
        <p>Made with or for</p>
        <ul>{FOR.map(([who, what]) => <li key={who}><strong>{who}</strong><span>{what}</span></li>)}</ul>
      </section>

      <section className="band frame" aria-labelledby="h-makes">
        <Title id="h-makes" stamp="burst">What I make</Title>
        <Makes />
        <p className="more"><Tile href="/capabilities/">More about what I make</Tile></p>
      </section>

      <div className="tape" aria-label={`Tools I use: ${TOOLS.join(', ')}`} role="img"><div className="tape__in">{[0, 1].map((k) => <span key={k}>{TOOLS.map((t) => <span key={t}>{t}<Stamp name="spark" /></span>)}</span>)}</div></div>

      <section className="band work" aria-labelledby="h-work">
        <div className="wrap"><Title id="h-work" stamp="burst">My work</Title></div>
        <Belts />
        <div className="wrap">
          <ul className="list">{SOME.map((p) => <li key={p.slug}><a href={`/work/${p.slug}/`}><strong>{p.title}</strong><span>{p.kind}</span><small>{p.year}</small><i aria-hidden="true"><Cover p={p} sizes="17rem" /></i><Arrow /></a></li>)}</ul>
          <p className="more"><Tile href="/work/" className="btn--accent">See all 18 projects</Tile></p>
        </div>
      </section>

      <section className="band labs" aria-labelledby="h-labs">
        <div className="labs__in">
          <div className="labs__say"><h2 id="h-labs">Labs</h2><p>Five toys, one idea each.</p><Tile href="/labs/" className="btn--accent">Open the labs</Tile></div>
          <Pic name="asan-ai" alt="Cartoon Asan looking at you through a magnifying glass, one eye huge" sizes="(max-width: 767px) 80vw, 34vw" />
          <ul>{TABS.map((t) => <li key={t.slug}><a href={`/labs/#lab-${t.slug}`}><strong>{t.text}</strong><span>{t.title}</span><Arrow /></a></li>)}</ul>
        </div>
      </section>
    </main>
  );
}
