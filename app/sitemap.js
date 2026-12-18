import { site } from '@/lib/site';

const routes = ['', '/services', '/solutions', '/about', '/careers', '/insights', '/contact', '/privacy-policy', '/terms'];

export default function sitemap() {
  const lastModified = new Date();
  return routes.map((path) => ({
    url: `${site.url}${path}`,
    lastModified,
    changeFrequency: path === '' ? 'weekly' : 'monthly',
    priority: path === '' ? 1 : 0.7,
  }));
}
