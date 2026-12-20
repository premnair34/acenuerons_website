// Two build modes:
// - Server (default, Netlify): full Next.js with the /api/contact and /api/careers routes that
//   send email through Microsoft 365 (see lib/mailer.js).
// - Static export (STATIC_EXPORT=1, GitHub Pages workflow): plain files, no API routes.
//   NEXT_PUBLIC_BASE_PATH is set there, e.g. "/acenuerons_website".
const staticExport = process.env.STATIC_EXPORT === '1';
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || '';

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  trailingSlash: true,
  ...(staticExport ? { output: 'export', basePath, images: { unoptimized: true } } : {}),
};

export default nextConfig;
