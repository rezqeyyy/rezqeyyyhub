// The places Asan worked for: a quiet row on the front page, cards with the details on About.
import { clients } from '../data/site';
import { Tile } from './ui';

const LOGO = process.env.NEXT_PUBLIC_LOGO ?? '/logo/';
const Logo = ({ src }: { src: string }) => <span className="logo"><img src={LOGO + src} alt="" loading="lazy" decoding="async" /></span>;

export function ClientRow() {
  return (
    <section className="band frame teams" aria-labelledby="h-teams">
      <h2 id="h-teams">Teams I’ve worked with</h2>
      <p className="teams__note">{clients.length} teams, 2024 to 2026</p>
      <ul>{clients.map((c) => <li key={c.name}><a href="/about/#work-experience"><Logo src={c.logo} /><strong>{c.name}</strong></a></li>)}</ul>
    </section>
  );
}

export function Clients() {
  return (
    <ul className="clients">
      {clients.map((c) => (
        <li key={c.name}>
          <Logo src={c.logo} />
          <div className="clients__text">
            <h3>{c.name}</h3>
            <strong>{c.role}</strong><span>{c.time}</span>
            <p>{c.text}</p>
            {c.href && <Tile href={c.href} className="btn--ink">See the project</Tile>}
          </div>
        </li>
      ))}
    </ul>
  );
}
