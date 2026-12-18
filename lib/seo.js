import { site, pageUrl } from './site';

// One place for page routes, titles and descriptions. Used by each page's
// metadata, the breadcrumb schema and app/sitemap.js.
export const pages = {
  home: {
    path: '/',
    title: 'Data Engineering, ETL & ELT, Data Analytics',
    crumb: 'Home',
    description:
      'ACENEURONS builds reliable data pipelines, ETL & ELT, modern data platforms and analytics that turn raw data into decisions.',
    keywords: ['data engineering company', 'ETL services', 'ELT services', 'data analytics services', 'Power BI consulting', 'data platform modernization', 'data engineers India'],
    priority: 1,
    changeFrequency: 'weekly',
  },
  services: {
    path: '/services',
    title: 'Data Engineering & ETL/ELT Services',
    crumb: 'Services Offered',
    description:
      'Data engineering, ETL & ELT pipelines, data analytics & BI with Power BI, and specialized data talent. End-to-end services from data sources to insights.',
    keywords: ['data engineering services', 'ETL development', 'ELT pipelines', 'data warehousing', 'Power BI dashboards', 'data talent'],
    priority: 0.9,
    changeFrequency: 'monthly',
  },
  solutions: {
    path: '/solutions',
    title: 'Data Platform & ETL Modernization',
    crumb: 'Solutions',
    description:
      'Data platform modernization, legacy ETL/ELT modernization, analytics and reporting, data quality and governance, and AI-ready data for enterprises.',
    keywords: ['data platform modernization', 'ETL modernization', 'data governance', 'data quality', 'AI-ready data'],
    priority: 0.9,
    changeFrequency: 'monthly',
  },
  about: {
    path: '/about',
    title: 'About Us',
    crumb: 'About Us',
    description:
      'ACENEURONS Technologies is an engineering-led data engineering and analytics company. Advanced Cognitive Excellence.',
    keywords: ['about Aceneurons', 'data engineering company India'],
    priority: 0.7,
    changeFrequency: 'monthly',
  },
  careers: {
    path: '/careers',
    title: 'Careers in Data Engineering',
    crumb: 'Careers',
    description:
      'Join ACENEURONS as a data engineer, ETL/ELT developer, BI developer, data analyst or data architect and build enterprise data platforms.',
    keywords: ['data engineer jobs', 'ETL developer jobs', 'Power BI developer jobs', 'data analyst jobs'],
    priority: 0.7,
    changeFrequency: 'weekly',
  },
  insights: {
    path: '/insights',
    title: 'Data Engineering Insights',
    crumb: 'Insights',
    description:
      'Articles and perspectives on data engineering, ETL vs ELT, data platform modernization and making BI useful, from ACENEURONS.',
    keywords: ['data engineering blog', 'ETL vs ELT', 'BI best practices'],
    priority: 0.6,
    changeFrequency: 'weekly',
  },
  contact: {
    path: '/contact',
    title: 'Contact Us',
    crumb: 'Contact Us',
    description:
      'Talk to ACENEURONS data engineers about data engineering, ETL & ELT, data analytics or data talent for your team.',
    keywords: ['contact Aceneurons', 'hire data engineers'],
    priority: 0.8,
    changeFrequency: 'yearly',
  },
  privacy: {
    path: '/privacy-policy',
    title: 'Privacy Policy',
    crumb: 'Privacy Policy',
    description: 'How ACENEURONS Technologies collects, uses and protects personal data under India\u2019s DPDP Act, 2023.',
    priority: 0.3,
    changeFrequency: 'yearly',
  },
  terms: {
    path: '/terms',
    title: 'Terms & Conditions',
    crumb: 'Terms & Conditions',
    description: 'The terms that apply to your use of the ACENEURONS Technologies website.',
    priority: 0.3,
    changeFrequency: 'yearly',
  },
};

// Short brand suffix keeps titles under about 60 characters, so Google shows them in full.
export const BRAND = 'ACENEURONS';

const OG_IMAGE = { url: `${site.url}/og-image.png`, width: 1200, height: 630, alt: site.name };

// Builds the Next.js metadata object for a page key from `pages`.
export function pageMetadata(key) {
  const p = pages[key];
  const fullTitle = key === 'home' ? `${BRAND} | ${p.title}` : `${p.title} | ${BRAND}`;
  return {
    title: key === 'home' ? { absolute: fullTitle } : p.title,
    description: p.description,
    keywords: p.keywords,
    alternates: { canonical: pageUrl(p.path) },
    openGraph: {
      type: 'website',
      siteName: site.name,
      locale: 'en_IN',
      url: pageUrl(p.path),
      title: fullTitle,
      description: p.description,
      images: [OG_IMAGE],
    },
    twitter: {
      card: 'summary_large_image',
      title: fullTitle,
      description: p.description,
      images: [OG_IMAGE.url],
    },
  };
}

// Breadcrumb structured data (Home > Page) for Google search results.
export function breadcrumbJsonLd(key) {
  const p = pages[key];
  const items = [{ name: 'Home', path: '/' }];
  if (key !== 'home') items.push({ name: p.crumb, path: p.path });
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.name,
      item: pageUrl(item.path),
    })),
  };
}
