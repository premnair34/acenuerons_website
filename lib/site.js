// Central place for company details, navigation and page content.
// Edit text here and every page that uses it updates.

// Base path when hosted in a sub-folder, e.g. GitHub Pages project sites ("/acenuerons_website").
export const basePath = process.env.NEXT_PUBLIC_BASE_PATH || '';

// Prefix a file in /public with the base path, e.g. asset('/logo.png').
export const asset = (path) => `${basePath}${path}`;

// Full public address of a page, with the trailing slash used by the static export.
export const pageUrl = (path) => `${site.url}${path === '/' ? '/' : `${path}/`}`;

export const site = {
  name: 'ACENEURONS Technologies',
  shortName: 'Aceneurons',
  tagline: 'Advanced Cognitive Excellence',
  description:
    'ACENEURONS builds reliable data pipelines, modern data platforms and analytics that turn raw data into decisions, with the specialized data engineers to deliver them.',
  // Public address including any base path, without a trailing slash.
  url: (process.env.NEXT_PUBLIC_SITE_URL || 'https://www.aceneurons.com').replace(/\/$/, ''),
  // TODO: replace with the real contact details before launch.
  phoneDisplay: '[+91 XXXXX XXXXX]',
  phoneHref: 'tel:+910000000000',
  email: '[info@aceneurons.com]',
  emailHref: 'mailto:info@aceneurons.com',
  // Legal details used on the Contact, Privacy Policy and Terms pages.
  legalName: '[ACENEURONS Technologies Private Limited]',
  address: '[Registered office address, City, State, PIN, India]',
  hours: 'Monday to Friday, 9:30 AM to 6:30 PM IST',
  jurisdictionCity: '[City]',
  grievanceOfficer: '[Name of Grievance Officer]',
  grievanceEmail: '[privacy@aceneurons.com]',
  grievanceEmailHref: 'mailto:privacy@aceneurons.com',
  legalUpdated: '18 December 2026',
};

export const nav = [
  { label: 'Home', href: '/' },
  { label: 'Services Offered', href: '/services' },
  { label: 'Solutions', href: '/solutions' },
  { label: 'About Us', href: '/about' },
  { label: 'Careers', href: '/careers' },
  { label: 'Contact Us', href: '/contact' },
];

export const footerNav = [
  { label: 'Home', href: '/' },
  { label: 'Services Offered', href: '/services' },
  { label: 'Solutions', href: '/solutions' },
  { label: 'About Us', href: '/about' },
  { label: 'Careers', href: '/careers' },
  { label: 'Insights', href: '/insights' },
  { label: 'Contact Us', href: '/contact' },
];

export const legalNav = [
  { label: 'Privacy Policy', href: '/privacy-policy' },
  { label: 'Terms & Conditions', href: '/terms' },
];

export const principles = [
  { title: 'Engineering-led', text: 'We build and implement, not only advise.' },
  { title: 'Secure by design', text: 'Security is part of how we engineer.' },
  { title: 'Practical', text: 'Business outcomes over technology for its own sake.' },
  { title: 'Scalable', text: 'From one engineer to a full transformation.' },
];

export const services = [
  {
    id: 'data-engineering',
    number: '01',
    title: 'Data Engineering',
    line: 'Build reliable, scalable data foundations.',
    summary:
      'We design and build the pipelines, lakes and warehouses that everything else depends on, so data arrives on time, in shape, and ready to use.',
    items: ['Data Pipelines', 'Batch & Streaming', 'Data Lakes & Lakehouse', 'Data Warehousing', 'Data Modeling', 'Orchestration'],
  },
  {
    id: 'etl-elt',
    number: '02',
    title: 'ETL & ELT',
    line: 'Move and transform data you can trust.',
    summary:
      'We integrate data from your systems and transform it with the pattern that fits your platform, and we modernize legacy ETL jobs into maintainable cloud-native pipelines.',
    items: ['Data Integration', 'ETL Development', 'ELT on Cloud Warehouses', 'Legacy ETL Modernization', 'Data Quality & Validation', 'Incremental Loads & CDC'],
  },
  {
    id: 'analytics',
    number: '03',
    title: 'Data Analytics & BI',
    line: 'Turn data into insights people use.',
    summary:
      'We build the semantic models, dashboards and KPI frameworks that give teams one version of the truth, and help them use it.',
    items: ['Power BI', 'Dashboards & Reporting', 'KPI Frameworks', 'Self-service Analytics', 'Semantic Models', 'Advanced Analytics'],
  },
  {
    id: 'data-talent',
    number: '04',
    title: 'Data Talent',
    line: 'Specialized data engineers for your delivery teams.',
    summary:
      'We extend your team with the data professionals your projects need, aligned to your requirements and delivery model.',
    items: ['Data Engineers', 'ETL / ELT Developers', 'BI Developers', 'Data Analysts', 'Analytics Engineers', 'Data Architects'],
  },
];

export const supportingServices = ['Cloud Engineering & Modernization', 'Data Security & Governance', 'AI & ML'];

export const solutions = [
  {
    title: 'Data Platform Modernization',
    line: 'Move from fragmented sources to one trusted platform.',
    detail: 'Consolidate scattered databases, spreadsheets and legacy warehouses into a modern platform your teams can rely on.',
  },
  {
    title: 'ETL / ELT Modernization',
    line: 'Replace fragile legacy jobs with cloud-native pipelines.',
    detail: 'Re-engineer brittle, hard-to-change jobs into tested, observable pipelines that are easier to run and extend.',
  },
  {
    title: 'Analytics & Reporting',
    line: 'Dashboards and KPIs your teams actually use.',
    detail: 'Agree the metrics that matter, model them once, and deliver reporting people trust and come back to.',
  },
  {
    title: 'Data Quality & Governance',
    line: 'Accurate, documented data people can trust.',
    detail: 'Validation, lineage, ownership and documentation built into the platform rather than added later.',
  },
  {
    title: 'AI-ready Data',
    line: 'Clean, connected data that AI and ML can build on.',
    detail: 'Prepare the data foundations that machine learning and generative AI initiatives need to succeed.',
  },
];

export const industries = ['Healthcare', 'Financial Services', 'Manufacturing', 'Retail & Consumer', 'Technology'];

export const deliveryModels = ['Contract Talent', 'Dedicated Engineers', 'Contract-to-Hire', 'Direct Hire'];

export const talentRoles = [
  'Data Engineers',
  'ETL / ELT Developers',
  'BI / Power BI Developers',
  'Data Analysts',
  'Analytics Engineers',
  'Data Architects',
  'Cloud Data Engineers',
  'Data QA Engineers',
];

export const ecosystem = [
  { group: 'Cloud', items: 'Azure · AWS · GCP' },
  { group: 'Data', items: 'Microsoft Fabric · Azure Data Factory · Databricks · Snowflake · Synapse · Power BI' },
  { group: 'AI', items: 'Azure AI · OpenAI technologies · Machine Learning · GenAI' },
  { group: 'DevOps', items: 'GitHub · Azure DevOps · Kubernetes · Terraform' },
  { group: 'Security', items: 'Cloud security · IAM · DevSecOps · AppSec' },
];

export const insights = [
  { tag: 'Data Engineering', title: 'Modernizing a data platform without stopping the business' },
  { tag: 'ETL / ELT', title: 'ETL or ELT: choosing the right pattern for your data platform' },
  { tag: 'Analytics', title: 'From dashboards to decisions: making BI something people use' },
];
