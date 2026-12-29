// The five inner pages. The front page lives in Home.tsx, project pages in Case.tsx.
import { Clients } from './Clients';
import { Tunes } from './Tunes';
import { about, groups, makes, offline, projects, videos } from '../data/site';
import { Inquire } from './Inquire';
import { Play } from './play';
import { Loop } from './Loop';
import { Arrow, imgUrl, Pic, Stamp, Tile, Title } from './ui';
import { WorkGrid } from './Work';

function Head({ title, children, pose, alt }: { title: string; children: React.ReactNode; pose?: string; alt?: string }) {
  return (
    <header className="head frame">
      <h1 className="title"><span>{title}<b>.</b></span></h1>
      <p>{children}</p>
      {pose && <Pic name={`asan-${pose}`} alt={alt!} sizes="(max-width: 767px) 50vw, 28vw" eager />}
    </header>
  );
}

export function WorkPage() {
  return (
    <main id="main" tabIndex={-1} data-page="work">
      <Head title="Work" pose="brand" alt="Cartoon Asan holding up Kopi Kap, the coffee cup mascot">Eighteen projects: apps, websites, models, screens and posters. Many were made in teams, and every teammate is named.</Head>
      <section className="band frame band--first" aria-label="Projects"><WorkGrid /></section>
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
    </main>
  );
}

export function Capabilities() {
  return (
    <main id="main" tabIndex={-1} data-page="capabilities">
      <Head title="What I make">Six things, from the first layout to something that runs. Each one comes with projects you can open.</Head>
      <div className="caps">
        {makes.map((m) => (
          <article className="cap frame" key={m.id}>
            <div className="cap__pic"><Pic name={`asan-${m.pose}`} alt={m.alt} sizes="(max-width: 767px) 80vw, 40vw" /><Stamp name={m.icon} /></div>
            <div className="cap__text">
              <h2>{m.title}</h2>
              <p>{m.text}</p>
              <ul className="tags">{m.tools.map((t) => <li key={t}>{t}</li>)}</ul>
              {m.pick && m.pick !== 'all'
                ? <><h3>Seen in</h3><p className="cap__seen">{groups[m.pick].slice(0, 4).map((s) => <Tile key={s} href={`/work/${s}/`}>{projects.find((p) => p.slug === s)!.title}</Tile>)}</p></>
                : <><h3>Seen in</h3><p className="cap__seen">{videos.map((x) => x.title).join(', ')}</p></>}
            </div>
          </article>
        ))}
      </div>
    </main>
  );
}

