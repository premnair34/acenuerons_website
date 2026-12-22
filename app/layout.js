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

const NOINDEX = process.env.NEXT_PUBLIC_NOINDEX === '1';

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
  // NEXT_PUBLIC_NOINDEX=1 (set for the temporary github.io preview) keeps that copy out of search results.
  robots: NOINDEX
    ? { index: false, follow: false }
    : {
        index: true,
        follow: true,
        googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1 },
      },
  openGraph: {
    type: 'website',
    siteName: site.name,
    locale: 'en_IN',
    images: [{ url: `${site.url}/og/home.png`, width: 1200, height: 630, alt: site.name }],
  },
  twitter: { card: 'summary_large_image', images: [`${site.url}/og/home.png`] },
  // Paste the code from Google Search Console here to verify the site.
  verification: { google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION || undefined },
};

export const viewport = {
  themeColor: '#142738',
};

// The company as a ProfessionalService (a kind of Organization and LocalBusiness), so
// Google can show its name, logo, address and contact details. Pages refer to it by @id.
const siteJsonLd = [
  {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    '@id': `${site.url}/#organization`,
    name: site.name,
    alternateName: site.shortName,
    url: `${site.url}/`,
    logo: `${site.url}/logo.png`,
    image: `${site.url}/og/home.png`,
    slogan: site.tagline,
    description: site.description,
    knowsAbout: ['Data Analytics', 'Artificial Intelligence', 'Generative AI', 'ETL', 'ELT', 'Data Platform Modernization', 'Cloud Engineering', 'Cloud Migration', 'Cybersecurity', 'DevSecOps', 'DevOps', 'Engineering Talent'],
    email: site.email,
    telephone: site.phoneHref.replace('tel:', ''),
    address: { '@type': 'PostalAddress', ...site.addressParts },
    areaServed: [
      { '@type': 'Country', name: 'United States' },
      { '@type': 'Place', name: 'Middle East' },
      { '@type': 'Country', name: 'India' },
    ],
    contactPoint: {
      '@type': 'ContactPoint',
      contactType: 'sales',
      telephone: site.phoneHref.replace('tel:', ''),
      email: site.email,
      availableLanguage: 'English',
    },
  },
  {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${site.url}/#website`,
    name: site.name,
    url: `${site.url}/`,
    inLanguage: 'en',
    publisher: { '@id': `${site.url}/#organization` },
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
