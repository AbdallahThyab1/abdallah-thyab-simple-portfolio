import type { MetadataRoute } from 'next';
import { projects } from './projects';

export const dynamic = 'force-static';
export default function sitemap(): MetadataRoute.Sitemap {
  const root = 'https://abdallahthyab.netlify.app/';
  return [{ url: root }, ...projects.map((item) => ({ url: root + 'projects/' + item.slug }))];
}
