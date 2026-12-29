// Small shared pieces: stamps, pictures, buttons, covers.
import sizesOf from '../data/images.json';
import type { Project, Stamp as StampName } from '../data/site';

const IMG = process.env.NEXT_PUBLIC_IMG ?? '/img/';
type Info = { width: number; height: number; widths: number[] };
const info = (name: string) => (sizesOf as Record<string, Info>)[name];
export const css = (v: Record<string, string | number | undefined>) => v as React.CSSProperties;
export const imgUrl = (name: string, width?: number) => {
  const w = info(name).widths;
  return `${IMG}${name}-${w.find((x) => x >= (width ?? Infinity)) ?? w[w.length - 1]}.webp`;
};
export const isWide = (name: string) => info(name).width / info(name).height > 3;
export const widthOf = (name: string) => info(name).width;

export function Pic({ name, alt, sizes, eager, className }: { name: string; alt: string; sizes: string; eager?: boolean; className?: string }) {
  const { width, height, widths } = info(name);
  return (
    <img
      src={imgUrl(name)} srcSet={widths.map((w) => `${IMG}${name}-${w}.webp ${w}w`).join(', ')} sizes={sizes} className={className}
      alt={alt} width={width} height={height} loading={eager ? 'eager' : 'lazy'} fetchPriority={eager ? 'high' : undefined} decoding="async"
    />
  );
}

// Drawn after batik: kawung petals, parang slashes, a woven ketupat. Code is a pair of brackets.
const petal = (x: number, y: number) => `M50 50Q${x} 50 ${x} ${y}Q50 ${y} 50 50z`;
const diamond = (x: number, y: number, r: number) => `M${x} ${y - r}l${r} ${r}-${r} ${r}-${r}-${r}z`;
const PATHS: Record<StampName, string> = {
  square: 'M36 8h18L26 50l28 42H36L4 50zM64 8H46l28 42-28 42h18l32-42z',
  burst: petal(0, 0) + petal(100, 0) + petal(0, 100) + petal(100, 100),
  ball: 'M50 2a48 48 0 1 1 0 96a48 48 0 1 1 0-96z',
  play: 'M6 4 98 50 6 96z',
  pin: diamond(50, 24, 23) + diamond(50, 76, 23) + diamond(24, 50, 23) + diamond(76, 50, 23),
  dots: 'M4 62h24v34H4zM38 36h24v60H38zM72 4h24v92H72z',
  half: 'M0 96 22 4h20L20 96zM30 96 52 4h20L50 96zM60 96 82 4h20L80 96z',
  spark: diamond(50, 50, 40),
};
export const Stamp = ({ name, className = '' }: { name: StampName; className?: string }) => (
  <svg className={`stamp ${className}`} viewBox="0 0 100 100" aria-hidden="true"><path d={PATHS[name]} /></svg>
);
export const Arrow = () => <svg className="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 18 18 6M8 6h10v10" /></svg>;

type BtnProps = { children: React.ReactNode; className?: string; href?: string; tone?: string } & Omit<React.AllHTMLAttributes<HTMLElement>, 'type'>;
/** A pill button. The label rolls up on hover and focus. */
export function Tile({ children, href, className = '', tone: _tone, ...rest }: BtnProps) {
  const props = { className: `btn ${className}`, ...rest };
  const inside = typeof children === 'string' ? <span className="roll"><span>{children}</span><span aria-hidden="true">{children}</span></span> : children;
  return href ? <a href={href} {...props}>{inside}</a> : <button type="button" {...props}>{inside}</button>;
}

/** Section title in capitals, with a stamp and the thick line under it. */
export const Title = ({ id, children, stamp }: { id: string; children: React.ReactNode; stamp?: StampName }) => (
  <h2 id={id} className="title" data-title><span>{children}{stamp && <Stamp name={stamp} />}</span></h2>
);

export const Cover = ({ p, sizes, eager }: { p: Project; sizes: string; eager?: boolean }) => (
  <span className="cover" data-fit={p.cover.fit ?? 'full'} style={{ background: p.cover.bg, '--pos': p.cover.pos } as React.CSSProperties}><Pic name={p.cover.img} alt={p.cover.alt} sizes={sizes} eager={eager} /></span>
);
