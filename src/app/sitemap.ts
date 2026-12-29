import type { MetadataRoute } from 'next';
import { pages, projects, site } from '../data/site';
export const dynamic = 'force-static';
export default function sitemap(): MetadataRoute.Sitemap {
  return ['/', ...pages.map((p) => `/${p.id}/`), ...projects.map((p) => `/work/${p.slug}/`)].map((path) => ({ url: site.url + path }));
}
