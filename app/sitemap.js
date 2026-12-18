import { pageUrl } from '@/lib/site';
import { pages } from '@/lib/seo';

export const dynamic = 'force-static';

// Generates /sitemap.xml from the page list in lib/seo.js, so every page is included automatically.
export default function sitemap() {
  const lastModified = new Date();
  return Object.values(pages).map((p) => ({
    url: pageUrl(p.path),
    lastModified,
    changeFrequency: p.changeFrequency,
    priority: p.priority,
  }));
}
