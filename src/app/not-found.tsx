import type { Metadata } from 'next';
import { Board } from '../components/Board';

export const metadata: Metadata = { title: 'Wrong side', description: 'This page does not exist. Turn back to the portfolio of Rizqi Asan Masika.' };

export default function NotFound() {
  return (
    <main id="main" tabIndex={-1} data-page="404">
      <section className="lost">
        <h1 className="sr-only">Wrong side: this page does not exist</h1>
        <p>You turned over something that has no back. This page does not exist, but <a className="link" href="/">the front page</a> does.</p>
        <Board mode="enter" rows={[
          { front: 'RIZQI', back: 'WRONG', tone: 'video' },
          { front: 'ASAN', back: 'SIDE', tone: 'code' },
          { front: 'MASIKA', back: 'RETURN', tone: 'design', href: '/', label: 'Return to the front page' },
        ]} />
      </section>
    </main>
  );
}
