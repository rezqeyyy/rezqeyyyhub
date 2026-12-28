// Small shared pieces: pictures, two-sided labels, project cards.
import sizesOf from '../data/images.json';
import type { Project } from '../data/site';
import { Board } from './Board';

const IMG = process.env.NEXT_PUBLIC_IMG ?? '/img/';
type Info = { width: number; height: number; widths: number[] };
const info = (name: string) => (sizesOf as Record<string, Info>)[name];
export const imgUrl = (name: string, width?: number) => {
  const w = info(name).widths;
  return `${IMG}${name}-${w.find((x) => x >= (width ?? Infinity)) ?? w[w.length - 1]}.webp`;
};

export function Pic({ name, alt, sizes, eager, pos }: { name: string; alt: string; sizes: string; eager?: boolean; pos?: string }) {
  const { width, height, widths } = info(name);
  return (
    <img
      src={imgUrl(name)} srcSet={widths.map((w) => `${IMG}${name}-${w}.webp ${w}w`).join(', ')} sizes={sizes}
      alt={alt} width={width} height={height} loading={eager ? 'eager' : 'lazy'} fetchPriority={eager ? 'high' : undefined}
      decoding="async" style={pos ? { objectPosition: pos } : undefined}
    />
  );
}

type TileProps = { children: React.ReactNode; tone?: string; className?: string } & Omit<React.AllHTMLAttributes<HTMLElement>, 'type'>;
/** A two-sided label for nav items and buttons. It turns over on hover, focus and press. */
export function Tile({ children, href, tone, className = '', ...rest }: TileProps) {
  const inside = <span className="tile__in"><span className="tile__f">{children}</span><span className="tile__b" aria-hidden="true">{children}</span></span>;
  const props = { className: `tile ${className}`, 'data-tone': tone, ...rest };
  return href ? <a href={href} {...props}>{inside}</a> : <button type="button" {...props}>{inside}</button>;
}

export function Card({ p, sizes }: { p: Project; sizes: string }) {
  const phone = p.tone === 'design' ? (p.span[0] > 2 ? 2 : 1) : p.span[0];
  return (
    <a className="card" href={`/work/${p.slug}/`} data-tone={p.tone} data-big={p.span[1] > 1 ? '' : undefined}
      style={{ '--cs': p.span[0], '--rs': p.span[1], '--ms': phone } as React.CSSProperties}>
      <span className="turn">
        <span className="face front">
          {p.cover.img
            ? <Pic name={p.cover.img} alt={p.cover.alt} sizes={sizes} pos={p.cover.pos} />
            : <Board mode="loop" className="cover" rows={p.cover.board!.map(([front, back]) => ({ front, back, tone: p.tone }))} />}
        </span>
        <span className="face back" aria-hidden="true"><span className="back__line">{p.line}</span><span className="back__stack">{p.stack}</span></span>
      </span>
      <span className="card__label"><strong>{p.title}</strong> <span>{p.kind}{p.year && `, ${p.year}`}</span></span>
    </a>
  );
}
