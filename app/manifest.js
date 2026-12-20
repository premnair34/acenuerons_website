import { site, asset } from '@/lib/site';

// Web app manifest: name, colours and home-screen icons for Android and installable browsers.
export const dynamic = 'force-static';

export default function manifest() {
  return {
    name: site.name,
    short_name: 'Aceneurons',
    description: site.description,
    start_url: asset('/'),
    display: 'standalone',
    background_color: '#ffffff',
    theme_color: '#142738',
    icons: [
      { src: asset('/icon-192.png'), sizes: '192x192', type: 'image/png' },
      { src: asset('/icon-512.png'), sizes: '512x512', type: 'image/png' },
      { src: asset('/icon-maskable-512.png'), sizes: '512x512', type: 'image/png', purpose: 'maskable' },
    ],
  };
}
