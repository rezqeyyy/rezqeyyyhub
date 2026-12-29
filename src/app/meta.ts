import type { Metadata } from 'next';
import { pages } from '../data/site';

export function pageMeta(id: string): Metadata {
  const { title, description } = pages.find((p) => p.id === id)!;
  return { title, description, openGraph: { title, description, images: ['/og.png'] }, twitter: { card: 'summary_large_image', title, description, images: ['/og.png'] } };
}
