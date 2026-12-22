import { site } from '@/lib/site';

export const dynamic = 'force-static';

export default function robots() {
  // The temporary github.io preview (NEXT_PUBLIC_NOINDEX=1) lists no sitemap; its pages carry
  // a noindex tag, and crawlers must be allowed in to read it.
  if (process.env.NEXT_PUBLIC_NOINDEX === '1') {
    return { rules: { userAgent: '*', allow: '/' } };
  }
  return {
    rules: { userAgent: '*', allow: '/', disallow: '/api/' },
    sitemap: `${site.url}/sitemap.xml`,
  };
}
