import { pages, projects } from './site';

export const titles: Record<string, string> = Object.fromEntries([...pages.map((p) => [p.id, p.label]), ...projects.map((p) => [p.slug, p.title])]);
