import { projects, type Project } from '../data/site';
import { Board } from './Board';
import { Play } from './play';
import { Pic } from './ui';
import sizesOf from '../data/images.json';

const len = (t: string) => Math.max(...t.split(' ').map((w) => w.length));
const css = (v: Record<string, string | number>) => v as React.CSSProperties;

export function Case({ p }: { p: Project }) {
  const next = projects[(projects.indexOf(projects.find((x) => x.slug === p.slug)!) + 1) % projects.length];
  const [first, ...rest] = p.cover.board ? [undefined, ...p.media] : p.media; // letters open the page when there are any
  const size = first && (sizesOf as Record<string, { width: number; height: number }>)[first.img];
  const facts = [['What', p.kind], ['Built with', p.stack], ['Year', p.year], ['Team', p.withWhom && `With ${p.withWhom}`]].filter((f) => f[1]);
  return (
    <main id="main" tabIndex={-1} data-page={p.slug}>
      <article className="case" data-tone={p.tone}>
        <header className="case__top">
          <h1 style={css({ '--len': len(p.title) })}>{p.title}</h1>
          <p className="case__line">{p.line}</p>
          <dl className="case__facts">{facts.map(([a, b]) => <div key={a}><dt>{a}</dt><dd>{b}</dd></div>)}</dl>
        </header>
        {first
          ? <figure className="case__hero"><Pic name={first.img} alt={first.alt} eager sizes={`(max-width: 767px) 45vw, min(94vw, ${Math.round((92 * size!.width) / size!.height)}vh)`} /><figcaption>{first.caption}</figcaption></figure>
          : <div className="case__hero case__hero--board" role="img" aria-label={`${p.title} in letters that turn over`}><Board mode="loop" rows={p.cover.board!.map(([front, back]) => ({ front, back, tone: p.tone }))} /></div>}
        <div className="sides">
          <section><h2>Front</h2><p className="sides__sub">What you see</p><p>{p.front}</p></section>
          <section><h2>Back</h2><p className="sides__sub">How it works</p><p>{p.back}</p></section>
        </div>
        {p.demo && <section className="try"><h2>Try the idea</h2><div className="panel"><Play demo={p.demo} /></div></section>}
        {p.flow && (
          <section className="flow">
            <h2>{p.flow.title}</h2>
            <ol>{p.flow.steps.map(([a, b]) => <li key={a}><div className="turn"><div className="face front" aria-hidden="true"><strong>{a}</strong></div><div className="face back"><strong>{a}</strong><span>{b}</span></div></div></li>)}</ol>
          </section>
        )}
        {rest.length > 0 && (
          <div className="shots">
            {rest.map((m) => m && <figure key={m.img} style={css({ '--s': m.span })}><Pic name={m.img} alt={m.alt} sizes="(max-width: 767px) 92vw, 50vw" /><figcaption>{m.caption}</figcaption></figure>)}
          </div>
        )}
      </article>
      <a className="next" href={`/work/${next.slug}/`} data-tone={next.tone}>
        <span className="next__in">
          <span className="face front"><small>Next project</small><strong style={css({ '--len': next.title.length })}>{next.title}</strong></span>
          <span className="face back" aria-hidden="true"><small>{next.kind}</small><strong style={css({ '--len': next.title.length })}>{next.title}</strong></span>
        </span>
      </a>
    </main>
  );
}