const FOR = [['City of Depok', 'Health screening'], ['JMUN 2025', 'Conference graphics'], ['MAN 13 Jakarta', 'Event identity'], ['KMIPN VI', 'Coffee brand and mascot']];
export function AboutPage() {
  return (
    <main id="main" tabIndex={-1} data-page="about">
      <Head title="About me">From Jakarta, studying in Malaysia, usually somewhere between Figma and a terminal.</Head>
      <section className="band frame band--first me" aria-label="Who I am">
        <div className="me__card">
          <Pic name="asan-about" alt="Cartoon Asan giving a thumbs up" sizes="(max-width: 767px) 90vw, 38vw" />
          <ul><li>From Jakarta</li><li>Studying in Malaysia</li><li>Open to internships</li></ul>
        </div>
        <div className="me__text">
          <div className="bio">
            <p><Stamp name="spark" className="stamp--lead" />Hi, I’m Asan. I study in two places at once<Stamp name="half" />: informatics at Politeknik Negeri Jakarta and computer science at Management and Science University in Malaysia<Stamp name="pin" />.</p>
            <p>My thesis is AppSco<Stamp name="square" />, an app that estimates scoliosis risk from one photo. My other AI projects ask simple questions too: is this picture real, where will the market open, is this customer about to leave?</p>
            <p>Besides code I design apps and graphics<Stamp name="ball" />, and I edit <span className="nb">video<Stamp name="play" />.</span> That way I can take an idea from the first screen in Figma to the thing you click.</p>
          </div>
          <dl className="facts">
            <div><dt>Study</dt>{about.study.map(([a, b]) => <dd key={a}><strong>{a}</strong>{b}</dd>)}</div>
            <div><dt>Courses</dt>{about.courses.map(([a, b]) => <dd key={a}><strong>{a}</strong>{b}</dd>)}</div>
          </dl>
        </div>
      </section>
      <section className="band frame" aria-labelledby="h-path">
        <Title id="h-path" stamp="half">How I got here</Title>
        <ol className="path">{about.path.map((x) => <li key={x.year}><b>{x.year}</b><h3>{x.title}</h3><p>{x.text}</p></li>)}</ol>
      </section>
      <section className="band frame" id="work-experience" aria-labelledby="h-exp">
        <Title id="h-exp" stamp="pin">Where I worked</Title>
        <Clients />
        <p className="free">Since August 2024 I also build websites as a freelancer: a dashboard that tracks cash flow, a company profile and an online shop.</p>
        <div className="forwhom"><p>I also made things for</p><ul>{FOR.map(([who, what]) => <li key={who}><strong>{who}</strong><span>{what}</span></li>)}</ul></div>
      </section>
      <section className="band frame" id="hobbies" aria-labelledby="h-off">
        <Title id="h-off" stamp="ball">Off the clock</Title>
        <div className="off">
          <article className="off__games">
            <Pic name="asan-game" alt="Cartoon Asan with a headset and a game controller, his cat Endang sitting next to him" sizes="(max-width: 767px) 92vw, 46vw" />
            <h3>I play games</h3>
            <p>My top two:</p>
            <ol>{offline.games.map((g) => <li key={g.title}><Stamp name={g.stamp} /><div><strong>{g.title}</strong><span>{g.text}</span></div></li>)}</ol>
          </article>
          <article className="off__music">
            <Loop name="music" alt="Cartoon Asan nodding along with headphones on and his eyes closed" width={560} height={680} />
            <h3>I listen to music</h3>
            <p>Two of my favourites:</p>
            <Tunes />
            <a className="spot-btn" href={offline.spotify.href}>{offline.spotify.logo ? <img src={offline.spotify.logo} alt="" width={26} height={26} /> : <Stamp name="play" />}<span>My profile on Spotify</span><Arrow /></a>
          </article>
          <article className="off__cat">
            <Loop name="cat" alt="Endang, a 3D orange and white cat with curled ears and short legs, swaying its tail" width={480} height={520} />
            <div><h3>And this is {offline.catName}</h3><p>Half American Curl, half Munchkin. That explains the ears that bend backwards and the very short legs. Still faster than me: see the loading screen.</p></div>
          </article>
        </div>
      </section>
      <section className="band frame" aria-labelledby="h-tools">
        <Title id="h-tools" stamp="square">Toolbox</Title>
        <div className="box">{about.tools.map((t) => <div key={t.head}><h3>{t.head}</h3><ul className="tags">{t.list.map((x) => <li key={x}>{x}</li>)}</ul></div>)}</div>
      </section>
    </main>
  );
}

const LABS = ['real-or-ai', 'ihsg', 'appsco', 'keeva', 'delisa'].map((s) => projects.find((p) => p.slug === s)!);
export function Labs() {
  return (
    <main id="main" tabIndex={-1} data-page="labs">
      <Head title="Labs" pose="ai" alt="Cartoon Asan looking at you through a magnifying glass, one eye huge">Five toys that explain an idea behind a real project. Press everything. They never call the real models.</Head>
      {LABS.map((p, i) => (
        <section className={`band frame lab${i ? '' : ' band--first'}`} key={p.slug} id={`lab-${p.slug}`} aria-labelledby={`h-${p.slug}`}>
          <div className="split"><Title id={`h-${p.slug}`}>{p.title}</Title><Tile href={`/work/${p.slug}/`}>Read about the project</Tile></div>
          <div className="panel"><Play demo={p.demo!} /></div>
        </section>
      ))}
    </main>
  );
}

export function InquirePage() {
  return <main id="main" tabIndex={-1} data-page="inquire"><Inquire /></main>;
}
