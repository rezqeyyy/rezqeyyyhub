import { about, videos, type Stamp as StampName } from '../data/site';
import { Hero } from './Hero';
import { Makes } from './Makes';
import { PlayTabs } from './play';
import { imgUrl, Pic, Stamp, Tile, Title } from './ui';
import { Work } from './Work';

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

      <section className="band frame" id="about" aria-labelledby="h-about">
        <Title id="h-about">Hi, I’m Asan</Title>
        <div className="bio">
          <p><Stamp name="spark" className="stamp--lead" />I study in two places at once<Stamp name="half" />: informatics at Politeknik Negeri Jakarta and computer science at Management and Science University in Malaysia<Stamp name="pin" />.</p>
          <p>The AI projects here each answer one question<Stamp name="burst" />: is this picture real, where will the market open, is this back straight, is this customer about to leave?</p>
          <p>Besides code I draw brands and screens<Stamp name="ball" />, and I edit video<Stamp name="play" />. That way I can take an idea from the first sketch to the thing you click.</p>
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

      <section className="band frame" id="demos" aria-labelledby="h-play">
        <Title id="h-play" stamp="play">Go on, press it</Title>
        <PlayTabs />
      </section>

      <section className="band work" id="work" aria-labelledby="h-work">
        <div className="wrap"><Title id="h-work" stamp="square">My work</Title></div>
        <Work />
      </section>

      <section className="band frame" id="video" aria-labelledby="h-video">
        <Title id="h-video" stamp="play">Five edits</Title>
        <ul className="reels" tabIndex={0} aria-label="Five edited videos">
          {videos.map((v) => {
            const src = Array.from({ length: v.stills }, (_, i) => imgUrl(`${v.id}-${i + 1}`));
            return (
              <li className="reel" key={v.id} data-reel={JSON.stringify(src)}>
                <div className="reel__pic"><img src={src[0]} alt={v.alt} width={460} height={575} loading="lazy" decoding="async" /></div>
                <h3>{v.title}</h3>
                <p>{v.text}</p>
              </li>
            );
          })}
        </ul>
        <div className="video__foot"><p>These are stills from the edits. Write to me for the full videos.</p><Tile className="cuts" data-pause aria-pressed={false}>Pause the cuts</Tile></div>
      </section>

      <section className="band frame path" aria-labelledby="h-path">
        <Title id="h-path">So far</Title>
        <dl className="facts">
          {about.facts.slice(0, 3).map((f) => <div key={f.head}><dt>{f.head}</dt>{f.rows.map(([a, b]) => <dd key={b}><span>{a}</span>{b}</dd>)}</div>)}
        </dl>
      </section>
    </main>
  );
}
