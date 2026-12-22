import { site, pageUrl, practices } from './site';

// Short brand suffix keeps titles under about 60 characters, so Google shows them in full.
export const BRAND = 'ACENEURONS';

// One place for page routes, titles and descriptions. Used by each page's
// metadata, the breadcrumb schema and app/sitemap.js.
// Titles and descriptions marked (brief) are taken from the client's content brief, section 7.
export const pages = {
  home: {
    path: '/',
    title: 'ACENEURONS Technologies | Data, Cloud, Security', // (brief)
    absoluteTitle: true,
    crumb: 'Home',
    description:
      'ACENEURONS helps organizations turn data into intelligence, modernize platforms, strengthen security and access specialized engineering talent.', // (brief)
    keywords: ['data analytics and AI services', 'cloud engineering', 'cybersecurity engineering', 'engineering talent', 'ETL ELT', 'Ahmedabad'],
    priority: 1,
    changeFrequency: 'weekly',
  },
  capabilities: {
    path: '/capabilities',
    title: 'Capabilities: Data, Cloud, Security, Talent',
    crumb: 'Capabilities',
    description:
      'Four practices, one engineering team: Data Analytics & AI, Cloud Engineering & Modernization, Cybersecurity and Engineering Talent.',
    keywords: ['data analytics and AI', 'cloud modernization', 'cybersecurity services', 'engineering talent'],
    priority: 0.9,
    changeFrequency: 'monthly',
  },
  'data-analytics-ai': {
    path: '/capabilities/data-analytics-ai',
    title: 'Data Analytics & AI Services', // (brief)
    crumb: 'Data Analytics & AI',
    description:
      'ETL/ELT, modern data platforms, BI and production-ready AI/ML and GenAI, engineered by experts in Databricks, Snowflake and Fabric.', // (brief)
    keywords: ['ETL services', 'ELT pipelines', 'data platform modernization', 'Power BI', 'Databricks', 'Snowflake', 'Microsoft Fabric', 'GenAI'],
    priority: 0.9,
    changeFrequency: 'monthly',
  },
  'cloud-engineering-modernization': {
    path: '/capabilities/cloud-engineering-modernization',
    title: 'Cloud Engineering & Modernization', // (brief)
    crumb: 'Cloud Engineering & Modernization',
    description:
      'Cloud architecture, migration, application modernization, DevOps and Kubernetes to build, modernize and scale technology platforms.', // (brief)
    keywords: ['cloud migration', 'application modernization', 'DevOps', 'Kubernetes', 'Azure', 'AWS'],
    priority: 0.9,
    changeFrequency: 'monthly',
  },
  cybersecurity: {
    path: '/capabilities/cybersecurity',
    title: 'Cybersecurity Engineering Services', // (brief)
    crumb: 'Cybersecurity',
    description:
      'Cloud and application security, IAM, vulnerability management and DevSecOps. Secure what you build and what you depend on.', // (brief)
    keywords: ['cloud security', 'application security', 'IAM', 'DevSecOps', 'vulnerability management'],
    priority: 0.9,
    changeFrequency: 'monthly',
  },
  'engineering-talent': {
    path: '/capabilities/engineering-talent',
    title: 'Engineering Talent Solutions', // (brief)
    crumb: 'Engineering Talent',
    description:
      'Contract, dedicated, contract-to-hire and direct-hire engineers across Data, AI, Cloud, DevOps, Cybersecurity and QA.', // (brief)
    keywords: ['contract engineers', 'dedicated engineers', 'contract to hire', 'hire data engineers'],
    priority: 0.8,
    changeFrequency: 'monthly',
  },
  solutions: {
    path: '/solutions',
    title: 'Solutions: Data, AI & Cloud Modernization',
    crumb: 'Solutions',
    description:
      'Data modernization, AI & GenAI, cloud modernization, cybersecurity and engineering enablement, combining the right practices for your problem.',
    keywords: ['data modernization', 'AI GenAI', 'cloud modernization', 'engineering enablement'],
    priority: 0.8,
    changeFrequency: 'monthly',
  },
  industries: {
    path: '/industries',
    title: 'Industries: BFSI, Retail, Telecom, Healthcare',
    crumb: 'Industries',
    description:
      'Data, cloud and security engineering for BFSI, Retail, Telecom, Healthcare, Airlines and Energy & Utilities, built around your regulations and data.',
    keywords: ['BFSI data analytics', 'retail analytics', 'telecom data platforms', 'healthcare data', 'airline analytics'],
    priority: 0.8,
    changeFrequency: 'monthly',
  },
  insights: {
    path: '/insights',
    title: 'Insights: Data, Cloud & Security Perspectives',
    crumb: 'Insights',
    description: 'Engineering perspectives on modernizing data platforms without disruption, going beyond cloud migration, and building security into delivery.',
    keywords: ['data platform modernization', 'cloud modernization', 'security engineering'],
    priority: 0.6,
    changeFrequency: 'weekly',
  },
  about: {
    path: '/about',
    title: 'About ACENEURONS Technologies | Ahmedabad, India',
    absoluteTitle: true,
    crumb: 'About',
    description:
      'ACENEURONS is a technology engineering and transformation company across data, AI, cloud, cybersecurity and software delivery. Based in Ahmedabad, serving the USA, Middle East and India.',
    keywords: ['about Aceneurons', 'technology consulting Ahmedabad'],
    priority: 0.7,
    changeFrequency: 'monthly',
  },
  careers: {
    path: '/careers',
    title: 'Careers: Data, AI, Cloud and Security Jobs',
    crumb: 'Careers',
    description: 'Build what comes next. Join ACENEURONS to work across technologies, industries and challenging business problems in Data, AI, Cloud and Security.',
    keywords: ['data engineer jobs', 'cloud engineer jobs', 'security engineer jobs', 'Ahmedabad jobs'],
    priority: 0.7,
    changeFrequency: 'weekly',
  },
  contact: {
    path: '/contact',
    title: 'Contact Us: Consult an Expert',
    crumb: 'Contact',
    description: 'Talk to ACENEURONS engineers about Data & AI, cloud, cybersecurity or engineering talent. Based in Ahmedabad, serving the USA, Middle East and India.',
    keywords: ['contact Aceneurons', 'talk to experts'],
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
    crumb: 'Terms',
    description: 'The terms that apply to your use of the ACENEURONS Technologies website.',
    priority: 0.3,
    changeFrequency: 'yearly',
  },
};

