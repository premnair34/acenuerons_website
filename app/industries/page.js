import Link from 'next/link';
import PageHero from '@/components/PageHero';
import Reveal from '@/components/Reveal';
import JsonLd from '@/components/JsonLd';
import { pageMetadata, breadcrumbJsonLd } from '@/lib/seo';
import { industries, cta } from '@/lib/site';

export const metadata = pageMetadata('industries');

// Focus areas are illustrative (per the brief): confirm against real engagements before launch.
export default function IndustriesPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd('industries')} />
      <PageHero
        eyebrow="Industries"
        title="Industry expertise, engineered for your context."
        lead="We bring experience across BFSI, Retail, Telecom, Healthcare, Airlines, Energy & Utilities and more, so we start from your operating reality, regulations and data, not from a template."
      />
      <section className="section">
        <div className="container">
          <Reveal variant="flip" stagger className="grid-auto-lg">
            {industries.map((ind, i) => (
              <article key={ind.id} id={ind.id} className="card card-top tilt" style={{ borderTopColor: ['#142738', '#0b7b57', '#1dbe86', '#0b7b57', '#142738'][i % 5], scrollMarginTop: 120 }}>
                <p className="card-label">Typical focus areas</p>
                <h2 style={{ margin: '0 0 12px', fontSize: 24, fontWeight: 800 }}>{ind.name}</h2>
                <p>{ind.focus}</p>
              </article>
            ))}
          </Reveal>
          <Reveal variant="blur" className="mt-48">
            <p className="body">And more. Case studies will be added here as clients approve them.</p>
            <Link href={cta.href} className="btn btn-primary mt-24">Talk to an expert in your industry</Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}
