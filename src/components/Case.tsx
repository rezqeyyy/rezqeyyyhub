import { projects, type Project } from '../data/site';
import { Play } from './play';
import { Arrow, Cover, css, isWide, Pic, widthOf } from './ui';

const len = (t: string) => Math.max(6, t.length);
export function Case({ p }: { p: Project }) {
  const next = projects[(projects.findIndex((x) => x.slug === p.slug) + 1) % projects.length];
  const drawn = p.cover.img.startsWith('cover-');
  const [first, ...rest] = drawn ? [undefined, ...p.media] : p.media;
  const facts = [['What', p.kind], ['Built with', p.stack], ['Year', p.year], ['Team', p.withWhom && `With ${p.withWhom}`]].filter((f) => f[1]);
  return (
    <main id="main" tabIndex={-1} data-page={p.slug}>
      <article className="case frame">
        <header className="case__top">
          <h1 className="title" style={css({ '--len': len(p.title) })}><span>{p.title}</span></h1>
          <p className="case__line">{p.line}</p>
          <dl className="case__facts">{facts.map(([a, b]) => <div key={a}><dt>{a}</dt><dd>{b}</dd></div>)}</dl>
        </header>
        {first
          ? <figure className="case__hero"><div style={{ background: p.cover.bg }}><span style={css({ '--max': `${Math.round(widthOf(first.img) * 1.3)}px` })}><Pic name={first.img} alt={first.alt} eager sizes="(max-width: 767px) 88vw, 80vw" /></span></div><figcaption>{first.caption}</figcaption></figure>
          : <div className="case__hero case__hero--drawn"><Cover p={p} sizes="94vw" eager /></div>}
        <div className="sides">
          <section><h2>What you see</h2><p>{p.front}</p></section>
          <section><h2>How it works</h2><p>{p.back}</p></section>
        </div>
        {p.demo && <section className="try"><h2>Try the idea</h2><div className="panel"><Play demo={p.demo} /></div></section>}
        {p.flow && <section className="flow"><h2>{p.flow.title}</h2><ol>{p.flow.steps.map(([a, b]) => <li key={a}><strong>{a}</strong><span>{b}</span></li>)}</ol></section>}
        {rest.length > 0 && (
          <div className="shots">
            {rest.map((m) => m && <figure key={m.img} style={css({ '--s': m.span })}><div className={isWide(m.img) ? 'pan' : undefined} tabIndex={isWide(m.img) ? 0 : undefined} role={isWide(m.img) ? 'group' : undefined} aria-label={isWide(m.img) ? m.alt : undefined}><Pic name={m.img} alt={m.alt} sizes={m.span > 4 || isWide(m.img) ? '94vw' : '(max-width: 767px) 94vw, 50vw'} /></div><figcaption>{m.caption}</figcaption></figure>)}
          </div>
        )}
      </article>
      <a className="next" href={`/work/${next.slug}/`}><small>Next project</small><strong style={css({ '--len': len(next.title) })}>{next.title}</strong><Arrow /></a>
    </main>
  );
}
