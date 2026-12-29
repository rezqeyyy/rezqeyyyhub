import type { Metadata } from 'next';
import { AboutPage } from '../../components/Pages';
import { pageMeta } from '../meta';

export const metadata: Metadata = pageMeta('about');
export default AboutPage;
