import { about, projects, videos } from '../data/site';
import { Board } from './Board';
import { PlayTabs } from './play';
import { Card, imgUrl, Pic, Tile } from './ui';

const code = projects.filter((p) => p.tone === 'code');
const design = projects.filter((p) => p.tone === 'design');

export function Home() {
  return (
    <main id="main" tabIndex={-1} data-page="home">
      <section className="hero" data-hero>
        <div className="hero__stage">
          <div className="hero__say">
            <p className="hero__intro">I’m Asan, an informatics student from Jakarta, studying in Malaysia. I write code, train models, design screens and cut video. Open to internships.</p>
            <div className="hero__hint">
              <p>My name has fifteen letters. On the back they spell what I do.</p>
              <Tile tone="video" data-turn-all>Turn them over</Tile>
            </div>
          </div>
          <h1 className="sr-only">Rizqi Asan Masika: code, design and video</h1>
          <nav aria-label="Work by type">
            <Board mode="hero" rows={[
              { front: 'RIZQI', back: 'VIDEO', tone: 'video', href: '#video', label: 'Rizqi turns into video. See the video work' },
              { front: 'ASAN', back: 'CODE', tone: 'code', href: '#code', label: 'Asan turns into code. See the code work' },
              { front: 'MASIKA', back: 'DESIGN', tone: 'design', href: '#design', label: 'Masika turns into design. See the design work' },
            ]} />
          </nav>
        </div>
      </section>

      <section className="band play" id="demos" aria-labelledby="h-play">
        <h2 className="sr-only" id="h-play">Try the idea behind five projects</h2>
        <Board mode="enter" className="head" rows={[{ front: 'RIZQI', back: 'DEMOS', tone: 'code' }]} />
        <PlayTabs />
      </section>

      <section className="band code" id="code" aria-labelledby="h-code">
        <h2 className="sr-only" id="h-code">Code</h2>
        <Board mode="enter" className="head" rows={[{ front: 'ASAN', back: 'CODE', tone: 'code' }]} />
        <div className="wall wall--4">
          {code.map((p) => <Card key={p.slug} p={p} sizes={p.span[0] > 1 ? '(max-width: 767px) 92vw, 48vw' : '(max-width: 767px) 46vw, 24vw'} />)}
          <p className="note">Thirteen builds. Five you can try above.</p>
        </div>
      </section>

      <section className="band design" id="design" aria-labelledby="h-design">
        <h2 className="sr-only" id="h-design">Design</h2>
        <Board mode="enter" className="head" rows={[{ front: 'MASIKA', back: 'DESIGN', tone: 'design' }]} />
        <div className="wall wall--6">
          {design.map((p) => <Card key={p.slug} p={p} sizes={p.span[0] > 2 ? '(max-width: 767px) 92vw, 48vw' : '(max-width: 767px) 46vw, 32vw'} />)}
          <p className="note">A wayang hero on a comic cover, a conference in pink, and a coffee cup with arms.</p>
        </div>
      </section>

      <section className="band video" id="video" aria-labelledby="h-video">
        <h2 className="sr-only" id="h-video">Video</h2>
        <Board mode="enter" className="head" rows={[{ front: 'RIZQI', back: 'VIDEO', tone: 'video' }]} />
        <ul className="reels" tabIndex={0} aria-label="Five edited videos">
          {videos.map((v) => {
            const src = Array.from({ length: v.stills }, (_, i) => imgUrl(`${v.id}-${i + 1}`));
            return (
              <li className="reel" key={v.id} data-reel={JSON.stringify(src)}>
                <div className="turn">
                  <img className="face front" src={src[0]} alt={v.alt} width={460} height={575} loading="lazy" decoding="async" />
                  <img className="face back" src={src[1]} alt="" width={460} height={575} loading="lazy" decoding="async" />
                </div>
                <h3>{v.title}</h3>
                <p>{v.text}</p>
              </li>
            );
          })}
        </ul>
        <div className="video__foot">
          <p>I edit in Premiere Pro. These are stills, one cut after another. Write to me for the full videos.</p>
          <Tile className="pause" tone="about" data-pause aria-pressed={false}>Pause the cuts</Tile>
        </div>
      </section>

      <section className="band about" id="about" aria-labelledby="h-about">
        <div className="about__pic"><Pic name="portrait" alt="Asan in a white shirt and tie, framing the camera with both hands" sizes="(max-width: 767px) 92vw, 44vw" /></div>
        <div className="about__text">
          <h2 id="h-about">Hi, I’m Asan</h2>
          {about.bio.map((t) => <p key={t}>{t}</p>)}
          <dl className="facts">
            {about.facts.map((f) => (
              <div key={f.head}><dt>{f.head}</dt>{f.rows.map(([a, b]) => <dd key={b}><span>{a}</span>{b}</dd>)}</div>
            ))}
          </dl>
        </div>
      </section>
    </main>
  );
}