// Keep the practice pages in step with lib/site.js.
practices.forEach((p) => {
  if (!pages[p.slug]) throw new Error(`Missing SEO entry for practice ${p.slug}`);
});

// Each page has its own share image (public/og/<key>.png) showing the page title.
const ogImage = (key, alt) => ({ url: `${site.url}/og/${key}.png`, width: 1200, height: 630, alt });

// Builds the Next.js metadata object for a page key from `pages`.
export function pageMetadata(key) {
  const p = pages[key];
  const fullTitle = p.absoluteTitle ? p.title : `${p.title} | ${BRAND}`;
  const OG_IMAGE = ogImage(key, fullTitle);
  return {
    title: p.absoluteTitle ? { absolute: p.title } : p.title,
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

// Breadcrumb structured data (Home > [Capabilities >] Page) for Google search results.
export function breadcrumbJsonLd(key) {
  const p = pages[key];
  const items = [{ name: 'Home', path: '/' }];
  if (p.path.startsWith('/capabilities/')) items.push({ name: 'Capabilities', path: '/capabilities' });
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

// Reference to the company node defined once in app/layout.js.
export const orgRef = () => ({ '@id': `${site.url}/#organization` });

// WebPage-type node for a page (e.g. AboutPage, ContactPage, CollectionPage).
export function webPageJsonLd(key, type = 'WebPage', extra = {}) {
  const p = pages[key];
  return {
    '@context': 'https://schema.org',
    '@type': type,
    name: p.absoluteTitle ? p.title : `${p.title} | ${BRAND}`,
    description: p.description,
    url: pageUrl(p.path),
    isPartOf: { '@id': `${site.url}/#website` },
    about: orgRef(),
    ...extra,
  };
}

// A list of services offered (Capabilities and Solutions pages).
export function serviceListJsonLd(name, items) {
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name,
    itemListElement: items.map((it, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      item: {
        '@type': 'Service',
        name: it.name,
        description: it.description,
        url: it.url,
        provider: orgRef(),
        areaServed: ['United States', 'Middle East', 'India'],
      },
    })),
  };
}
