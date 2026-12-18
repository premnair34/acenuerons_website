import PageHero from '@/components/PageHero';
import PhoneButton from '@/components/PhoneButton';
import { site, services, supportingServices, ecosystem } from '@/lib/site';
import JsonLd from '@/components/JsonLd';
import { pageMetadata, breadcrumbJsonLd } from '@/lib/seo';

export const metadata = pageMetadata('services');

const schema = [
  breadcrumbJsonLd('services'),
  ...services.map((s) => ({
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: s.title,
    description: s.summary,
    serviceType: s.title,
    provider: { '@type': 'Organization', name: site.name, url: site.url },
    areaServed: 'Worldwide',
    url: `${site.url}/services#${s.id}`,
  })),
];

export default function ServicesPage() {
  return (
    <>
      <JsonLd data={schema} />
      <PageHero
        eyebrow="Services Offered"
        title="Everything your data needs, end to end."
        lead="From the first pipeline to the dashboards people use every day: Sources → ETL / ELT → Platform → Insights."
      />
      {services.map((s, i) => (
        <section key={s.id} id={s.id} className={`section${i % 2 ? ' bg-mist' : ''}`}>
          <div className="container split">
            <div>
              <p className="eyebrow">{s.number}</p>
              <h2 className="h2">{s.title}</h2>
              <p className="lead" style={{ fontWeight: 600, color: 'var(--ink)' }}>{s.line}</p>
              <p className="body">{s.summary}</p>
            </div>
            <div className="chips" style={{ paddingTop: 34 }}>
              {s.items.map((item) => (
                <span key={item} className="chip chip-lg">{item}</span>
              ))}
            </div>
          </div>
        </section>
      ))}
      <section className="section-sm">
        <div className="container split">
          <div>
            <p className="eyebrow">Also supporting your data estate</p>
            <div className="chips">
              {supportingServices.map((s) => (
                <span key={s} className="chip chip-lg">{s}</span>
              ))}
            </div>
          </div>
          <div className="grid-2 eco">
            {ecosystem.slice(0, 4).map((e) => (
              <div key={e.group}>
                <p className="card-label">{e.group}</p>
                <p>{e.items}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="container mt-48">
          <PhoneButton />
        </div>
      </section>
    </>
  );
}
