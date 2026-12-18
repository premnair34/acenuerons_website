import { Montserrat } from 'next/font/google';
import Script from 'next/script';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import JsonLd from '@/components/JsonLd';
import { site } from '@/lib/site';
import { pages, BRAND } from '@/lib/seo';
import './globals.css';

const montserrat = Montserrat({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-montserrat',
  display: 'swap',
});

// Site-wide defaults. Each page overrides title, description, canonical and
// social tags with pageMetadata() from lib/seo.js.
export const metadata = {
  metadataBase: new URL(`${site.url}/`),
  title: {
    default: `${BRAND} | ${pages.home.title}`,
    template: `%s | ${BRAND}`,
  },
  description: site.description,
  applicationName: site.name,
  authors: [{ name: site.name, url: site.url }],
  creator: site.name,
  publisher: site.name,
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1 },
  },
  openGraph: {
    type: 'website',
    siteName: site.name,
    locale: 'en_IN',
    images: [{ url: `${site.url}/og-image.png`, width: 1200, height: 630, alt: site.name }],
  },
  twitter: { card: 'summary_large_image', images: [`${site.url}/og-image.png`] },
  // Paste the code from Google Search Console here to verify the site.
  verification: { google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION || undefined },
};

export const viewport = {
  themeColor: '#142738',
};

const siteJsonLd = [
  {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: site.name,
    alternateName: site.shortName,
    url: site.url,
    logo: `${site.url}/logo.png`,
    slogan: site.tagline,
    description: site.description,
    knowsAbout: ['Data Analytics', 'Artificial Intelligence', 'ETL', 'ELT', 'Cloud Engineering', 'Cybersecurity', 'DevOps', 'Engineering Talent'],
    email: site.email,
    telephone: site.phoneHref.replace('tel:', ''),
    address: { '@type': 'PostalAddress', addressLocality: 'Ahmedabad', addressRegion: 'Gujarat', addressCountry: 'IN' },
    areaServed: ['United States', 'Middle East', 'India'],
  },
  {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: site.name,
    url: site.url,
  },
];

export default function RootLayout({ children }) {
  const gaId = process.env.NEXT_PUBLIC_GA_ID;
  return (
    <html lang="en" className={montserrat.variable}>
      <body>
        <Header />
        <main>{children}</main>
        <Footer />
        <JsonLd data={siteJsonLd} />
        {gaId ? (
          <>
            <Script src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`} strategy="afterInteractive" />
            <Script id="ga4" strategy="afterInteractive">
              {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${gaId}');`}
            </Script>
          </>
        ) : null}
      </body>
    </html>
  );
}
