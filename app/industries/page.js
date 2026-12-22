import Link from 'next/link';
import PageHero from '@/components/PageHero';
import Reveal from '@/components/Reveal';
import JsonLd from '@/components/JsonLd';
import { pageMetadata, breadcrumbJsonLd } from '@/lib/seo';
import PrincipleIcon from '@/components/PrincipleIcon';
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
          <Reveal variant="clip">
            <p className="eyebrow">By industry</p>
            <h2 className="h2" style={{ marginBottom: 40 }}>Focus areas</h2>
          </Reveal>
          <Reveal variant="flip" stagger className="grid-auto-lg ind-grid">
            {industries.map((ind, i) => (
              <article key={ind.id} id={ind.id} className="card card-top tilt" style={{ borderTopColor: ['#142738', '#0b7b57', '#1dbe86'][i % 3], scrollMarginTop: 120 }}>
                <span className="ind-icon"><PrincipleIcon name={ind.icon} size={28} /></span>
                <h3 style={{ margin: '0 0 12px', fontSize: 24, fontWeight: 800 }}>{ind.name}</h3>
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
