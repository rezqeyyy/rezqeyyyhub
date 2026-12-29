import type { Metadata } from 'next';
import { Pic, Stamp, Tile } from '../components/ui';

export const metadata: Metadata = { title: 'Nothing here', description: 'This page does not exist. Go back to the portfolio of Rizqi Asan Masika.' };

export default function NotFound() {
  return (
    <main id="main" tabIndex={-1} data-page="404">
      <section className="hero lost frame">
        <div className="hero__say">
          <h1><span className="l">Nothing<Stamp name="ball" /></span><span className="l">in here<b>.</b></span></h1>
          <p className="hero__intro">I looked everywhere. This page does not exist, but the front page does.</p>
          <div className="row"><Tile href="/" className="btn--full">Front page</Tile></div>
        </div>
        <div className="hero__fig"><Pic name="asan-ai" alt="Cartoon Asan searching with a magnifying glass" sizes="(max-width: 767px) 80vw, 36vw" eager /></div>
      </section>
    </main>
  );
}
