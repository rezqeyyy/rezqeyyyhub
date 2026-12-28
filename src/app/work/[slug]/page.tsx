import type { Metadata } from 'next';
import { Case } from '../../../components/Case';
import { projects } from '../../../data/site';

type Props = { params: Promise<{ slug: string }> };
const get = async (params: Props['params']) => { const { slug } = await params; return projects.find((p) => p.slug === slug)!; };

export const dynamicParams = false;
export const generateStaticParams = () => projects.map(({ slug }) => ({ slug }));
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = await get(params);
  const text = { title: p.title, description: p.line };
  return { ...text, openGraph: { ...text, type: 'article', images: ['/og.png'] }, twitter: { ...text, card: 'summary_large_image', images: ['/og.png'] } };
}
export default async function Page({ params }: Props) { return <Case p={await get(params)} />; }
